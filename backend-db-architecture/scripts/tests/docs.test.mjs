/** Kiểm tài liệu của skill khớp với nhau và với script. Chạy: node --test scripts/tests/docs.test.mjs */
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const docs = ["SKILL.md", ...["references", "references/du-an", "templates"].flatMap((d) =>
  fs.readdirSync(path.join(ROOT, d)).filter((f) => f.endsWith(".md")).map((f) => `${d}/${f}`))];
const floorRow = (n) => read("SKILL.md").split("\n").find((l) => l.startsWith(`| **S${n}** |`)) ?? "";

/** Điều bắt buộc trong luật toàn cục của người dùng (CLAUDE.md / GEMINI.md / AGENTS.md) mà bảng Luật Sàn phải nói tới. */
const MUST = {
  1: ["Application/Contracts", "$lookup", "baseline", "Wipe-Test"],
  2: ["OpenAPI", "AsyncAPI", "timeout", "SSRF", "circuit breaker", "traceparent"],
  3: ["Outbox", "after_commit", "Idempotency-Key", "nuốt"],
  4: ["$jsonSchema", "$slice", "schema_version", "NUMERIC", "$fillable"],
  5: ["9457", "trace_id", "getMessage()", "per_page"],
  6: ["tenant", "scope", "refresh", "413", "nosniff", "PII"],
  7: ["Expand-Contract", "down()", "batch"],
  8: ["/health/live", "/health/ready", "N+1", "file:line"],
};
for (const [n, words] of Object.entries(MUST)) {
  test(`SKILL.md: luật S${n} đủ ý`, () => {
    const row = floorRow(n);
    assert.deepEqual(words.filter((w) => !row.toLowerCase().includes(w.toLowerCase())), []);
  });
}

test("không còn chỗ nào nói chỉ có S1–S7", () => {
  assert.deepEqual(docs.filter((f) => /S1`?\s*[–-]\s*`?S7/.test(read(f))), []);
});

test("mọi link nội bộ và đường dẫn scripts/ templates/ đều có thật", () => {
  const broken = [];
  for (const f of docs) {
    for (const [, link] of read(f).matchAll(/\]\((\.{1,2}\/[^)#\s]+)/g)) if (!fs.existsSync(path.join(ROOT, path.dirname(f), link))) broken.push(`${f} → ${link}`);
    for (const [, p] of read(f).matchAll(/`((?:scripts|templates)\/[\w./-]+\.\w+)`/g)) if (!fs.existsSync(path.join(ROOT, p))) broken.push(`${f} → ${p}`);
  }
  assert.deepEqual(broken, []);
});

test("lỗi kỹ thuật cũ không quay lại", () => {
  const mongo = read("references/04-mongodb.md"), pg = read("references/03-postgresql.md");
  assert.doesNotMatch(mongo, /32 ?MB/);
  assert.doesNotMatch(mongo, /\/\$abc\//);
  const cic = pg.slice(pg.indexOf("**Tạo / xoá Index luôn dùng"));
  assert.match(cic, /statement_timeout = 0/);
  assert.match(cic, /indisvalid/);
});

test("ví dụ findings.json trong chương 11 chạy được với script chấm", () => {
  const block = /```json\n(\{[\s\S]*?"checked"[\s\S]*?)\n```/.exec(read("references/11-cham-diem.md"));
  assert.ok(block, "chương 11 chưa có ví dụ JSON");
  const r = spawnSync(process.execPath, [path.join(ROOT, "scripts/score-audit.mjs"), "--stdin"], { input: block[1], encoding: "utf8" });
  assert.notEqual(r.status, 1, r.stderr);
  assert.equal(JSON.parse(r.stdout).notChecked.length, 0);
});

test("chương 10, 11 và mẫu báo cáo biết các trạng thái của script", () => {
  assert.match(read("references/10-quy-trinh-va-cong-kiem.md"), /INCOMPLETE/);
  assert.match(read("references/10-quy-trinh-va-cong-kiem.md"), /--repo/);
  assert.match(read("references/11-cham-diem.md"), /CHƯA ĐỦ/);
  assert.match(read("templates/audit-report.md"), /CHƯA ĐỦ/);
});
