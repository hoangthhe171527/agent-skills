#!/usr/bin/env node
/**
 * In đúng các mục cần đọc cho một việc, thay vì mở từng chương. Đường khai ở references/00-duong-doc.md.
 *   node scripts/doc-muc.mjs                              liệt kê các đường + dung lượng
 *   node scripts/doc-muc.mjs <đường> [--<tên>=<giá trị>]  in các mục; thiếu lựa chọn thì liệt kê lựa chọn
 *   node scripts/doc-muc.mjs --them=16:1,4                in mục lẻ: file 16-*, mục 1 và 4 (dùng kèm đường cũng được)
 *   node scripts/doc-muc.mjs --muc-luc=16                 liệt kê tiêu đề mục + KB của file 16-*
 * Cờ: --phan=N (mỗi phần ≤ 28 KB: công cụ cắt ở khoảng 30 KB, tính theo byte) · --toi-da=N · --json
 * Exit: 0 xong · 1 sai tên đường / file / mục.
 * File này giống hệt nhau ở uiux-web và backend-db-architecture: sửa một nơi thì chép sang nơi kia.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const GOC = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const REF = path.join(GOC, "references");
const args = process.argv.slice(2);
const opt = {}, pos = [];
for (const a of args) { const m = /^--([\p{L}\w-]+)(?:=(.*))?$/u.exec(a); if (m) opt[m[1]] = m[2] ?? true; else pos.push(a); }
const fail = (msg) => { console.error(`LỖI: ${msg}`); process.exit(1); };
const kb = (n) => (n / 1000).toFixed(1).replace(".", ",");
const bytes = (s) => Buffer.byteLength(s, "utf8");

const files = (function walk(dir, rel = "") {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(dir, e.name), `${rel}${e.name}/`) : e.name.endsWith(".md") ? [rel + e.name] : []);
})(REF).concat(fs.existsSync(path.join(GOC, "templates")) ? fs.readdirSync(path.join(GOC, "templates")).filter((f) => f.endsWith(".md")).map((f) => `templates/${f}`) : []).concat(fs.existsSync(path.join(GOC, "scripts/README.md")) ? ["scripts/README.md"] : []).sort();
const duongDan = (f) => path.join(/^(templates|scripts)\//.test(f) ? GOC : REF, f);

/** Tên đúng, hoặc tiền tố duy nhất ("16" → 16-mau.md, "nganh/crm"), hoặc có dấu * ("thanh-phan-*.md"). */
function timFile(name) {
  if (name.includes("*")) { const re = new RegExp(`^${name.split("*").map((s) => s.replace(/[.\\/]/g, "\\$&")).join("[^/]*")}$`); return files.filter((f) => re.test(f)); }
  if (files.includes(name)) return [name];
  if (files.includes(`${name}.md`)) return [`${name}.md`];
  const base = name.replace(/\.md$/, "");
  return files.filter((f) => f.startsWith(base) && /^[^\p{L}\d]/u.test(f.slice(base.length)));
}

