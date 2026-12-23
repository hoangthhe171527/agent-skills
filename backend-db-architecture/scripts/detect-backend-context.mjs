#!/usr/bin/env node
/**
 * detect-backend-context.mjs — quét tĩnh, chỉ đọc, cho `backend-db-architecture`. Không cần package ngoài.
 *
 *   node scripts/detect-backend-context.mjs [repo] [--pretty]
 *     --changed=<ref>     chỉ báo cảnh báo ở file khác với <ref> (vd origin/main) và file chưa commit
 *     --only=CODE,CODE    chỉ in các mã này
 *     --max-samples=N     số vị trí in ra cho mỗi mã (mặc định 5)
 *     --max-code=N        trần số file code được soi (mặc định 40000)
 *
 * Đọc `status` trước, rồi mới đọc `smells`:
 *   CLEAN       đã soi hết, không khớp mẫu nào. KHÔNG có nghĩa là đạt chuẩn: 12 trục vẫn phải kiểm bằng mắt.
 *   FINDINGS    có cảnh báo. `confirmed: false` là ỨNG VIÊN: mở code xác nhận trước khi đưa vào báo cáo.
 *   INCOMPLETE  còn file chưa soi, hoặc phần lớn code viết bằng ngôn ngữ chưa có luật. Không được kết luận sạch.
 *
 * Exit: 0 CLEAN / FINDINGS · 1 sai tham số hoặc không có thư mục · 2 INCOMPLETE.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { listFiles, readText as readSource, maskComments, lineIndex, isTest, isGenerated } from "./lib/source.mjs";
import { RULES, LANGS_WITH_RULES, buildContext } from "./lib/rules.mjs";

const args = process.argv.slice(2);
const option = (name) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const fail = (message) => { process.stderr.write(`${message}\n`); process.exit(1); };
const positive = (name, fallback) => {
  const v = option(name);
  if (v === undefined) return fallback;
  if (!/^[1-9]\d*$/.test(v)) fail(`--${name} phải là số nguyên dương.`);
  return Number(v);
};
const unknown = args.find((a) => a.startsWith("--") && !/^--(pretty$|(changed|only|max-samples|max-code)=.)/.test(a));
if (unknown) fail(`Tham số không hợp lệ: ${unknown}`);

const pretty = args.includes("--pretty");
const root = path.resolve(args.find((a) => !a.startsWith("--")) || process.cwd());
const maxSamples = positive("max-samples", 5);
const maxCode = positive("max-code", 40000);
const only = option("only")?.split(",");
const changedRef = option("changed");

if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) fail(`Target directory not found: ${root}`);

const CODE_EXT_RE = /\.(ts|tsx|js|jsx|mjs|cjs|php|py|java|kt|go|cs|rb|rs|sql|prisma)$/i;
/** Soi trước nơi có nghiệp vụ, để nếu chạm trần thì phần bị bỏ là phần ít quan trọng nhất. */
const AREA_ORDER = ["modules", "app", "src", "packages", "services", "apps", "database", "prisma", "routes", "config"];

const rel = (p) => path.relative(root, p).replace(/\\/g, "/") || ".";
const readText = (p) => readSource(p).text;
const readJson = (p) => { try { return JSON.parse(readText(p)); } catch { return null; } };

function findGitRoot(start) {
  for (let cur = start; ;) {
    if (fs.existsSync(path.join(cur, ".git"))) return cur.replace(/\\/g, "/");
    const parent = path.dirname(cur);
    if (parent === cur) return null;
    cur = parent;
  }
}

const listing = listFiles(root);
const relFiles = listing.files.filter((r) => !isTest(r));
if (listing.source === "git") {
  // .env thường bị gitignore nhưng cần để biết app nào trỏ chung DB (chỉ in tên biến, không in giá trị).
  for (const r of [...relFiles]) {
    if (!/(^|\/)(package|composer)\.json$/.test(r)) continue;
    const env = path.posix.join(path.posix.dirname(r), ".env");
    if (fs.existsSync(path.join(root, env)) && !relFiles.includes(env)) relFiles.push(env);
  }
}
const allFiles = relFiles.map((r) => path.join(root, r));
const allDirs = [...new Set(relFiles.flatMap((r) => r.split("/").slice(0, -1).map((_, i, parts) => parts.slice(0, i + 1).join("/"))))].map((d) => path.join(root, d));

