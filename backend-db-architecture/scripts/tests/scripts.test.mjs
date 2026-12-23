/**
 * Bộ kiểm cho detect-backend-context.mjs và score-audit.mjs. Không cần package ngoài.
 * Chạy: node --test scripts/tests/scripts.test.mjs
 *
 * Mỗi luật có một ca PHẢI bắt và một ca KHÔNG được bắt (chống báo nhầm).
 */
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { spawnSync, execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DETECT = process.env.DETECT_SCRIPT || path.join(HERE, "..", "detect-backend-context.mjs");
const SCORE = process.env.SCORE_SCRIPT || path.join(HERE, "..", "score-audit.mjs");

const temps = [];
after(() => temps.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

/** Dựng repo tạm từ { "đường/dẫn": "nội dung" }. */
function repo(files, { git = false } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bda-"));
  temps.push(dir);
  for (const [name, body] of Object.entries(files)) {
    const full = path.join(dir, name);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, body);
  }
  if (git) execFileSync("git", ["init", "-q"], { cwd: dir });
  return dir;
}

const LARAVEL = {
  "composer.json": JSON.stringify({ name: "x/api", require: { "laravel/framework": "^12", "mongodb/laravel-mongodb": "^5" } }),
};
const php = (body) => `<?php\n\n${body}\n`;

function detect(files, opts = {}) {
  const dir = repo({ ...LARAVEL, ...files }, opts);
  const r = spawnSync(process.execPath, [DETECT, dir, ...(opts.args || [])], { encoding: "utf8" });
  return { ...JSON.parse(r.stdout), exit: r.status };
}
const smell = (out, code) => out.smells.find((s) => s.code === code);

function score(input, args = []) {
  const r = spawnSync(process.execPath, [SCORE, "--stdin", ...args], { encoding: "utf8", input: JSON.stringify(input) });
  return { exit: r.status, err: r.stderr, out: r.stdout ? JSON.parse(r.stdout) : null };
}

// ───────────────────────────── Độ phủ ─────────────────────────────

const LEAK = php(`class C { function a() {
  try { $x = 1; } catch (\\Throwable $e) {
    return response()->json(['success' => false, 'message' => $e->getMessage()], 422);
  }
} }`);

test("độ phủ: vẫn soi modules/ khi thư mục đứng trước có hàng nghìn file", () => {
  const files = { "modules/Zeta/Interfaces/Http/Controllers/C.php": LEAK };
  for (let i = 0; i < 2600; i++) files[`docs/f${i}.md`] = "x";
  const out = detect(files);
  assert.ok(smell(out, "RAW_EXCEPTION_MESSAGE_IN_RESPONSE"), "không soi tới modules/");
});

test("độ phủ: báo rõ tổng, số đã soi và theo khu vực", () => {
  const out = detect({ "modules/A/X.php": php("class X {}"), "app/Y.php": php("class Y {}") });
  assert.equal(out.coverage.codeFiles, 2);
  assert.equal(out.coverage.scanned, 2);
  assert.equal(out.coverage.complete, true);
  assert.deepEqual(out.coverage.byArea.modules, { total: 1, scanned: 1 });
});

test("độ phủ: soi thiếu thì status INCOMPLETE và exit 2, không bao giờ là CLEAN", () => {
  const files = {};
  for (let i = 0; i < 6; i++) files[`modules/A/F${i}.php`] = php(`class F${i} {}`);
  const out = detect(files, { args: ["--max-code=3"] });
  assert.equal(out.status, "INCOMPLETE");
  assert.equal(out.coverage.complete, false);
  assert.equal(out.exit, 2);
});

test("độ phủ: repo git bỏ file bị gitignore, vẫn đọc file chưa commit", () => {
  const out = detect({ ".gitignore": "rac/\n", "rac/C.php": LEAK, "modules/A/Http/New.php": php("class New1 {}") }, { git: true });
  assert.equal(smell(out, "RAW_EXCEPTION_MESSAGE_IN_RESPONSE"), undefined);
  assert.equal(out.coverage.codeFiles, 1);
});

test("độ phủ: ngôn ngữ chưa có luật phải được nêu tên", () => {
  const out = detect({ "svc/main.go": "package main\n" });
  assert.ok(out.coverage.languagesWithoutRules.includes("go"));
});

test("mẫu có số dòng, số lần và trục chấm điểm", () => {
  const s = smell(detect({ "modules/A/Http/C.php": LEAK }), "RAW_EXCEPTION_MESSAGE_IN_RESPONSE");
  assert.match(s.samples[0], /^modules\/A\/Http\/C\.php:\d+$/);
  assert.equal(s.count, 1);
  assert.equal(s.axis, "A6");
});

test("file trong tests/ không sinh cảnh báo cũng không bật tín hiệu", () => {
  const out = detect({ "tests/Feature/T.php": LEAK.replace("$x = 1;", "$x = 'outbox_events';") });
  assert.equal(smell(out, "RAW_EXCEPTION_MESSAGE_IN_RESPONSE"), undefined);
  assert.equal(out.signals.hasOutboxPattern, false);
});

test("tín hiệu không bật vì một dòng chú thích", () => {
  const out = detect({ "app/A.php": php("// TODO: làm outbox_events sau\nclass A {}") });
  assert.equal(out.signals.hasOutboxPattern, false);
});

test("workflow CI không bị nhận nhầm là đặc tả OpenAPI", () => {
  const out = detect({ ".github/workflows/openapi-release.yml": "name: x\non: push\n", "docs/openapi.yaml": "openapi: 3.1.0\ninfo: {}\n" });
  assert.deepEqual(out.apiAndContracts.openApiSpecs, ["docs/openapi.yaml"]);
});

// ───────────────────────────── Luật Laravel + Mongo ─────────────────────────────

/** [tên, code cảnh báo, file PHẢI bắt, file KHÔNG được bắt] */
const RULES = [
  ["lộ getMessage của lỗi chung qua helper", "RAW_EXCEPTION_MESSAGE_IN_RESPONSE",
    { "modules/A/Http/C.php": php(`class C { function a() { try { x(); } catch (\\Exception $e) { return $this->fail($e->getMessage()); } } }`) },
    { "modules/A/Http/C.php": php(`class C {
      function a() { try { x(); } catch (\\DomainException $e) { return response()->json(['message' => $e->getMessage()], 409); } }
      function b() { try { x(); } catch (\\Throwable $e) { return response()->json(['message' => config('app.debug') ? $e->getMessage() : 'Lỗi'], 500); } }
      function c() { try { x(); } catch (\\Throwable $e) { Log::error($e->getMessage()); return response()->json(['message' => 'Lỗi'], 500); } }
    }`) }],
  ["RuntimeException: lỗi driver MongoDB kế thừa lớp này", "RAW_EXCEPTION_MESSAGE_IN_RESPONSE",
    { "modules/A/Http/C.php": php(`class C { function a() { try { x(); } catch (\\RuntimeException $e) { return response()->json(['message' => $e->getMessage()], 422); } } }`) },
    { "modules/A/Http/C.php": php(`class C { function a() { try { x(); } catch (\\RuntimeException $e) {
      if ($e instanceof MongoDriverException) { throw $e; }
      return response()->json(['message' => $e->getMessage()], 422); } } }`) }],
  ["gán cả request vào model", "MASS_ASSIGNMENT_REQUEST_ALL",
    { "modules/A/Http/C.php": php(`class C { function a($request) { Order::create($request->all()); } }`) },
    { "modules/A/Http/C.php": php(`class C { function a($request) { Order::create($request->validated()); $x = $request->all(); } }`) }],
  ["model mở toàn bộ trường", "UNGUARDED_MODEL",
    { "modules/A/M.php": php(`class M extends Model { protected $guarded = []; }`) },
    { "modules/A/M.php": php(`class M extends Model { protected $guarded = ['id']; }`) }],
  ["tiền ép kiểu float trong casts / migration", "FLOAT_FOR_MONEY",
    { "modules/A/M.php": php(`class M extends Model { protected $casts = ['total_amount' => 'float']; }`) },
    { "modules/A/M.php": php(`class M extends Model { protected $casts = ['total_amount' => 'integer', 'latitude' => 'float']; }`) }],
  ["tính tiền bằng float", "MONEY_FLOAT_ARITHMETIC",
    { "modules/A/S.php": php(`class S { function a($o) { return (float) $o->total_amount * 1.1; } }`) },
    { "modules/A/S.php": php(`class S { function a($o) { return (int) round((float) $o->total_amount); } function b($o) { return (float) $o->latitude; } }`) }],
  ["down() xoá cả bảng", "DROP_TABLE_IN_DOWN",
    { "database/migrations/2026_01_01_a.php": php(`return new class { public function up(): void { Schema::create('a', fn () => 1); } public function down(): void { Schema::dropIfExists('a'); } };`) },
    { "database/migrations/2026_01_01_a.php": php(`return new class { public function up(): void { Schema::dropIfExists('tmp'); } public function down(): void { /* không Schema::drop dữ liệu */ } };`) }],
  ["$push vào mảng không chặn", "MONGO_PUSH_WITHOUT_SLICE",
    { "modules/A/R.php": php(`class R { function a($c) { $c->updateOne($f, ['$push' => ['logs' => $x]]); } }`) },
    { "modules/A/R.php": php(`class R {
      function a($c) { $c->updateOne($f, ['$push' => ['logs' => ['$each' => [$x], '$slice' => -50]]]); }
      function b($c) { return $c->aggregate([['$group' => ['_id' => '$t', 'ids' => ['$push' => '$_id']]]]); }
    }`) }],
  ["$lookup sang collection của module khác", "CROSS_CONTEXT_LOOKUP",
    { "modules/Crm/M.php": php(`class Customer extends Model { protected $collection = 'customers'; }`),
      "modules/Orders/R.php": php(`class R { function a($c) { return $c->aggregate([['$lookup' => ['from' => 'customers', 'as' => 'c']]]); } }`) },
    { "modules/Crm/M.php": php(`class Customer extends Model { protected $collection = 'customers'; }`),
      "modules/Crm/R.php": php(`class R { function a($c) { return $c->aggregate([['$lookup' => ['from' => 'customers', 'as' => 'c']]]); } }`) }],
  ["import Infrastructure của module khác", "CROSS_CONTEXT_IMPORT",
    { "modules/Orders/S.php": php(`use Modules\\Crm\\Infrastructure\\Persistence\\Mongo\\Models\\Customer;\nclass S {}`) },
    { "modules/Orders/S.php": php(`use Modules\\Crm\\Application\\Contracts\\CustomerPort;\nuse Modules\\Orders\\Infrastructure\\X;\nclass S {}`) }],
  ["gọi HTTP không đặt timeout", "HTTP_WITHOUT_TIMEOUT",
    { "modules/A/G.php": php(`class G { function a() { return Http::withToken($t)->get($u, ['x' => 1]); } }`) },
    { "modules/A/G.php": php(`class G { function a() { return Http::withToken($t)\n ->timeout(5)\n ->get($u); } }`) }],
  ["gọi HTTP trong transaction", "SIDE_EFFECT_IN_TRANSACTION",
    { "modules/A/S.php": php(`class S { function a() { DB::transaction(function () { $o->save(); event(new OrderPaid($o)); }); } }`) },
    { "modules/A/S.php": php(`class S { function a() { DB::transaction(function () { $o->save(); DB::afterCommit(fn () => event(new OrderPaid($o))); }); event(new Done()); } }`) }],
  ["nuốt lỗi trong listener", "SWALLOWED_EXCEPTION",
    { "modules/A/Listeners/L.php": php(`class L { function handle() { try { x(); } catch (\\Throwable) { // kệ\n } } }`) },
    { "modules/A/Listeners/L.php": php(`class L { function handle() { try { x(); } catch (\\Throwable $e) { report($e); } } }`),
      "modules/A/Support/P.php": php(`class P { function a() { try { x(); } catch (NotFound) { // chưa có thì coi như rỗng\n } } }`) }],
  ["per_page không có trần ở cả module", "UNCAPPED_PAGE_SIZE",
    { "modules/A/Http/C.php": php(`class C { function a($request) { return $this->r->paginate((int) $request->query('per_page', 50)); } }`) },
    { "modules/A/Http/C.php": php(`class C { function a($request) { return $this->r->paginate((int) $request->query('per_page', 50)); } }`),
      "modules/A/R.php": php(`class R { function paginate($perPage) { return $q->paginate(max(1, min($perPage, 100))); } }`) }],
  ["ghép biến vào SQL thô", "POSSIBLE_RAW_SQL_INTERPOLATION",
    { "modules/A/R.php": php(`class R { function a($s) { return DB::select("select * from t where s = '$s'"); } }`) },
    { "modules/A/R.php": php(`class R { function a($s) { return DB::select('select * from t where s = ?', [$s]); } }`) }],
  ["JS: trả err.message", "RAW_EXCEPTION_MESSAGE_IN_RESPONSE",
    { "src/a.controller.ts": `export async function a(req, res) { try { await x(); } catch (err) { res.status(500).json({ message: err.message }); } }\n` },
    { "src/a.controller.ts": `export async function a(req, res) { try { await x(); } catch (err) { logger.error(err.message); res.status(500).json({ title: "Lỗi" }); } }\n` }],
];

for (const [name, code, bad, good] of RULES) {
  test(`bắt: ${name}`, () => assert.ok(smell(detect(bad), code), `phải có ${code}`));
  test(`không báo nhầm: ${name}`, () => assert.equal(smell(detect(good), code), undefined, `không được có ${code}`));
}

test("after_commit bật ở config/queue.php thì không báo dispatch job trong transaction", () => {
  const job = php(`class S { function a() { DB::transaction(function () { $o->save(); SendMail::dispatch($o); }); } }`);
  assert.ok(smell(detect({ "modules/A/S.php": job }), "SIDE_EFFECT_IN_TRANSACTION"));
  assert.equal(smell(detect({ "modules/A/S.php": job, "config/queue.php": php("return ['after_commit' => true];") }), "SIDE_EFFECT_IN_TRANSACTION"), undefined);
});

test(".env và .env.example của cùng một app không bị coi là hai app chung DB", () => {
  const pkg = (n) => JSON.stringify({ name: n, dependencies: { express: "1", mongodb: "6" } });
  const base = { "apps/a/package.json": pkg("a"), "apps/b/package.json": pkg("b") };
  const same = detect({ ...base, "apps/a/.env": "MONGO_URI=mongodb://u:p@h/a\n", "apps/a/.env.example": "MONGO_URI=mongodb://u:p@h/a\n" });
  assert.equal(smell(same, "MULTI_APP_SHARED_DB_URL"), undefined);
  const shared = detect({ ...base, "apps/a/.env": "MONGO_URI=mongodb://u:bimat@h/a\n", "apps/b/.env": "MONGO_URI=mongodb://u:bimat@h/a\n" });
  assert.ok(smell(shared, "MULTI_APP_SHARED_DB_URL"));
  assert.doesNotMatch(JSON.stringify(shared), /bimat/, "không được lộ mật khẩu");
});

// ── Báo nhầm từng gặp trên repo thật ──
/** [tên, code, file KHÔNG được bắt] */
const FALSE_ALARMS = [
  ["helper tự viết có chặn mảng", "MONGO_PUSH_WITHOUT_SLICE", { "modules/A/R.php": php(`class R { function a($c) { $c->updateOne($f, ['$push' => ['log' => CappedArrayPush::one($x, 50)]]); } }`) }],
  ["push(…, true) là $addToSet", "MONGO_PUSH_WITHOUT_SLICE", { "modules/A/R.php": php(`class R { function a($q) { $q->push('reactions.'.$r, $userId, true); return $q->push('ids', array_values($u), true) > 0; } }`) }],
  ["migration thêm quyền một lần", "MONGO_PUSH_WITHOUT_SLICE", { "database/migrations/2026_01_01_a.php": php(`return new class { function up() { $c->updateOne($f, ['$push' => ['grants' => ['$each' => $m]]]); } };`) }],
  ["down() gỡ bảng tạm của framework", "DROP_TABLE_IN_DOWN", { "database/migrations/0001_01_01_000001_create_cache_table.php": php(`return new class { public function down(): void { Schema::dropIfExists('cache'); Schema::dropIfExists('failed_jobs'); } };`) }],
  ["listener bỏ qua một lỗi nghiệp vụ cụ thể", "SWALLOWED_EXCEPTION", { "modules/A/Listeners/L.php": php(`class L { function handle() { try { x(); } catch (ExamRuleViolation) { // đã ghi log ở use case\n } } }`) }],
  ["điểm thi không phải tiền", "FLOAT_FOR_MONEY", { "modules/A/M.php": php(`class M extends Model { protected $casts = ['total_marks' => 'float']; }`) }],
  ["ép kiểu để gán, không tính", "MONEY_FLOAT_ARITHMETIC", { "modules/A/S.php": php(`class S { function a($v) { return ['vat_amount' => (float) $v['vat_amount'], 'b' => $v['price'] > 0]; } }`) }],
  ["lệnh chẩn đoán chạy tay, không giữ worker", "HTTP_WITHOUT_TIMEOUT", { "app/Console/Commands/ZaloDoctor.php": php(`class ZaloDoctor { function handle() { return Http::get($u); } }`) }],
  ["phút nghỉ không lương không phải tiền", "MONEY_FLOAT_ARITHMETIC", { "modules/A/S.php": php(`class S { function a($d) { $t += (float) $d['unpaid'] + (float) $d['missing']; } }`) }],
  ["per_page bị middleware chặn trên toàn API", "UNCAPPED_PAGE_SIZE", {
    "app/Http/Middleware/ClampPagination.php": php(`class ClampPagination { function handle($request) { $raw = $request->input('per_page'); $c = max(1, min((int) $raw, self::MAX)); } }`),
    "modules/A/Http/C.php": php(`class C { function a($request) { return $this->r->paginate((int) $request->query('per_page', 15)); } }`) }],
];
for (const [name, code, files] of FALSE_ALARMS) {
  test(`không báo nhầm (thực tế): ${name}`, () => assert.equal(smell(detect(files), code), undefined, `không được có ${code}`));
}

test("tín hiệu: AES256 không phải JWT bất đối xứng, readiness nghiệp vụ không phải health probe", () => {
  const s = detect({ "config/filesystems.php": php("return ['ServerSideEncryption' => 'AES256'];"), "modules/A/S.php": php("class S { function readiness() {} }") });
  assert.equal(s.signals.hasJwksOrAsymmetricJwt, false);
  assert.equal(s.signals.hasHealthEndpoints, false);
  assert.ok(smell(s, "MISSING_HEALTH_PROBES"));
  const ok = detect({ "routes/api.php": php("Route::get('/health/live', $a); Route::get('/health/ready', $b);") });
  assert.equal(smell(ok, "MISSING_HEALTH_PROBES"), undefined);
});

test("có bộ sinh OpenAPI từ code thì nói rõ là chưa xuất file, không nói là chưa có gì", () => {
  const out = detect({ "composer.json": JSON.stringify({ name: "x/api", require: { "laravel/framework": "^12", "dedoc/scramble": "^0.13" } }) });
  assert.match(smell(out, "MISSING_OPENAPI_SPEC").message, /scramble/i);
});

test("luật gắn mã S1–S8 thì phải từ P1 trở lên, và mọi luật có trục hợp lệ", async () => {
  const { RULES } = await import("../lib/rules.mjs");
  for (const rule of RULES) {
    assert.match(rule.axis, /^A([1-9]|1[0-2])$/, rule.code);
    if (/\bS[1-8]\b/.test(rule.rule)) assert.ok(rule.level >= 3, `${rule.code} gắn ${rule.rule} nhưng mức ${rule.level}`);
  }
  const project = detect({}).smells.filter((s) => /\bS[1-8]\b/.test(s.rule));
  for (const s of project) assert.ok(["P0", "P1"].includes(s.severity), s.code);
});

test("--changed chỉ báo file vừa sửa, kể cả file chưa commit; ref sai thì báo lỗi", () => {
  const dir = repo({ ...LARAVEL, "modules/Old/Http/C.php": LEAK }, { git: true });
  const git = (...a) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@t.test", "-c", "core.autocrlf=false", ...a], { cwd: dir, stdio: "pipe" });
  git("add", "-A"); git("commit", "-qm", "a");
  fs.mkdirSync(path.join(dir, "modules/New/Http"), { recursive: true });
  const run = (ref) => spawnSync(process.execPath, [DETECT, dir, `--changed=${ref}`], { encoding: "utf8" });
  assert.equal(JSON.parse(run("HEAD").stdout).status, "CLEAN");
  fs.writeFileSync(path.join(dir, "modules/New/Http/C.php"), LEAK);
  const s = smell(JSON.parse(run("HEAD").stdout), "RAW_EXCEPTION_MESSAGE_IN_RESPONSE");
  assert.equal(s.count, 1);
  assert.match(s.samples[0], /^modules\/New\//);
  assert.equal(run("khong-co-nhanh-nay").status, 1);
});

// ───────────────────────────── Chấm điểm ─────────────────────────────

const AXES = Array.from({ length: 12 }, (_, i) => `A${i + 1}`);
const allChecked = (skip = []) => Object.fromEntries(AXES.filter((a) => !skip.includes(a)).map((a) => [a, ["routes/api.php:12"]]));

test("chấm: đầu vào rỗng không bao giờ ĐẠT", () => {
  const r = score({ findings: [] });
  assert.equal(r.out.gate, "CHƯA ĐỦ");
  assert.equal(r.out.readyForProduction, false);
  assert.equal(r.out.Q, null);
  assert.equal(r.exit, 2);
});

test("chấm: đủ 12 trục có bằng chứng, không lỗi → ĐẠT", () => {
  const r = score({ checked: allChecked(), findings: [] });
  assert.equal(r.out.gate, "ĐẠT");
  assert.equal(r.out.Q, 100);
  assert.equal(r.out.readyForProduction, true);
  assert.equal(r.exit, 0);
});

test("chấm: thiếu một trục → CHƯA ĐỦ và nêu tên trục, Q bỏ trục đó", () => {
  const r = score({ checked: allChecked(["A7"]), findings: [] });
  assert.equal(r.out.gate, "CHƯA ĐỦ");
  assert.deepEqual(r.out.notChecked, ["A7"]);
  assert.match(r.out.summaryLine, /11\/12.*A7/);
});

test("chấm: bằng chứng sáo rỗng bị từ chối", () => {
  const r = score({ checked: { ...allChecked(), A3: ["đã xem code, ổn"] }, findings: [] });
  assert.equal(r.exit, 1);
  assert.match(r.err, /A3/);
});

test("chấm: phát hiện thiếu evidence bị từ chối", () => {
  const r = score({ checked: allChecked(), findings: [{ axis: "A7", severity: 3, title: "x", rule: "S6" }] });
  assert.equal(r.exit, 1);
  assert.match(r.err, /evidence/);
});

test("chấm: N/A phải có lý do", () => {
  assert.equal(score({ checked: allChecked(["A9"]), notApplicable: ["A9"], findings: [] }).exit, 1);
  const r = score({ checked: allChecked(["A9"]), notApplicable: { A9: "Một app CRUD, không phát sự kiện" }, findings: [] });
  assert.equal(r.out.gate, "ĐẠT");
  assert.match(r.out.summaryLine, /11\/12/);
});

test("chấm: rule S1–S8 tự tính là Sàn dù quên cờ floor", () => {
  const r = score({ checked: allChecked(), findings: [{ axis: "A7", severity: 3, title: "x", rule: "S6 / API1", evidence: "app/A.php:3" }] });
  assert.equal(r.out.counts.floorViolations, 1);
  assert.equal(r.out.gate, "SỬA");
});

test("chấm: mức 4 → CHẶN kể cả khi còn trục chưa kiểm", () => {
  const r = score({ findings: [{ axis: "A1", severity: 4, title: "x", rule: "S1", evidence: "app/A.php:3" }] });
  assert.equal(r.out.gate, "CHẶN");
  assert.equal(r.exit, 2);
});

test("chấm: --repo bắt bằng chứng trỏ tới file hoặc dòng không có thật", () => {
  const dir = repo({ "routes/api.php": "a\nb\n" });
  const ok = Object.fromEntries(AXES.map((a) => [a, ["routes/api.php:2"]]));
  assert.equal(score({ checked: ok, findings: [] }, ["--repo", dir]).exit, 0);
  const badLine = score({ checked: { ...ok, A5: ["routes/api.php:99"] }, findings: [] }, ["--repo", dir]);
  assert.equal(badLine.exit, 1);
  assert.match(badLine.err, /routes\/api\.php:99/);
  assert.equal(score({ checked: { ...ok, A5: ["routes/bia.php:1"] }, findings: [] }, ["--repo", dir]).exit, 1);
});

test("chấm: công thức Q giữ nguyên như chương 11", () => {
  // A5 mức 2 systemic: d = 4 − 2 − 0.5 = 1.5 → Q = 100 × 57.5 / 60
  const r = score({ checked: allChecked(), findings: [{ axis: "A5", severity: 2, scope: "systemic", title: "x", rule: "BD-API-02", evidence: "routes/api.php:1" }] });
  assert.equal(r.out.gate, "ĐẠT");
  assert.equal(r.out.Q, 96);
});
