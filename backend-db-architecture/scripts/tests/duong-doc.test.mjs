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

const TRAN_KB = 40, TRAN_SKILL = 11_500, TRAN_PHAN = 28_500; // byte, không phải ký tự
const duong = () => [...read("references/00-duong-doc.md").matchAll(/^## `([a-z-]+)`/gm)].map((m) => m[1]);
const DU_AN = ["lms", "erp", "ecommerce", "saas"], DB = ["03", "04"];

test("SKILL.md và description trong trần", () => {
  const s = read("SKILL.md");
  assert.ok(bytes(s) <= TRAN_SKILL, `SKILL.md ${bytes(s)} byte`);
  const d = /^description: >-\n([\s\S]*?)\n---/m.exec(s)[1].trim();
  assert.ok(d.length <= 1024, `description ${d.length} ký tự`);
});

test("SKILL.md nêu đủ mọi đường và lệnh đọc", () => {
  const s = read("SKILL.md");
  assert.ok(duong().length >= 7);
  assert.deepEqual(duong().filter((d) => !s.includes(`\`${d}\``)), []);
  assert.match(s, /node scripts\/doc-muc\.mjs/);
});

test("mọi mục trỏ tới đều có thật, mọi đường × DB × loại dự án ≤ 40 KB", async () => {
  const skill = bytes(read("SKILL.md"));
  const het = await chayHet(duong().flatMap((d) => DB.flatMap((db) => DU_AN.map((p) => [d, `--db=${db}`, `--du-an=${p}`]))));
  assert.deepEqual(het.flatMap(([a, r]) => r.thieu.map((t) => `${a[0]}: ${t}`)), []);
  assert.deepEqual(het.map(([a, r]) => [a.join(" "), (skill + r.byte) / 1000]).filter(([, kb]) => kb > TRAN_KB), []);
});

test("chia phần không mất mục", () => {
  const all = json("audit", "--db=04", "--du-an=lms");
  const parts = Array.from({ length: all.soPhan }, (_, i) => run("audit", "--db=04", "--du-an=lms", `--phan=${i + 1}`).stdout);
  for (const p of parts) assert.ok(bytes(p) <= TRAN_PHAN, `${bytes(p)} byte`);
  for (const m of all.muc) assert.ok(parts.join("\n").includes(m.tieuDe), m.tieuDe);
});

const PHAI_CON = ["detect-backend-context.mjs", "score-audit.mjs", "--changed=origin/", "INCOMPLETE", "CHƯA ĐỦ", "audit-report.md", "adr-template.md", "domain-blueprint.md", "Chờ duyệt", "Expand-Contract", "Strangler", "EXPLAIN", "3 lăng kính", "PostgreSQL", "MongoDB", "Polyglot", "Modular Monolith", "uiux-web"];
test("SKILL.md còn đủ cổng và quyết định nhanh", () => {
  const s = read("SKILL.md").toLowerCase();
  assert.deepEqual(PHAI_CON.filter((w) => !s.includes(w.toLowerCase())), []);
});