const cache = new Map();
/** Cắt theo tiêu đề ## và ###, bỏ qua dòng # nằm trong khối mã. Mục ## gồm cả các ### bên trong. */
function cacMuc(file) {
  if (cache.has(file)) return cache.get(file);
  const lines = fs.readFileSync(duongDan(file), "utf8").split(/\r?\n/), heads = [];
  let fence = false;
  lines.forEach((l, i) => { if (/^\s*(```|~~~)/.test(l)) fence = !fence; const m = !fence && /^(##|###) (.+)$/.exec(l); if (m) heads.push({ i, cap: m[1].length, ten: m[2].trim() }); });
  const out = heads.map((h, k) => { const end = heads.slice(k + 1).find((x) => x.cap <= h.cap)?.i ?? lines.length; return { file, cap: h.cap, ten: h.ten, tieuDe: lines[h.i], tu: h.i, den: end, chu: lines.slice(h.i, end).join("\n").trim() }; });
  out.caFile = { file, cap: 1, ten: "cả file", tieuDe: lines[0], tu: 0, den: lines.length, chu: lines.join("\n").trim() };
  cache.set(file, out);
  return out;
}
/** "5" khớp "5. Lỗi" nhưng không khớp "5b."; "K1" không khớp "K10". Ưu tiên khớp chính xác hơn ở cấp ##. */
function timMuc(file, sel) {
  if (sel === "*") return cacMuc(file).caFile;
  const s = sel.replace(/^§/, "").replace(/\?$/, "").trim().toLowerCase(); // "3?" = có thì in, không có thì thôi
  return cacMuc(file).find((m) => { const t = m.ten.replace(/`/g, "").toLowerCase(); return t === s || (t.startsWith(s) && !/^[\p{L}\d]/u.test(t.slice(s.length))); });
}

const duong = new Map();
{
  let cur = null;
  for (const l of fs.readFileSync(path.join(REF, "00-duong-doc.md"), "utf8").split(/\r?\n/)) {
    const h = /^## `([a-z-]+)` · (.+)$/.exec(l);
    if (h) duong.set(h[1], (cur = { ma: h[1], ten: h[2], dong: [] }));
    else if (/^## /.test(l)) cur = null;
    const r = cur && /^\| `([^`]+)` \| (.+?) \|/.exec(l);
    if (r) cur.dong.push({ file: r[1], muc: r[2].split(" · ").map((x) => x.replace(/`/g, "").trim()) });
  }
}

const chon = [], thieu = [], hoi = new Map();
const them = (m) => { if (!chon.some((c) => c.file === m.file && c.tu <= m.tu && c.den >= m.den)) chon.push(m); };
/** Thay <tên> hoặc <tên=mặc định> bằng lựa chọn; null nếu chưa chọn. */
const thay = (s) => { let ok = true; const v = s.replace(/<([\p{L}\w-]+)(?:=([^>]*))?>/gu, (_, k, d) => { const x = typeof opt[k] === "string" && opt[k] ? opt[k] : d; if (x === undefined) { ok = false; hoi.set(k, null); return ""; } return x; }); return ok ? v : null; };

function lay(ma) {
  const d = duong.get(ma) ?? fail(`không có đường "${ma}". Có: ${[...duong.keys()].join(", ")}`);
  for (const { file, muc } of d.dong) {
    const ten = thay(file), k = /<([\p{L}\w-]+)/u.exec(file)?.[1];
    if (k && opt[k] === "khong") continue;
    const goc = file.replace(/<[^>]+>/g, "*");
    if (ten === null) { hoi.set(k, timFile(goc.endsWith(".md") ? goc : `${goc}.md`).map((f) => path.basename(f, ".md")).filter((f) => f !== "README")); continue; }
    const fs_ = ten.split(",").flatMap((t) => { const r = timFile(t.trim()); if (!r.length) fail(`không thấy file "${t}" trong references/`); return r; });
    for (const mTho of muc) {
      const v = thay(mTho), km = /<([\p{L}\w-]+)/u.exec(mTho)?.[1];
      if (v === null) { hoi.set(km, fs_.flatMap((f) => cacMuc(f).filter((m) => m.cap === 3).map((m) => m.ten))); continue; }
      for (const sel of km ? v.split(",").map((x) => x.trim()).filter(Boolean) : [v]) {
        const m = fs_.map((f) => timMuc(f, sel)).find(Boolean);
        if (m) them(m); else if (sel.endsWith("?") || (km && sel === "khong")) continue; else if (km) fail(`không có mục "${sel}" cho --${km}. Có: ${fs_.flatMap((f) => cacMuc(f).filter((x) => x.cap === 3).map((x) => x.ten)).join(" | ")}`); else thieu.push(`${ten} § ${sel}`);
      }
    }
  }
  return d;
}