const out = {
  root: root.replace(/\\/g, "/"),
  gitRoot: findGitRoot(root),
  status: "INCOMPLETE",
  note: "",
  scannedFiles: 0,
  truncated: false,
  coverage: null,
  topology: "unknown",
  apps: [],
  dbEngines: [],
  databaseArtifacts: {
    prismaSchemas: [],
    dbmlFiles: [],
    migrationDirs: [],
    dockerComposeFiles: [],
    dockerServices: [],
    envDbVars: [],
  },
  apiAndContracts: {
    openApiSpecs: [],
    asyncApiSpecs: [],
    spectralConfigs: [],
    pactFiles: [],
    otherTestingConfigs: [],
  },
  signals: {
    hasProblemJson: false,
    hasOutboxPattern: false,
    hasIdempotencyKey: false,
    hasJwksOrAsymmetricJwt: false,
    hasPostgresRls: false,
    hasMongoJsonSchema: false,
    hasHealthEndpoints: false,
  },
  signalEvidence: {},
  smells: [],
};

const addUnique = (arr, val) => {
  if (val && !arr.includes(val)) arr.push(val);
};

// 1. Detect Apps / Services from Manifests
for (const file of allFiles) {
  const base = path.basename(file);
  const dir = path.dirname(file);
  const relDir = rel(dir);

  if (base === "package.json") {
    const pkg = readJson(file);
    if (!pkg) continue;
    const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
    const frameworks = [];
    const orms = [];
    const dbs = [];

    if (deps["@nestjs/core"]) frameworks.push("NestJS");
    if (deps["express"]) frameworks.push("Express");
    if (deps["fastify"]) frameworks.push("Fastify");
    if (deps["hono"]) frameworks.push("Hono");
    if (deps["koa"]) frameworks.push("Koa");
    if (deps["@adonisjs/core"]) frameworks.push("AdonisJS");
    if (deps["next"]) frameworks.push("Next.js");

    if (deps["prisma"] || deps["@prisma/client"]) orms.push("Prisma");
    if (deps["typeorm"]) orms.push("TypeORM");
    if (deps["drizzle-orm"]) orms.push("Drizzle");
    if (deps["mongoose"]) { orms.push("Mongoose"); dbs.push("mongodb"); }
    if (deps["mongodb"]) dbs.push("mongodb");
    if (deps["pg"] || deps["postgres"] || deps["@neondatabase/serverless"]) dbs.push("postgresql");
    if (deps["mysql2"] || deps["mysql"]) dbs.push("mysql");
    if (deps["sequelize"]) orms.push("Sequelize");
    if (deps["knex"]) orms.push("Knex");
    if (deps["ioredis"] || deps["redis"]) dbs.push("redis");
    if (deps["amqplib"] || deps["kafkajs"] || deps["nats"] || deps["bullmq"]) frameworks.push("AsyncBroker/Queue");

    if (deps["@pact-foundation/pact"]) addUnique(out.apiAndContracts.pactFiles, rel(file));
    if (deps["@stoplight/spectral-cli"] || deps["@stoplight/spectral-core"]) addUnique(out.apiAndContracts.spectralConfigs, rel(file));
    if (deps["newman"] || deps["dredd"] || deps["@stoplight/prism-cli"]) addUnique(out.apiAndContracts.otherTestingConfigs, rel(file));

    if (frameworks.length || orms.length || dbs.length) {
      dbs.forEach((d) => addUnique(out.dbEngines, d));
      out.apps.push({
        name: pkg.name || relDir,
        path: relDir,
        runtime: "Node.js",
        frameworks,
        orms,
        dbs: [...new Set(dbs)],
      });
    }
  } else if (base === "composer.json") {
    const comp = readJson(file);
    if (!comp) continue;
    const deps = { ...(comp.require || {}), ...(comp["require-dev"] || {}) };
    const frameworks = [];
    const orms = [];
    const dbs = [];
    if (deps["laravel/framework"]) { frameworks.push("Laravel"); orms.push("Eloquent"); }
    if (deps["symfony/framework-bundle"]) frameworks.push("Symfony");
    if (deps["mongodb/laravel-mongodb"] || deps["mongodb/mongodb"]) dbs.push("mongodb");
    if (deps["predis/predis"]) dbs.push("redis");
    const generator = ["dedoc/scramble", "darkaonline/l5-swagger", "knuckleswtf/scribe"].find((d) => deps[d]);
    if (generator) addUnique(out.apiAndContracts.otherTestingConfigs, `${rel(file)} (${generator})`);
    dbs.forEach((d) => addUnique(out.dbEngines, d));
    out.apps.push({ name: comp.name || relDir, path: relDir, runtime: "PHP", frameworks, orms, dbs });
  } else if (base === "go.mod") {
    const txt = readText(file);
    const frameworks = [];
    const orms = [];
    const dbs = [];
    if (/gin-gonic\/gin/.test(txt)) frameworks.push("Gin");
    if (/labstack\/echo/.test(txt)) frameworks.push("Echo");
    if (/gofiber\/fiber/.test(txt)) frameworks.push("Fiber");
    if (/gorm\.io\/gorm/.test(txt)) orms.push("GORM");
    if (/sqlc|jackc\/pgx/.test(txt)) dbs.push("postgresql");
    if (/mongo-driver/.test(txt)) dbs.push("mongodb");
    if (/go-redis/.test(txt)) dbs.push("redis");
    dbs.forEach((d) => addUnique(out.dbEngines, d));
    out.apps.push({ name: relDir, path: relDir, runtime: "Go", frameworks, orms, dbs });
  } else if (base === "pom.xml" || base === "build.gradle" || base === "build.gradle.kts") {
    const txt = readText(file);
    const frameworks = [];
    const orms = [];
    const dbs = [];
    if (/spring-boot/.test(txt)) frameworks.push("Spring Boot");
    if (/springdoc-openapi/.test(txt)) addUnique(out.apiAndContracts.otherTestingConfigs, `${rel(file)} (springdoc)`);
    if (/spring-boot-starter-data-jpa|hibernate/.test(txt)) orms.push("JPA/Hibernate");
    if (/postgresql/.test(txt)) dbs.push("postgresql");
    if (/mongodb/.test(txt)) dbs.push("mongodb");
    if (/redis/.test(txt)) dbs.push("redis");
    if (/au\.com\.dius\.pact/.test(txt)) addUnique(out.apiAndContracts.pactFiles, rel(file));
    dbs.forEach((d) => addUnique(out.dbEngines, d));
    out.apps.push({ name: relDir, path: relDir, runtime: "JVM", frameworks, orms, dbs });
  } else if (base === "pyproject.toml" || base === "requirements.txt") {
    const txt = readText(file);
    const frameworks = [];
    const orms = [];
    const dbs = [];
    if (/fastapi/i.test(txt)) frameworks.push("FastAPI");
    if (/django/i.test(txt)) frameworks.push("Django");
    if (/flask/i.test(txt)) frameworks.push("Flask");
    if (/sqlalchemy/i.test(txt)) orms.push("SQLAlchemy");
    if (/beanie|motor|pymongo/i.test(txt)) dbs.push("mongodb");
    if (/psycopg|asyncpg/i.test(txt)) dbs.push("postgresql");
    if (/redis/i.test(txt)) dbs.push("redis");
    if (/schemathesis/i.test(txt)) addUnique(out.apiAndContracts.otherTestingConfigs, `${rel(file)} (schemathesis)`);
    if (frameworks.length || orms.length || dbs.length) {
      dbs.forEach((d) => addUnique(out.dbEngines, d));
      out.apps.push({ name: relDir, path: relDir, runtime: "Python", frameworks, orms, dbs });
    }
  }
}

