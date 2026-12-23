/** Kiểm đường đọc theo việc + dung lượng SKILL.md. Chạy: node --test scripts/tests/duong-doc.test.mjs */
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFile, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const bytes = (s) => Buffer.byteLength(s, "utf8");
const run = (...a) => spawnSync(process.execPath, [path.join(ROOT, "scripts/doc-muc.mjs"), ...a], { encoding: "utf8", maxBuffer: 1 << 26 });
const json = (...a) => { const r = run(...a, "--json"); assert.equal(r.status, 0, `${a.join(" ")}: ${r.stderr}${r.stdout.slice(0, 300)}`); return JSON.parse(r.stdout); };

/** Chạy mọi tổ hợp, 4 tiến trình một lúc; trả [tham số, kết quả JSON]. */
async function chayHet(ds) {
  const out = [], q = [...ds.entries()];
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let x; (x = q.shift());) out[x[0]] = [x[1], JSON.parse(await new Promise((ok, loi) => execFile(process.execPath, [path.join(ROOT, "scripts/doc-muc.mjs"), ...x[1], "--json"], { encoding: "utf8", maxBuffer: 1 << 26 }, (e, so, se) => e ? loi(new Error(`${x[1].join(" ")}: ${se}`)) : ok(so))))];
  }));
  return out;
}