if (opt["muc-luc"]) {
  const f = timFile(String(opt["muc-luc"]));
  if (!f.length) fail(`không thấy file "${opt["muc-luc"]}"`);
  for (const x of f) { console.log(`${x} · ${kb(bytes(cacMuc(x).caFile.chu))} KB`); for (const m of cacMuc(x)) console.log(`${m.cap === 3 ? "  " : ""}- ${m.ten} (${kb(bytes(m.chu))})`); }
  process.exit(0);
}
if (!pos.length && !opt.them) {
  console.log("Chọn một đường rồi chạy: node scripts/doc-muc.mjs <đường> [--lựa-chọn=…]\n");
  for (const d of duong.values()) {
    chon.length = 0; hoi.clear(); lay(d.ma);
    const lc = [...new Set(d.dong.flatMap((r) => [...`${r.file} ${r.muc.join(" ")}`.matchAll(/<([\p{L}\w-]+)(=[^>]*)?>/gu)].map((m) => m[2] ? `[--${m[1]}]` : `--${m[1]}`)))];
    console.log(`- ${d.ma} · ${d.ten} · ${kb(chon.reduce((n, m) => n + bytes(m.chu), 0))} KB${hoi.size ? " + lựa chọn" : ""} ${lc.join(" ")}`);
  }
  process.exit(0);
}

const d = pos.length ? lay(pos[0]) : { ma: "mục lẻ" };
if (typeof opt.them === "string") for (const g of opt.them.split(";")) {
  const [f, ms = "*"] = g.split(":"), r = timFile(f.trim());
  if (!r.length) fail(`không thấy file "${f}"`);
  for (const sel of ms.split(",")) them(r.map((x) => timMuc(x, sel)).find(Boolean) ?? fail(`không có mục "${sel}" trong ${r.join(", ")}. Xem: --muc-luc=${f}`));
}

const toiDa = Number(opt["toi-da"]) || 27_500;
const khoi = chon.map((m) => `<!-- ${m.file} -->\n${m.chu}`);
const phan = [[]];
let dem = 0;
for (const k of khoi) {
  // Một mục dài hơn trần thì cắt theo dòng, không bỏ.
  const manh = [];
  let buf = "";
  for (const l of k.split("\n")) { if (buf && bytes(buf) + bytes(l) + 1 > toiDa) { manh.push(buf); buf = ""; } buf += (buf ? "\n" : "") + l; }
  manh.push(buf);
  for (const m of manh) { if (dem && dem + bytes(m) + 2 > toiDa) { phan.push([]); dem = 0; } phan.at(-1).push(m); dem += bytes(m) + 2; }
}
const byte = chon.reduce((n, m) => n + bytes(m.chu), 0);
if (opt.json) { console.log(JSON.stringify({ duong: d.ma, byte, soPhan: phan.length, thieu, canChon: [...hoi.keys()], muc: chon.map((m) => ({ file: m.file, tieuDe: m.tieuDe, byte: bytes(m.chu) })) })); process.exit(0); }

// Thiếu khuôn / ngành / thẻ: in lựa chọn rồi dừng, để không phải đọc hai lần cùng một bộ.
if (hoi.size) {
  for (const [k, v] of hoi) console.log(`[CHƯA CHỌN --${k}] ${(v ?? []).join(" | ")}`);
  console.log(`\nChưa in mục nào. Chọn rồi chạy lại: node scripts/doc-muc.mjs ${d.ma} ${[...new Set([...hoi.keys(), ...Object.keys(opt).filter((k) => k !== "phan" && opt[k])])].map((k) => `--${k}=${hoi.has(k) ? "…" : opt[k]}`).join(" ")}  (không cái nào hợp: =khong)${hoi.has("the") ? `\nChỉ cần thẻ, không cần luật chung: node scripts/doc-muc.mjs --them="thanh-phan-*:30,54"` : ""}`);
  process.exit(0);
}
const n = Math.min(Math.max(Number(opt.phan) || 1, 1), phan.length);
const lai = args.filter((a) => !a.startsWith("--phan")).map((a) => (/[\s;<>]/.test(a) ? `"${a}"` : a)).join(" ");
console.log(`[${d.ma} · ${chon.length} mục · ${kb(byte)} KB · phần ${n}/${phan.length}]`);
if (n === 1) for (const [k, v] of hoi) console.log(`[CHƯA CHỌN --${k}] ${(v ?? []).join(" | ")}`);
if (thieu.length) console.log(`[KHÔNG THẤY] ${thieu.join(" | ")}`);
console.log(`\n${phan[n - 1].join("\n\n")}`);
if (n < phan.length) console.log(`\n[CÒN PHẦN ${n + 1}/${phan.length}] node "${fileURLToPath(import.meta.url).replace(/\\/g, "/")}" ${lai} --phan=${n + 1}`);