// 2. Detect Database, Docker, Env & Contract Artifacts
for (const d of allDirs) {
  const b = path.basename(d).toLowerCase();
  if (b === "migrations" || b === "alembic" || b === "flyway" || b === "liquibase") {
    addUnique(out.databaseArtifacts.migrationDirs, rel(d));
  }
}

const envDbAssignments = [];

for (const file of allFiles) {
  const base = path.basename(file);
  const lower = base.toLowerCase();
  const r = rel(file);

  if (lower.endsWith(".prisma")) {
    addUnique(out.databaseArtifacts.prismaSchemas, r);
    const txt = readText(file);
    if (/provider\s*=\s*"postgresql"/i.test(txt)) addUnique(out.dbEngines, "postgresql");
    if (/provider\s*=\s*"mongodb"/i.test(txt)) addUnique(out.dbEngines, "mongodb");
    if (/provider\s*=\s*"mysql"/i.test(txt)) addUnique(out.dbEngines, "mysql");
  }
  if (lower.endsWith(".dbml")) addUnique(out.databaseArtifacts.dbmlFiles, r);
  if (/^(docker-)?compose.*\.ya?ml$/i.test(base)) {
    addUnique(out.databaseArtifacts.dockerComposeFiles, r);
    const txt = readText(file);
    const matches = txt.match(/image:\s*([^\s#]+)/gi) || [];
    for (const m of matches) {
      const img = m.replace(/^image:\s*/i, "").trim();
      addUnique(out.databaseArtifacts.dockerServices, `${r} -> ${img}`);
      if (/postgres/i.test(img)) addUnique(out.dbEngines, "postgresql");
      if (/mongo/i.test(img)) addUnique(out.dbEngines, "mongodb");
      if (/mysql|mariadb/i.test(img)) addUnique(out.dbEngines, "mysql");
      if (/redis/i.test(img)) addUnique(out.dbEngines, "redis");
    }
  }
  if (/^\.env(\.example|\.sample|\.template)?$/i.test(base)) {
    const txt = readText(file);
    for (const line of txt.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]*(?:DB|DATABASE|MONGO|POSTGRES|PG|MYSQL|REDIS)[A-Z0-9_]*)\s*=\s*(.*)$/);
      if (m) {
        const key = m[1];
        const val = m[2].trim().replace(/^(["'])(.*)\1$/, "$2"); // chỉ để so sánh, không bao giờ in ra
        addUnique(out.databaseArtifacts.envDbVars, `${r}: ${key}`);
        if (/postgres|pg/i.test(key) || /^postgres(ql)?:\/\//i.test(val)) addUnique(out.dbEngines, "postgresql");
        if (/mongo/i.test(key) || /^mongodb(\+srv)?:\/\//i.test(val)) addUnique(out.dbEngines, "mongodb");
        if (/(DATABASE_URL|MONGO_URI|MONGODB_URI|DB_DATABASE|DB_NAME)/i.test(key)) {
          envDbAssignments.push({ app: path.posix.dirname(r), file: r, key, val });
        }
      }
    }
  }
  const inCi = /(^|\/)\.(github|gitlab|circleci)\//.test(r);
  if (!inCi && /(openapi|swagger).*\.(ya?ml|json)$/i.test(base) && /^\s*["']?(openapi|swagger)["']?\s*:/m.test(readText(file))) addUnique(out.apiAndContracts.openApiSpecs, r);
  if (!inCi && /asyncapi.*\.(ya?ml|json)$/i.test(base) && /^\s*["']?asyncapi["']?\s*:/m.test(readText(file))) addUnique(out.apiAndContracts.asyncApiSpecs, r);
  if (/^\.?spectral.*\.(ya?ml|json|js)$/i.test(base)) addUnique(out.apiAndContracts.spectralConfigs, r);
  if (/\.pact\.|pact/i.test(base) && /\.(ts|js|json|java|py|go)$/i.test(base)) addUnique(out.apiAndContracts.pactFiles, r);
  if (/postman_collection|dredd\.yml|schemathesis/i.test(base)) addUnique(out.apiAndContracts.otherTestingConfigs, r);
}

// Determine Topology
const uniqueAppDirs = new Set(out.apps.map((a) => a.path));
if (uniqueAppDirs.size > 1) {
  out.topology = "multi-app-monorepo";
} else if (uniqueAppDirs.size === 1) {
  out.topology = "single-service";
}

// 3. Đọc code, đo độ phủ
const areaRank = (r) => { const i = AREA_ORDER.indexOf(r.split("/")[0]); return i < 0 ? AREA_ORDER.length : i; };
const codeRels = relFiles.filter((r) => CODE_EXT_RE.test(r) && !isGenerated(r)).sort((a, b) => areaRank(a) - areaRank(b));
const coverage = {
  source: listing.source,
  codeFiles: codeRels.length,
  scanned: 0,
  percent: 100,
  complete: true,
  byArea: {},
  byLanguage: {},
  languagesWithoutRules: [],
  notScanned: [],
};
out.coverage = coverage;

const files = [];
codeRels.forEach((r, i) => {
  const area = r.includes("/") ? r.split("/")[0] : ".";
  const ext = path.extname(r).slice(1).toLowerCase();
  const stat = (coverage.byArea[area] ??= { total: 0, scanned: 0 });
  stat.total++;
  coverage.byLanguage[ext] = (coverage.byLanguage[ext] ?? 0) + 1;
  const read = i < maxCode ? readSource(path.join(root, r)) : { overLimit: true };
  if (read.overLimit || read.tooLarge || read.missing) {
    if (coverage.notScanned.length < 5) coverage.notScanned.push(`${r} (${read.tooLarge ? "quá lớn" : read.missing ? "không đọc được" : "vượt --max-code"})`);
    return;
  }
  stat.scanned++;
  coverage.scanned++;
  const code = ext === "sql" ? read.text.replace(/--[^\n]*/g, (m) => " ".repeat(m.length))
    : ext === "py" || ext === "rb" ? read.text.replace(/^\s*#[^\n]*/gm, (m) => m.replace(/[^\n]/g, " "))
    : maskComments(read.text, ext === "php");
  files.push({ rel: r, ext, text: read.text, code });
});
coverage.percent = coverage.codeFiles ? Math.floor((100 * coverage.scanned) / coverage.codeFiles) : 100;
coverage.languagesWithoutRules = Object.keys(coverage.byLanguage).filter((l) => !LANGS_WITH_RULES.has(l));
const uncoveredFiles = coverage.languagesWithoutRules.reduce((n, l) => n + coverage.byLanguage[l], 0);
out.scannedFiles = coverage.scanned;
out.truncated = coverage.scanned < coverage.codeFiles;

const SIGNALS = {
  hasProblemJson: /problem\+json|ProblemDetails|problemJson/i,
  hasOutboxPattern: /outbox_(events|messages)|outboxEvents|TransactionalOutbox|Outbox(Message|Writer|Relay|Event|Repository)/i,
  hasIdempotencyKey: /Idempotency-Key|idempotency_key|idempotencyKey/i,
  hasJwksOrAsymmetricJwt: /jwks|getSigningKey|\bRS256\b|\bEdDSA\b|\bES256\b/i,
  hasPostgresRls: /ROW LEVEL SECURITY|CREATE POLICY/i,
  hasMongoJsonSchema: /\$jsonSchema|validationLevel/i,
  hasHealthEndpoints: /health\/(ready|live)|\b(readyz|livez)\b/i,
};

// 4. Áp luật (định nghĩa ở lib/rules.mjs)
const smells = new Map();
const addSmell = ({ code, level, axis, rule, message, sure }, where, file) => {
  if (only && !only.includes(code)) return;
  if (!smells.has(code)) smells.set(code, { code, severity: `P${4 - level}`, axis, rule, confirmed: sure, message, count: 0, files: new Set(), samples: [] });
  const entry = smells.get(code);
  entry.count++;
  if (file) entry.files.add(file);
  if (where && entry.samples.length < maxSamples) entry.samples.push(where);
};

let changed = null;
if (changedRef) {
  const git = (...a) => execFileSync("git", ["-C", root, ...a], { maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "pipe"] }).toString("utf8").split("\0").filter(Boolean);
  try {
    changed = new Set([
      ...git("diff", "--name-only", "--relative", "-z", "--merge-base", changedRef, "--"),
      ...git("ls-files", "-z", "-o", "--exclude-standard"),
    ]);
  } catch (err) {
    fail(`Không so được với ${changedRef}: ${String(err.stderr || err.message).trim().split("\n")[0]}`);
  }
  out.changedFiles = files.filter((f) => changed.has(f.rel)).length;
}

const ruleErrors = [];
const ctx = buildContext(files, out.dbEngines);
for (const f of files) {
  for (const [name, re] of Object.entries(SIGNALS)) {
    if (out.signals[name]) continue;
    const m = re.exec(f.code);
    if (m) { out.signals[name] = true; out.signalEvidence[name] = `${f.rel}:${lineIndex(f.code)(m.index)}`; }
  }
  if (changed && !changed.has(f.rel)) continue;
  let lineOf;
  for (const rule of RULES) {
    if (!rule.langs.includes(f.ext)) continue;
    try {
      for (const at of rule.find(f, ctx)) addSmell(rule, `${f.rel}:${(lineOf ??= lineIndex(f.code))(at)}`, f.rel);
    } catch (err) {
      ruleErrors.push(`${rule.code} @ ${f.rel}: ${err.message}`);
    }
  }
}
if (ruleErrors.length) coverage.ruleErrors = ruleErrors.slice(0, 5);

// 5. Cảnh báo cấp dự án (thiếu hẳn một thứ). Bỏ qua khi chỉ xét file vừa sửa.
const project = (code, level, axis, rule, sure, message, where) => { if (!changed) addSmell({ code, level, axis, rule, message, sure }, where, null); };
if (out.apps.length && !out.apiAndContracts.openApiSpecs.length) project("MISSING_OPENAPI_SPEC", 2, "A5", "BD-API-01", false, (() => {
  const generator = out.apiAndContracts.otherTestingConfigs.find((c) => /scramble|swagger|scribe|springdoc/.test(c));
  return generator ? `Có bộ sinh OpenAPI từ code (${generator}) nhưng chưa xuất file đặc tả vào Git để so breaking change.` : "Chưa thấy file đặc tả OpenAPI / Swagger trong repo.";
})());
if (out.apps.length && !out.signals.hasHealthEndpoints) project("MISSING_HEALTH_PROBES", 3, "A12", "S8", false, "Chưa thấy /health/live và /health/ready tách riêng.");
if (out.apps.length && !out.signals.hasProblemJson) project("MISSING_PROBLEM_JSON", 3, "A6", "S5 / RFC 9457", false, "Chưa thấy xử lý lỗi theo RFC 9457 (application/problem+json).");
if (out.dbEngines.includes("postgresql") && !out.databaseArtifacts.migrationDirs.length && !out.databaseArtifacts.prismaSchemas.length) project("MISSING_SQL_MIGRATIONS", 3, "A4", "S7 / BD-PG-07", false, "Có PostgreSQL nhưng chưa thấy thư mục migrations hoặc Prisma schema.");
if (out.dbEngines.includes("mongodb") && !out.signals.hasMongoJsonSchema) project("MISSING_MONGO_JSON_SCHEMA", 3, "A2", "S4 / BD-MG-03", false, "Có MongoDB nhưng chưa thấy $jsonSchema ở tầng DB.");
if (out.topology === "multi-app-monorepo") {
  const byValue = new Map();
  for (const e of envDbAssignments) if (e.val) byValue.set(e.val, [...(byValue.get(e.val) ?? []), e]);
  for (const refs of byValue.values()) {
    if (new Set(refs.map((e) => e.app)).size > 1) project("MULTI_APP_SHARED_DB_URL", 4, "A1", "S1 / Wipe-Test", false, "Nhiều app khai cùng một kết nối / tên DB: xoá dữ liệu app này có thể kéo theo app kia.", refs.map((e) => `${e.file}:${e.key}`).join(", "));
  }
  if (!out.signals.hasOutboxPattern) project("NO_OUTBOX_IN_MULTI_APP", 3, "A9", "S3 / BD-DIST-03", false, "Nhiều app nhưng chưa thấy Transactional Outbox.");
}

out.smells = [...smells.values()]
  .map((s) => ({ ...s, files: s.files.size }))
  .sort((a, b) => a.severity.localeCompare(b.severity) || b.confirmed - a.confirmed || b.count - a.count);

const uncovered = coverage.codeFiles > 0 && uncoveredFiles / coverage.codeFiles > 0.1;
coverage.complete = !out.truncated && !uncovered && !ruleErrors.length;
if (!coverage.complete) {
  out.status = "INCOMPLETE";
  out.note = uncovered
    ? `${uncoveredFiles}/${coverage.codeFiles} file viết bằng ngôn ngữ chưa có luật (${coverage.languagesWithoutRules.join(", ")}): phải đọc tay phần này.`
    : ruleErrors.length ? "Có luật chạy lỗi, xem coverage.ruleErrors." : `Mới soi ${coverage.scanned}/${coverage.codeFiles} file: tăng --max-code hoặc chạy theo từng thư mục.`;
} else if (out.smells.length) {
  out.status = "FINDINGS";
  out.note = "confirmed: false là ứng viên, mở code xác nhận trước khi báo cáo.";
} else {
  out.status = "CLEAN";
  out.note = "Không khớp mẫu nào đã biết. Chưa đủ để kết luận đạt chuẩn: vẫn phải kiểm 12 trục.";
}

process.stdout.write(JSON.stringify(out, null, pretty ? 2 : 0) + "\n");
process.exitCode = out.status === "INCOMPLETE" ? 2 : 0;
