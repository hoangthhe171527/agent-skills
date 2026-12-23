#!/usr/bin/env node
/**
 * score-audit.mjs — tính Cổng và điểm Q (0–100) cho `backend-db-architecture` (khớp references/11-cham-diem.md).
 *
 *   node scripts/score-audit.mjs <findings.json> [--repo <thư mục>]... [--markdown] [--pretty]
 *   Get-Content findings.json | node scripts/score-audit.mjs --stdin [...]
 *
 * --repo (lặp lại được): đối chiếu mọi `file:dòng` với repo thật; file hoặc dòng không có thật thì từ chối chấm.
 *
 * Đầu vào:
 * {
 *   "project": "Tên dự án",
 *   "checked": {                       // trục KHÔNG có lỗi cũng phải ghi đã xem gì
 *     "A3": ["database/migrations/2026_01_02_idx.php:18", "cmd: explain orders.list → IXSCAN, 20 docs"]
 *   },
 *   "notApplicable": { "A9": "Một app CRUD, không phát sự kiện" },   // bắt buộc có lý do
 *   "findings": [{
 *     "id": "F-01", "axis": "A1", "severity": 4,       // 4=P0 3=P1 2=P2 1=P3
 *     "scope": "systemic",                              // "local" | "systemic"
 *     "rule": "S1 / BD-DOM-01",                         // có mã S1–S8 thì tự tính là vi phạm Sàn
 *     "title": "LMS dùng chung DB với Quản lý",
 *     "evidence": "apps/lms/.env:1"                     // bắt buộc
 *   }]
 * }
 * Bằng chứng hợp lệ: `đường/dẫn/file.ext`, `file.ext:dòng`, hoặc `cmd: <lệnh> → <kết quả thấy được>`.
 *
 * Exit: 0 Cổng ĐẠT · 1 đầu vào sai · 2 Cổng CHẶN / SỬA / CHƯA ĐỦ.
 */
import fs from "node:fs";
import path from "node:path";

const AXES = [
  { id: "A1",  name: "Chủ quyền Dữ liệu & Tách Miền (Wipe-Test)",        weight: 2 },
  { id: "A2",  name: "Thiết kế Schema & Toàn vẹn Dữ liệu (PG / Mongo)",   weight: 2 },
  { id: "A3",  name: "Chiến lược Index & Hiệu năng Truy vấn",             weight: 1 },
  { id: "A4",  name: "Migration & Tiến hoá Schema An toàn",               weight: 1 },
  { id: "A5",  name: "Hợp đồng REST API & Tương thích ngược",             weight: 1 },
  { id: "A6",  name: "Ngữ nghĩa HTTP & Xử lý Lỗi Chuẩn (RFC 9457)",       weight: 1 },
  { id: "A7",  name: "Bảo mật API, Auth & Cô lập Quyền (OWASP/JWT)",      weight: 2 },
  { id: "A8",  name: "Tích hợp Xuyên miền, ACL & Event Contract",         weight: 1 },
  { id: "A9",  name: "Nhất quán Phân tán, Outbox, Idempotency & Saga",    weight: 1 },
  { id: "A10", name: "Gateway, Chịu lỗi & Khả năng Scale",                weight: 1 },
  { id: "A11", name: "Kiểm thử Hợp đồng & Tự động hoá Chất lượng",        weight: 1 },
  { id: "A12", name: "Quan sát, Vận hành & Khôi phục",                    weight: 1 },
];
const AXIS_MAP = new Map(AXES.map((a) => [a.id, a]));

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h") || args.length === 0) {
  process.stdout.write(
    `Usage:\n` +
    `  node scripts/score-audit.mjs <findings.json> [--repo <dir>]... [--markdown] [--pretty]\n` +
    `  cat findings.json | node scripts/score-audit.mjs --stdin [--repo <dir>]... [--markdown]\n\n` +
    `Trục nào cũng phải có mặt ở findings, checked (kèm bằng chứng) hoặc notApplicable (kèm lý do); thiếu thì Cổng là CHƯA ĐỦ.\n` +
    `Exit: 0 = Cổng ĐẠT · 1 = đầu vào sai · 2 = chấm xong nhưng Cổng chưa ĐẠT (không phải lệnh lỗi).\n` +
    `Valid axes: ${AXES.map((a) => `${a.id}(w=${a.weight})`).join(", ")}\n`
  );
  process.exit(0);
}

const fail = (message) => { process.stderr.write(`${message}\n`); process.exit(1); };
const flags = new Set(), repos = [], positional = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--repo") {
    const dir = args[++i];
    if (!dir || !fs.existsSync(dir)) fail(`--repo cần một thư mục có thật (nhận: ${dir ?? "trống"}).`);
    repos.push(path.resolve(dir));
  } else if (["--stdin", "--markdown", "--pretty"].includes(args[i])) flags.add(args[i]);
  else if (args[i].startsWith("--")) fail(`Tham số không hợp lệ: ${args[i]}`);
  else positional.push(args[i]);
}

