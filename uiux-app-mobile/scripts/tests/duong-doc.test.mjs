/** Kiểm SKILL.md gọn mà đủ luật, và đường đọc 00 khớp file thật. Chạy: node --test scripts/tests/duong-doc.test.mjs */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const kb = (s) => Buffer.byteLength(s, "utf8") / 1000;
const doc = read("references/00-duong-doc.md");
const duong = doc.split(/^(?=## )/m).filter((s) => /^## [a-g]\. /.test(s));

test("SKILL.md và description trong trần", () => {
  assert.ok(kb(read("SKILL.md")) <= 11.5, `SKILL.md ${kb(read("SKILL.md"))} KB`);
  assert.ok(/^description: "([\s\S]*?)"\n---/m.exec(read("SKILL.md"))[1].length <= 1024);
});

test("SKILL.md nêu đủ 7 đường và dặn chỉ đọc một mục", () => {
  assert.equal(duong.length, 7);
  for (const d of duong) assert.match(read("SKILL.md"), new RegExp(`\\| \`${d[3]}\` \\|`));
  assert.match(read("SKILL.md"), /không đọc cả file/);
});

test("dòng Tổng của mỗi đường khớp số cộng thật (± 3 KB) và ≤ 125 KB", () => {
  const nen = kb(read("SKILL.md")) + kb(doc.split(/^## /m)[0]);
  for (const d of duong) {
    const cong = [...d.matchAll(/^\| \d+ \|.*\| ([\d.]+) \|$/gm)].reduce((n, m) => n + Number(m[1]), 0) + nen + kb(d);
    const ghi = Number(/Tổng ≈ (\d+) KB/.exec(d)[1]);
    assert.ok(Math.abs(cong - ghi) <= 3, `${d.slice(3, 40)}: ghi ${ghi}, cộng ${cong.toFixed(1)}`);
    assert.ok(ghi <= 125, d.slice(3, 40));
  }
});

test("mọi chương đều tra được từ mục Tra cứu", () => {
  const tra = doc.slice(doc.indexOf("## Tra cứu"));
  assert.deepEqual(fs.readdirSync(path.join(ROOT, "references")).filter((f) => /^\d\d-.*\.md$/.test(f) && !f.startsWith("00-") && !tra.includes(f)), []);
  for (const f of ["goi/viomni/GOI.md", "nganh/README.md", "token.md", "thanh-phan-37.md", "thanh-phan-mo-rong.md", "templates/mobile-frame.html", "scripts/do-tinh-mobile.mjs"]) assert.ok(tra.includes(f), f);
});

test("đường dẫn trong SKILL.md và 00 có thật", () => {
  const broken = [];
  for (const f of ["SKILL.md", "references/00-duong-doc.md"]) for (const [, p] of read(f).matchAll(/`((?:scripts|templates|references|nghien-cuu|goi)\/[\w./-]+\.\w+)`/g)) if (!fs.existsSync(path.join(ROOT, p))) broken.push(`${f} → ${p}`);
  assert.deepEqual(broken, []);
});

const PHAI_CON = ["GOI.md", "Chờ duyệt", "≥ 80", "hoc-chon-loc.md", "brandkit|cổng Logo", "accent", "12.500.000đ", "FittedBox", "44 / 48", "≤ 2 lớp mờ", "4.5:1", "7:1", "Hoàn tác", "gõ để xác nhận", "không ‹", "Mở Cài đặt", "Nặng / Nhẹ / Đạt sẵn", "Hiệu năng cảm nhận", "390 × 844", "≤ 10 dòng", "code-read", "do-tuong-phan.py", "Appllama"];
test("SKILL.md còn đủ cổng và luật cứng", () => {
  const s = read("SKILL.md");
  assert.deepEqual(PHAI_CON.filter((w) => !w.split("|").some((x) => s.includes(x))), []);
});
