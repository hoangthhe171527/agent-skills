#!/usr/bin/env node
/**
 * detect-backend-context.mjs — Read-only static scanner for `backend-db-architecture`.
 * Zero external dependencies. Safe on Windows / macOS / Linux.
 *
 * Usage:
 *   node scripts/detect-backend-context.mjs [repo-path] [--pretty]
 *
 * Output (JSON):
 *   - topology (single-service | multi-app-monorepo | unknown)
 *   - apps / services detected (runtime, frameworks, ORMs/ODMs, DB engines)
 *   - database artifacts (prisma, dbml, migrations, docker-compose services, env DB hints)
 *   - api & contract tooling (openapi, asyncapi, spectral, pact, schemathesis, newman, dredd)
 *   - static architectural smells (shared DB risks, float money, missing problem+json, etc.)
 *
 * Exit codes: 0 on success, 1 if target directory does not exist.
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const pretty = args.includes("--pretty");
const targetArg = args.find((a) => !a.startsWith("--"));
const root = path.resolve(targetArg || process.cwd());

if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
  process.stderr.write(`Target directory not found: ${root}\n`);
  process.exit(1);
}

const IGNORE_DIRS = new Set([
  ".git", "node_modules", "dist", "build", ".next", ".nuxt", ".output",
  "vendor", "coverage", ".turbo", ".cache", ".idea", ".vscode", "target",
  "bin", "obj", "__pycache__", ".venv", "venv", ".dart_tool", "Pods",
  ".gradle", "storage", "tmp", "temp", "out", ".angular",
]);

const MAX_FILES = 2500;
const MAX_CODE_SCAN = 450;
const CODE_EXT_RE = /\.(ts|tsx|js|mjs|cjs|php|py|java|kt|go|cs|sql|prisma)$/i;

const rel = (p) => path.relative(root, p).replace(/\\/g, "/") || ".";
const readText = (p, maxBytes = 65536) => {
  try {
    const fd = fs.openSync(p, "r");
    const buf = Buffer.alloc(maxBytes);
    const bytes = fs.readSync(fd, buf, 0, maxBytes, 0);
    fs.closeSync(fd);
    return buf.toString("utf8", 0, bytes);
  } catch {
    return "";
  }
};
const readJson = (p) => {
  try {
    return JSON.parse(readText(p, 131072));
  } catch {
    return null;
  }
};

function findGitRoot(start) {
  let cur = start;
  for (;;) {
    if (fs.existsSync(path.join(cur, ".git"))) return cur.replace(/\\/g, "/");
    const parent = path.dirname(cur);
    if (parent === cur) return null;
    cur = parent;
  }
}

const allFiles = [];
const allDirs = [];
function walk(dir, depth = 0) {
  if (depth > 8 || allFiles.length >= MAX_FILES) return;
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    if (IGNORE_DIRS.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      allDirs.push(full);
      walk(full, depth + 1);
    } else if (e.isFile()) {
      allFiles.push(full);
      if (allFiles.length >= MAX_FILES) return;
    }
  }
}
walk(root);

const out = {
  root: root.replace(/\\/g, "/"),
  gitRoot: findGitRoot(root),
  scannedFiles: allFiles.length,
  truncated: allFiles.length >= MAX_FILES,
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
        // Redact credentials from URI while keeping scheme & db name
        const val = m[2].replace(/\/\/[^/@\s]+@/g, "//***@").trim();
        addUnique(out.databaseArtifacts.envDbVars, `${r}: ${key}`);
        if (/postgres|pg/i.test(key) || /^postgres(ql)?:\/\//i.test(val)) addUnique(out.dbEngines, "postgresql");
        if (/mongo/i.test(key) || /^mongodb(\+srv)?:\/\//i.test(val)) addUnique(out.dbEngines, "mongodb");
        if (/(DATABASE_URL|MONGO_URI|MONGODB_URI|DB_DATABASE|DB_NAME)/i.test(key)) {
          envDbAssignments.push({ file: r, key, redactedVal: val });
        }
      }
    }
  }
  if (/(openapi|swagger).*\.(ya?ml|json)$/i.test(base)) addUnique(out.apiAndContracts.openApiSpecs, r);
  if (/asyncapi.*\.(ya?ml|json)$/i.test(base)) addUnique(out.apiAndContracts.asyncApiSpecs, r);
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

// 3. Static Code & Schema Smell Heuristics (bounded for speed)
const codeFiles = allFiles.filter((f) => CODE_EXT_RE.test(f)).slice(0, MAX_CODE_SCAN);
const smellsByCode = new Map();
const addSmell = (code, severity, rule, message, evidence) => {
  if (!smellsByCode.has(code)) {
    smellsByCode.set(code, { code, severity, rule, message, samples: [] });
  }
  const entry = smellsByCode.get(code);
  if (evidence && entry.samples.length < 5 && !entry.samples.includes(evidence)) {
    entry.samples.push(evidence);
  }
};

for (const file of codeFiles) {
  const r = rel(file);
  const txt = readText(file, 49152);
  if (!txt) continue;

  if (/application\/problem\+json|ProblemDetails|problemJson/i.test(txt)) out.signals.hasProblemJson = true;
  if (/outbox_events|outboxEvents|TransactionalOutbox|OutboxMessage/i.test(txt)) out.signals.hasOutboxPattern = true;
  if (/Idempotency-Key|idempotency_key|idempotencyKey/i.test(txt)) out.signals.hasIdempotencyKey = true;
  if (/jwks|getSigningKey|RS256|EdDSA|ES256/i.test(txt)) out.signals.hasJwksOrAsymmetricJwt = true;
  if (/ROW LEVEL SECURITY|CREATE POLICY/i.test(txt)) out.signals.hasPostgresRls = true;
  if (/\$jsonSchema|validator\s*:/i.test(txt)) out.signals.hasMongoJsonSchema = true;
  if (/\/health\/ready|\/health\/live|healthcheck|liveness|readiness/i.test(txt)) out.signals.hasHealthEndpoints = true;

  // Smell: Float/Double for Money in schema/migrations/models
  if (/(schema\.prisma|migration|model|entity|\.sql$)/i.test(r)) {
    const moneyFloatRe = /\b(price|amount|balance|fee|tuition|salary|cost|total|revenue|discount)[a-zA-Z0-9_]*\b[^\n]{0,40}\b(Float|FLOAT|DOUBLE|REAL|float8|float4)\b/;
    if (moneyFloatRe.test(txt)) {
      addSmell("FLOAT_FOR_MONEY", "P0/P1", "S4 / BD-DATA-02", "Có trường tiền tệ dùng kiểu FLOAT/DOUBLE (sai số làm tròn IEEE 754).", r);
    }
  }

  // Smell: Unbounded MongoDB $push without $slice on log/event/history/activity arrays
  if (/\$push\s*:\s*\{[^}]{0,120}(log|event|history|activity|attempt|comment|message|notification)/i.test(txt) && !/\$slice/.test(txt)) {
    addSmell("POSSIBLE_UNBOUNDED_ARRAY_PUSH", "P1", "S4 / BD-MG-01", "Phát hiện MongoDB $push vào mảng tăng trưởng mà không thấy giới hạn $slice (nguy cơ chạm trần 16MB BSON).", r);
  }

  // Smell: Raw SQL template interpolation
  if (/`\s*(SELECT|INSERT|UPDATE|DELETE)\b[^`]*\$\{/i.test(txt)) {
    addSmell("POSSIBLE_RAW_SQL_INTERPOLATION", "P0", "S6 / OWASP Injection", "Phát hiện nội suy biến trực tiếp vào chuỗi SQL template literal — kiểm tra ngay nguy cơ SQL Injection.", r);
  }

  // Smell: JWT verify without algorithms allowlist
  if (/jwt\.verify\s*\(/i.test(txt) && !/algorithms\s*:/.test(txt)) {
    addSmell("JWT_VERIFY_NO_ALGORITHMS", "P1", "S6 / RFC 7519", "Gọi jwt.verify() không thấy khoá cứng tham số `algorithms` allowlist.", r);
  }

  // Smell: CORS wildcard with credentials
  if (/origin\s*:\s*["']\*["'][\s\S]{0,120}credentials\s*:\s*true|Access-Control-Allow-Origin.*\*[\s\S]{0,120}Access-Control-Allow-Credentials.*true/i.test(txt)) {
    addSmell("CORS_WILDCARD_CREDENTIALS", "P1", "S6 / OWASP API8", "Cấu hình CORS wildcard '*' kết hợp credentials: true.", r);
  }
}

// Cross-app & Project-level Smells
if (out.apps.length > 0 && out.apiAndContracts.openApiSpecs.length === 0) {
  addSmell("MISSING_OPENAPI_SPEC", "P2", "S5 / BD-API-01", "Chưa phát hiện file đặc tả OpenAPI/Swagger trong repo.", null);
}
if (out.apps.length > 0 && !out.signals.hasProblemJson) {
  addSmell("MISSING_PROBLEM_JSON", "P1", "S5 / RFC 9457", "Chưa phát hiện xử lý lỗi chuẩn RFC 9457 (application/problem+json).", null);
}
if (out.dbEngines.includes("postgresql") && out.databaseArtifacts.migrationDirs.length === 0 && out.databaseArtifacts.prismaSchemas.length === 0) {
  addSmell("MISSING_SQL_MIGRATIONS", "P1", "S7 / BD-PG-07", "Dự án có PostgreSQL nhưng chưa thấy thư mục migrations hoặc Prisma schema.", null);
}
if (out.dbEngines.includes("mongodb") && !out.signals.hasMongoJsonSchema) {
  addSmell("MISSING_MONGO_JSON_SCHEMA", "P1", "S4 / BD-MG-03", "Dự án có MongoDB nhưng chưa phát hiện $jsonSchema validation ở tầng DB.", null);
}
if (out.topology === "multi-app-monorepo") {
  // Check if multiple apps share the same DB URI/name in env files
  const byVal = new Map();
  for (const item of envDbAssignments) {
    if (!item.redactedVal) continue;
    if (!byVal.has(item.redactedVal)) byVal.set(item.redactedVal, []);
    byVal.get(item.redactedVal).push(`${item.file}:${item.key}`);
  }
  for (const [val, refs] of byVal.entries()) {
    if (refs.length > 1) {
      addSmell(
        "MULTI_APP_SHARED_DB_URL",
        "P0",
        "S1 / Wipe-Test",
        `Nhiều ứng dụng/env trỏ chung một kết nối DB (${val}) — nguy cơ vi phạm chủ quyền dữ liệu và chết chùm khi xoá dữ liệu 1 app.`,
        refs.join(", ")
      );
    }
  }
  if (!out.signals.hasOutboxPattern) {
    addSmell("NO_OUTBOX_IN_MULTI_APP", "P1", "S3 / BD-DIST-03", "Hệ thống đa ứng dụng nhưng chưa phát hiện mẫu Transactional Outbox.", null);
  }
}

out.smells = Array.from(smellsByCode.values());
process.stdout.write(JSON.stringify(out, null, pretty ? 2 : 0) + "\n");