let input;
try {
  input = JSON.parse(fs.readFileSync(flags.has("--stdin") ? 0 : positional[0], "utf8").replace(/^\uFEFF/, ""));
} catch (err) {
  fail(`Không đọc được JSON đầu vào: ${err.message}`);
}

// ── Kiểm đầu vào: gom hết lỗi rồi báo một lần ──
const errors = [];
const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const COMMAND = /^(cmd|lệnh|db|http)\s*:\s*\S.*(→|=>|->)\s*\S/i;
const FILE_REF = /((?:[A-Za-z]:[\\/])?[^\s"'`()<>|:,;]*[\w\])}]\.[A-Za-z]\w{0,9}|[^\s"'`()<>|:,;]*\.env[\w.]*)(?::(\d+))?/g;
const lineCounts = new Map();
const countLines = (file) => {
  if (!lineCounts.has(file)) lineCounts.set(file, fs.statSync(file).isFile() ? fs.readFileSync(file, "utf8").split("\n").length : 0);
  return lineCounts.get(file);
};

function checkEvidence(value, where) {
  const list = (Array.isArray(value) ? value : [value]).filter((e) => typeof e === "string" && e.trim());
  if (!list.length) { errors.push(`${where}: thiếu evidence.`); return; }
  for (const e of list) {
    if (COMMAND.test(e.trim())) continue;
    const refs = [...e.matchAll(FILE_REF)].filter((m) => m[2] || /[\\/]/.test(m[1]));
    if (!refs.length) { errors.push(`${where}: evidence "${e}" không trỏ tới file, file:dòng hay "cmd: … → …".`); continue; }
    if (!repos.length) continue;
    for (const [, file, line] of refs) {
      const hit = repos.map((r) => path.resolve(r, file)).find((f) => fs.existsSync(f));
      if (!hit) errors.push(`${where}: không có file ${file}.`);
      else if (line && (+line < 1 || +line > countLines(hit))) errors.push(`${where}: ${file}:${line} vượt quá số dòng của file.`);
    }
  }
}

if (!isObject(input)) fail("JSON đầu vào phải là một object.");
if (!Array.isArray(input.findings)) errors.push("findings: phải là mảng (không có lỗi thì để []).");
const findings = (Array.isArray(input.findings) ? input.findings : []).map((f) => ({ ...f, floor: f?.floor === true || /\bS[1-8]\b/.test(String(f?.rule ?? "")) }));
const checked = input.checked ?? {};
const na = input.notApplicable ?? {};
if (!isObject(checked)) errors.push('checked: phải có dạng { "A3": ["file:dòng"] }.');
if (Array.isArray(na) ? na.length : !isObject(na)) errors.push('notApplicable: phải có dạng { "A9": "lý do" }.');

const naReason = new Map(isObject(na) ? Object.entries(na) : []);
for (const [id, reason] of naReason) {
  if (!AXIS_MAP.has(id)) errors.push(`notApplicable: không có trục ${id}.`);
  if (typeof reason !== "string" || reason.trim().length < 10) errors.push(`notApplicable.${id}: cần lý do cụ thể.`);
}
for (const [id, evidence] of Object.entries(isObject(checked) ? checked : {})) {
  if (!AXIS_MAP.has(id)) errors.push(`checked: không có trục ${id}.`);
  else if (naReason.has(id)) errors.push(`${id}: vừa checked vừa notApplicable.`);
  else checkEvidence(evidence, `checked.${id}`);
}
findings.forEach((f, i) => {
  const where = `findings[${i}] ${f.id ?? f.title ?? ""}`.trim();
  if (!AXIS_MAP.has(f.axis)) errors.push(`${where}: trục không hợp lệ '${f.axis}'.`);
  if (!Number.isInteger(f.severity) || f.severity < 0 || f.severity > 4) errors.push(`${where}: severity phải là số nguyên 0..4.`);
  if (naReason.has(f.axis)) errors.push(`${where}: trục ${f.axis} đang khai notApplicable.`);
  checkEvidence(f.evidence, where);
});
if (errors.length) fail(`Không chấm, đầu vào có ${errors.length} lỗi:\n${errors.map((e) => `  - ${e}`).join("\n")}`);

const notChecked = AXES.map((a) => a.id).filter((id) => !naReason.has(id) && !(id in checked) && !findings.some((f) => f.axis === id));

const counts = { sev4: 0, sev3: 0, sev2: 0, sev1: 0, floorViolations: 0, severeOrFloorS: 0 };
for (const f of findings) {
  if (f.severity === 0) continue;
  counts[`sev${f.severity}`]++;
  if (f.floor) counts.floorViolations++;
  if (f.severity === 4 || f.floor) counts.severeOrFloorS++;
}

let gate = "ĐẠT";
if (counts.sev4 > 0) gate = "CHẶN";
else if (counts.sev3 > 0 || counts.floorViolations > 0) gate = "SỬA";
else if (notChecked.length > 0 || naReason.size === AXES.length) gate = "CHƯA ĐỦ";

let weightedSum = 0;
let maxWeightedSum = 0;
let evaluatedAxesCount = 0;
const breakdown = [];

for (const axis of AXES) {
  if (naReason.has(axis.id)) {
    breakdown.push({ id: axis.id, name: axis.name, weight: axis.weight, status: "N/A", score: null, findingsCount: 0 });
    continue;
  }
  if (notChecked.includes(axis.id)) {
    breakdown.push({ id: axis.id, name: axis.name, weight: axis.weight, status: "CHƯA KIỂM", score: null, findingsCount: 0 });
    continue;
  }
  evaluatedAxesCount++;
  const axFindings = findings.filter((f) => f.axis === axis.id && f.severity > 0);
  let d = 4;
  if (axFindings.length > 0) {
    const maxSev = Math.max(...axFindings.map((f) => f.severity));
    const countGe2 = axFindings.filter((f) => f.severity >= 2).length;
    const hasSystemicAtMax = axFindings.some((f) => f.severity === maxSev && f.scope === "systemic");
    const extraPenalty = countGe2 > 1 ? 0.5 * (countGe2 - 1) : 0;
    const systemicPenalty = hasSystemicAtMax ? 0.5 : 0;
    d = Math.max(0, 4 - maxSev - extraPenalty - systemicPenalty);
  }
  weightedSum += axis.weight * d;
  maxWeightedSum += axis.weight * 4;
  breakdown.push({
    id: axis.id,
    name: axis.name,
    weight: axis.weight,
    status: "EVALUATED",
    score: Number(d.toFixed(2)),
    findingsCount: axFindings.length,
  });
}

const rawQ = (100 * weightedSum) / maxWeightedSum - 2 * Math.sqrt(counts.severeOrFloorS);
const Q = maxWeightedSum > 0 ? Math.round(Math.max(0, Math.min(100, rawQ))) : null;
const readyForProduction = gate === "ĐẠT" && Q >= 80;

const missing = notChecked.length ? `, chưa kiểm: ${notChecked.join(" ")}` : "";
const summaryLine =
  `Cổng ${gate} · Q ${Q ?? "—"} (${evaluatedAxesCount}/${AXES.length} tiêu chí${missing}) · ` +
  `${counts.sev4}×P0 · ${counts.sev3}×P1 · ${counts.sev2}×P2 · ${counts.sev1}×P3 · vi phạm Sàn: ${counts.floorViolations}`;

const result = {
  project: input.project || "Unnamed Project",
  gate,
  Q,
  readyForProduction,
  evaluatedAxes: evaluatedAxesCount,
  totalAxes: AXES.length,
  notChecked,
  evidenceVerified: repos.length > 0,
  counts,
  summaryLine,
  breakdown,
};

if (flags.has("--markdown")) {
  const show = (b) => {
    if (b.status === "N/A") return `N/A: ${naReason.get(b.id)}`;
    if (b.status === "CHƯA KIỂM") return "—";
    const own = findings.filter((f) => f.axis === b.id && f.severity > 0).map((f) => f.id ?? f.title);
    return own.length ? own.join(", ") : [checked[b.id]].flat().join("; ");
  };
  process.stdout.write([
    `### Kết quả Chấm điểm — ${result.project}`,
    ``,
    `> **${summaryLine}**  `,
    `> Sẵn sàng production: **${readyForProduction ? "ĐẠT CHUẨN" : notChecked.length ? "CHƯA KẾT LUẬN ĐƯỢC (còn trục chưa kiểm)" : "CHƯA ĐẠT (cần khắc phục)"}**  `,
    `> Bằng chứng: ${repos.length ? "đã đối chiếu file và dòng với repo" : "CHƯA đối chiếu với repo (chạy lại với --repo)"}`,
    ``,
    `| Trục | Tiêu chí | Trọng số | Điểm (0–4) | Phát hiện / bằng chứng đã xem |`,
    `|---|---|---:|---:|---|`,
    ...breakdown.map((b) => `| **${b.id}** | ${b.name} | ×${b.weight} | ${b.score ?? b.status} | ${show(b).replace(/\|/g, "\\|")} |`),
    ``,
  ].join("\n"));
} else {
  process.stdout.write(JSON.stringify(result, null, flags.has("--pretty") ? 2 : 0) + "\n");
}
process.exitCode = gate === "ĐẠT" ? 0 : 2;