const TRAN_KB = 60;          // SKILL.md + mọi mục của một đường, chưa gồm gói thương hiệu
const TRAN_SKILL = 11_500;   // byte
const TRAN_PHAN = 28_500;    // BYTE mỗi lần in: công cụ Bash cắt ở khoảng 30 KB tính theo byte, chữ Việt 2–3 byte
const duong = () => [...read("references/00-duong-doc.md").matchAll(/^## `([a-z-]+)`/gm)].map((m) => m[1]);
const goi = fs.readdirSync(path.join(ROOT, "references/nganh")).filter((f) => f !== "README.md").map((f) => f.replace(".md", ""));

test("SKILL.md và description trong trần", () => {
  const s = read("SKILL.md");
  assert.ok(bytes(s) <= TRAN_SKILL, `SKILL.md ${bytes(s)} byte`);
  const d = /^description: "?([\s\S]*?)"?\n---/m.exec(s)[1];
  assert.ok(d.length <= 1024, `description ${d.length} ký tự`);
});

test("SKILL.md nêu đủ mọi đường và lệnh đọc", () => {
  const s = read("SKILL.md");
  assert.ok(duong().length >= 8);
  assert.deepEqual(duong().filter((d) => !s.includes(`\`${d}\``)), []);
  assert.match(s, /node scripts\/doc-muc\.mjs/);
});

test("mọi đường, mọi mục trỏ tới đều có thật", () => {
  for (const d of duong()) assert.deepEqual(json(d, "--nganh=crm", "--khuon=K1").thieu, [], d);
});

test(`mọi đường × mọi gói ngành × mọi khuôn ≤ ${TRAN_KB} KB`, async () => {
  const skill = bytes(read("SKILL.md"));
  const theoGoi = await chayHet(duong().flatMap((d) => goi.map((g) => [d, `--nganh=${g}`, "--khuon=K1"])));
  const lonNhat = duong().map((d) => theoGoi.filter(([a]) => a[0] === d).sort((x, y) => y[1].byte - x[1].byte)[0][0][1]);
  const het = await chayHet(duong().flatMap((d, i) => ["K1", "K2", "K3", "K4", "K11", "K13", "K18", "K22"].map((k) => [d, lonNhat[i], `--khuon=${k}`])));
  assert.deepEqual([...theoGoi, ...het].map(([a, r]) => [a.join(" "), (skill + r.byte) / 1000]).filter(([, kb]) => kb > TRAN_KB), []);
});

test("chia phần không mất mục và không vượt trần byte", () => {
  const all = json("man-app", "--nganh=erp-b2b", "--khuon=K1");
  const parts = Array.from({ length: all.soPhan }, (_, i) => run("man-app", "--nganh=erp-b2b", "--khuon=K1", `--phan=${i + 1}`).stdout);
  for (const p of parts) assert.ok(bytes(p) <= TRAN_PHAN, `${bytes(p)} byte`);
  const joined = parts.join("\n");
  for (const m of all.muc) assert.ok(joined.includes(m.tieuDe), m.tieuDe);
  if (parts.length > 1) assert.match(parts[0], /--phan=2/);
  assert.doesNotMatch(parts.at(-1), /CÒN PHẦN/);
});

test("thiếu lựa chọn thì liệt kê lựa chọn, sai tên thì báo lỗi", () => {
  assert.match(run("man-app").stdout, /K1 · Danh sách \+ bảng/);
  assert.notEqual(run("khong-co-duong-nay").status, 0);
  assert.notEqual(run("man-app", "--nganh=khong-co").status, 0);
  assert.match(run("--them=16:1").stdout, /Xác nhận theo hệ quả/);
  assert.ok(json("man-app", "--the=25", "--nganh=crm", "--khuon=K1").muc.some((m) => m.tieuDe === "### 25. Modal dialog"));
});

/** Thử thật 23/12: gọi thiếu --khuon in 27 KB rồi vẫn phải chạy lại; gõ sai --the thì không biết số nào đúng. */
test("thiếu khuôn hoặc ngành thì chỉ in lựa chọn (≤ 3 KB); --khuon=khong đọc được không cần khuôn; sai --the thì kể tên thẻ", () => {
  for (const a of [["man-app"], ["man-app", "--nganh=lms"], ["man-app", "--nganh=lms", "--khuon="]]) { const r = run(...a); assert.equal(r.status, 0); assert.ok(bytes(r.stdout) <= 3000, `${a.join(" ")}: ${bytes(r.stdout)} byte`); assert.match(r.stdout, /--khuon/); }
  const t = run("thanh-phan"); assert.ok(bytes(t.stdout) <= 3000, `thanh-phan: ${bytes(t.stdout)} byte`); assert.match(t.stdout, /30\. Toast/); assert.match(t.stdout, /--them="thanh-phan-\*:/);
  const l = run("--them=thanh-phan-*:30,54"); assert.equal(l.status, 0, l.stderr); assert.match(l.stdout, /### 30\. Toast/); assert.match(l.stdout, /### 54\./); assert.ok(bytes(l.stdout) < 9000, String(bytes(l.stdout)));
  assert.ok(json("man-app", "--nganh=lms", "--khuon=khong").byte > 10_000);
  const r = run("man-app", "--nganh=lms", "--khuon=K9", "--the=999"); assert.notEqual(r.status, 0); assert.match(r.stderr, /25\. Modal dialog/);
});

/** Cổng và luật cứng không được rơi khi rút gọn. */
const PHAI_CON = ["uiux-app-mobile", "detect-context.mjs", "DESIGN.md", "DỪNG", "brandkit", "dung-artifact.mjs", "3 điểm bản cũ", "chờ duyệt", "Q ≥ 80", "subagent", "hoc-chon-loc.md", "≤ 10 dòng",
  "vietnamese", "4.5:1", "3:1", "do-tuong-phan.mjs", "currentColor", "emoji", "div onClick", "focus-visible", "isComposing", "24×24", "44×44", "aria-current", "tabular-nums",
  "placeholder", "autocomplete", "Hoàn tác", "gõ để xác nhận", "khung xương", "không quyền", "Thử lại", "12.500.000 ₫", "prefers-reduced-motion", "transition: all", "z-[", "Không bịa", "320", "1440", "Nặng", "Đạt sẵn", "Kéo-thả", "≤ 4 tầng", "data-testid"];
test("SKILL.md còn đủ cổng và luật cứng", () => {
  const s = read("SKILL.md");
  assert.deepEqual(PHAI_CON.filter((w) => !s.toLowerCase().includes(w.toLowerCase())), []);
});

test("đường dẫn trong SKILL.md và 00-duong-doc.md có thật", () => {
  const broken = [];
  for (const f of ["SKILL.md", "references/00-duong-doc.md"]) for (const [, p] of read(f).matchAll(/`((?:scripts|templates|references|nghien-cuu)\/[\w./-]+\.\w+)`/g)) if (!fs.existsSync(path.join(ROOT, p))) broken.push(`${f} → ${p}`);
  assert.deepEqual(broken, []);
});
