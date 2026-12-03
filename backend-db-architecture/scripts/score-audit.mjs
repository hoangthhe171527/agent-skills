#!/usr/bin/env node
/**
 * score-audit.mjs — Deterministic Gate + Quality Score Q (0–100) calculator
 * for `backend-db-architecture` (matches references/11-cham-diem.md 1:1).
 *
 * Usage:
 *   node scripts/score-audit.mjs <findings.json> [--markdown] [--pretty]
 *   Get-Content findings.json | node scripts/score-audit.mjs --stdin [--markdown]
 *   node scripts/score-audit.mjs --help
 *
 * Input JSON schema:
 * {
 *   "project": "Tên dự án",
 *   "notApplicable": ["A9"],           // optional axes excluded from scoring
 *   "findings": [
 *     {
 *       "id": "F-01",
 *       "axis": "A1",                  // A1..A12
 *       "severity": 4,                 // 0..4 (4=P0, 3=P1, 2=P2, 1=P3)
 *       "floor": true,                 // true if violates Floor Rule S1..S8
 *       "scope": "systemic",           // "local" | "systemic"
 *       "rule": "S1 / BD-DOM-01",
 *       "title": "App LMS dùng chung DB với App Quản lý",
 *       "evidence": "apps/lms/.env:1"
 *     }
 *   ]
 * }
 */
import fs from "node:fs";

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
    `  node scripts/score-audit.mjs <findings.json> [--markdown] [--pretty]\n` +
    `  cat findings.json | node scripts/score-audit.mjs --stdin [--markdown]\n\n` +
    `Valid axes: ${AXES.map((a) => `${a.id}(w=${a.weight})`).join(", ")}\n`
  );
  process.exit(0);
}

const useStdin = args.includes("--stdin");
const asMarkdown = args.includes("--markdown");
const pretty = args.includes("--pretty");
const filePath = args.find((a) => !a.startsWith("--"));

let raw = "";
try {
  raw = useStdin ? fs.readFileSync(0, "utf8") : fs.readFileSync(filePath, "utf8");
} catch (err) {
  process.stderr.write(`Không đọc được dữ liệu đầu vào: ${err.message}\n`);
  process.exit(1);
}

let input;
try {
  input = JSON.parse(raw);
} catch (err) {
  process.stderr.write(`JSON đầu vào không hợp lệ: ${err.message}\n`);
  process.exit(1);
}

const findings = Array.isArray(input.findings) ? input.findings : [];
const naSet = new Set(Array.isArray(input.notApplicable) ? input.notApplicable : []);

for (const f of findings) {
  if (!AXIS_MAP.has(f.axis)) {
    process.stderr.write(`Trục không hợp lệ '${f.axis}' ở phát hiện '${f.title || f.id}'.\n`);
    process.exit(1);
  }
  if (typeof f.severity !== "number" || f.severity < 0 || f.severity > 4 || !Number.isInteger(f.severity)) {
    process.stderr.write(`Mức nghiêm trọng không hợp lệ '${f.severity}' ở phát hiện '${f.title || f.id}' (phải là số nguyên 0..4).\n`);
    process.exit(1);
  }
  if (naSet.has(f.axis)) {
    process.stderr.write(`Trục '${f.axis}' bị đánh dấu notApplicable nhưng lại có phát hiện.\n`);
    process.exit(1);
  }
}

const counts = { sev4: 0, sev3: 0, sev2: 0, sev1: 0, floorViolations: 0, severeOrFloorS: 0 };
for (const f of findings) {
  if (f.severity === 4) counts.sev4++;
  else if (f.severity === 3) counts.sev3++;
  else if (f.severity === 2) counts.sev2++;
  else if (f.severity === 1) counts.sev1++;
  if (f.floor === true) counts.floorViolations++;
  if (f.severity === 4 || f.floor === true) counts.severeOrFloorS++;
}

let gate = "ĐẠT";
if (counts.sev4 > 0) gate = "CHẶN";
else if (counts.sev3 > 0 || counts.floorViolations > 0) gate = "SỬA";

let weightedSum = 0;
let maxWeightedSum = 0;
let evaluatedAxesCount = 0;
const breakdown = [];

for (const axis of AXES) {
  if (naSet.has(axis.id)) {
    breakdown.push({ id: axis.id, name: axis.name, weight: axis.weight, status: "N/A", score: null, findingsCount: 0 });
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

const rawQ = maxWeightedSum > 0 ? (100 * weightedSum) / maxWeightedSum - 2 * Math.sqrt(counts.severeOrFloorS) : 0;
const Q = Math.round(Math.max(0, Math.min(100, rawQ)));
const readyForProduction = gate === "ĐẠT" && Q >= 80;

const summaryLine =
  `Cổng ${gate} · Q ${Q} (${evaluatedAxesCount}/${AXES.length} tiêu chí) · ` +
  `${counts.sev4}×P0 · ${counts.sev3}×P1 (Sàn ${counts.floorViolations}) · ${counts.sev2}×P2 · ${counts.sev1}×P3`;

const result = {
  project: input.project || "Unnamed Project",
  gate,
  Q,
  readyForProduction,
  evaluatedAxes: evaluatedAxesCount,
  totalAxes: AXES.length,
  counts,
  summaryLine,
  breakdown,
};

if (asMarkdown) {
  const lines = [
    `### Kết quả Chấm điểm — ${result.project}`,
    ``,
    `> **${summaryLine}**  `,
    `> Trạng thái sẵn sàng Production: **${readyForProduction ? "ĐẠT CHUẨN" : "CHƯA ĐẠT (cần khắc phục)"}**`,
    ``,
    `| Trục | Tiêu chí | Trọng số | Điểm (0–4) | Số phát hiện |`,
    `|---|---|---:|---:|---:|`,
    ...breakdown.map((b) => `| **${b.id}** | ${b.name} | ×${b.weight} | ${b.score === null ? "N/A" : b.score} | ${b.findingsCount} |`),
    ``,
  ];
  process.stdout.write(lines.join("\n"));
} else {
  process.stdout.write(JSON.stringify(result, null, pretty ? 2 : 0) + "\n");
}
