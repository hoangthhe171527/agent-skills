/**
 * Luật quét tĩnh. Mỗi luật trả về vị trí ký tự của từng chỗ khớp trong `f.code` (đã bỏ chú thích).
 *   level: 4 = P0 · 3 = P1 · 2 = P2   axis: trục chấm điểm ở references/11-cham-diem.md
 *   Gắn mã S1–S8 thì level phải ≥ 3, vì score-audit tính mọi mã S là vi phạm Sàn.
 *   sure: true  → khớp mẫu là vi phạm; false → ỨNG VIÊN, phải mở code xác nhận trước khi đưa vào báo cáo.
 * Thêm luật thì thêm cả ca "phải bắt" và "không được bắt" ở scripts/tests/scripts.test.mjs.
 */
import { matchClose, expressionFrom } from "./source.mjs";

const JS = new Set(["ts", "tsx", "js", "jsx", "mjs", "cjs"]);
const MONEY = /(price|amount|balance|fee|tuition|salary|wage|cost|revenue|discount|subtotal|total|debt|(?<!un)paid)/i;
const NOT_MONEY = /(count|qty|quantity|percent|pct|rate|ratio|weight|hours?|days?|minutes?|seconds?|pages?|items|records|score|marks?|points?|size|bytes)/i;
const isMoney = (name) => MONEY.test(name) && !NOT_MONEY.test(name);
const HTTP_LAYER = /(^|\/)(Http|Controllers?|Middleware|routes)\/|Controller\.php$|(^|\/)bootstrap\/app\.php$/;
const ASYNC_LAYER = /(^|\/)(Listeners?|Jobs?|Subscribers?|Consumers?)\//;
/** Bảng chỉ chứa dữ liệu tạm: gỡ đi không mất gì. */
const DISPOSABLE_TABLES = /["'](cache|cache_locks|jobs|job_batches|failed_jobs|sessions|password_reset_tokens)["']/;
const GENERIC_ERROR = /(^|\\)(Throwable|Exception|ErrorException|RuntimeException|PDOException)$|(Query|Mongo|Guzzle|Request|Connection)\w*Exception$/;

const all = (re, text) => [...text.matchAll(re)];
export const moduleOf = (rel) => /^(?:modules|app\/modules|src\/modules|packages|apps|services)\/([^/]+)\//i.exec(rel)?.[1] ?? null;
const areaOf = (rel) => moduleOf(rel)?.toLowerCase() ?? rel.split("/")[0];

/** Mọi khối catch PHP: { at, types, variable, bodyAt, body } */
function phpCatches(f) {
  return all(/catch\s*\(([^()]*?)(?:\s+\$(\w+))?\s*\)\s*\{/g, f.code).flatMap((m) => {
    const open = m.index + m[0].length - 1;
    const close = matchClose(f.code, open, true);
    if (close < 0) return [];
    return [{ at: m.index, types: m[1].split("|").map((t) => t.trim()), variable: m[2], bodyAt: open + 1, body: f.code.slice(open + 1, close) }];
  });
}

const isGeneric = (c) => c.types.some((t) => GENERIC_ERROR.test(t));
const swallowsAsync = (f, c) => ASYNC_LAYER.test(f.rel) && isGeneric(c) && !c.body.trim();

/** Câu lệnh chứa vị trí `at` trong `body`. */
function statementAround(body, at) {
  const from = Math.max(body.lastIndexOf(";", at), body.lastIndexOf("{", at), body.lastIndexOf("}", at)) + 1;
  return body.slice(from, at) + expressionFrom(body, at, true);
}

/** Thông tin cần cả repo mới biết: collection thuộc module nào, module nào có chặn trang, cấu hình chung. */
export function buildContext(files, dbEngines) {
  const owners = new Map(); // collection → Map(module → file:vị trí)
  const cappedAreas = new Set();
  let queueAfterCommit = false, httpGlobalTimeout = false, globalPageCap = false;
  for (const f of files) {
    if (f.ext !== "php") continue;
    const mod = moduleOf(f.rel);
    if (mod) for (const m of all(/protected\s+\$(?:collection|table)\s*=\s*['"](\w+)['"]/g, f.code)) {
      if (!owners.has(m[1])) owners.set(m[1], new Map());
      if (!owners.get(m[1]).has(mod)) owners.get(m[1]).set(mod, { f, at: m.index });
    }
    if (/min\([^;]{0,120}(per_?page|limit|page_?size)|(per_?page|limit|page_?size)['"]\s*=>[^;]{0,120}(max:|->max\(|between:)/i.test(f.code)) cappedAreas.add(areaOf(f.rel));
    if (/(^|\/)config\/queue\.php$/.test(f.rel) && /['"]after_commit['"]\s*=>\s*(true|env\([^)]*true)/i.test(f.code)) queueAfterCommit = true;
    if (/(^|\/)Middleware\//.test(f.rel) && /per_?page/i.test(f.code) && /\bmin\(/.test(f.code)) globalPageCap = true;
    if (/Http::globalOptions\([^;]*timeout/.test(f.code)) httpGlobalTimeout = true;
  }
  return { owners, cappedAreas, queueAfterCommit, httpGlobalTimeout, globalPageCap, mongo: dbEngines.includes("mongodb") };
}

export const RULES = [
  // ── Laravel / PHP ──
  {
    code: "RAW_EXCEPTION_MESSAGE_IN_RESPONSE", level: 3, axis: "A6", rule: "S5 / RFC 9457", sure: false, langs: ["php"],
    message: "Lỗi chung (Throwable, Exception, lỗi driver) bị trả nguyên getMessage() ra client: có thể lộ SQL, host, đường dẫn. Trả câu cố định + trace_id, ghi chi tiết vào log.",
    find: (f) => !HTTP_LAYER.test(f.rel) ? [] : phpCatches(f).flatMap((c) => {
      if (!c.variable || !isGeneric(c)) return [];
      if (/instanceof\s+\\?[\w\\]*(Mongo|Driver|Query|PDO)\w*[\s\S]*?\bthrow\b/.test(c.body)) return []; // đã ném lại lỗi driver
      return all(new RegExp(`\\$${c.variable}->getMessage\\(\\)`, "g"), c.body).filter((m) => {
        const s = statementAround(c.body, m.index);
        return /\breturn\b|response\(|json\(|abort\(|->(fail|error)\(/.test(s) && !/app\.debug|Log::|logger\(|report\(|\bthrow\b/.test(s);
      }).map((m) => c.bodyAt + m.index);
    }),
  },
  {
    code: "MASS_ASSIGNMENT_REQUEST_ALL", level: 3, axis: "A7", rule: "S6 / OWASP API3", sure: false, langs: ["php"],
    message: "Ghi thẳng toàn bộ request vào model. Dùng $request->validated() hoặc DTO chỉ gồm trường được phép ghi.",
    find: (f) => all(/(?:::|->)(?:create|update|fill|forceFill|forceCreate|insert|updateOrCreate|firstOrCreate)\(\s*(?:\$request|request\(\))->(?:all|input|post)\(\s*\)/g, f.code).map((m) => m.index),
  },
  {
    code: "UNGUARDED_MODEL", level: 2, axis: "A7", rule: "OWASP API3", sure: false, langs: ["php"],
    message: "Model đặt $guarded = []: mọi trường đều ghi được. An toàn chỉ khi mọi đường ghi đều lọc trường; ưu tiên khai $fillable.",
    find: (f) => all(/\$guarded\s*=\s*\[\s*\]/g, f.code).map((m) => m.index),
  },
  {
    code: "FLOAT_FOR_MONEY", level: 3, axis: "A2", rule: "S4 / BD-DATA-02", sure: false, langs: ["php", "sql", "prisma", ...JS],
    message: "Trường tiền khai kiểu float / double: sai số làm tròn. Dùng integer minor units, NUMERIC hoặc Decimal128.",
    find: (f) => {
      if (f.ext === "php") return [
        ...all(/['"](\w+)['"]\s*=>\s*['"](?:float|double|real)['"]/g, f.code),
        ...all(/->(?:float|double)\(\s*['"](\w+)['"]/g, f.code),
      ].filter((m) => isMoney(m[1])).map((m) => m.index);
      if (!/(\.prisma|\.sql)$|migration|model|entity|schema/i.test(f.rel)) return [];
      return all(/\b(\w+)\b[^\n\w]{1,20}(?:\w+[^\n\w]{1,10}){0,3}?\b(?:Float|FLOAT|DOUBLE|REAL|float8|float4)\b/g, f.code).filter((m) => isMoney(m[1])).map((m) => m.index);
    },
  },
  {
    code: "MONEY_FLOAT_ARITHMETIC", level: 3, axis: "A2", rule: "S4 / BD-DATA-02", sure: false, langs: ["php"],
    message: "Cộng trừ nhân chia tiền bằng (float): sai số cộng dồn. Tính trên integer minor units, hoặc làm tròn ngay sau từng phép tính.",
    find: (f) => all(/\(float\)\s*\(?\s*\$\w+(?:(?:\?->|->)\w+|\[['"]\w+['"]\])*/g, f.code).filter((m) => {
      const name = /(\w+)['"\]]*$/.exec(m[0])?.[1] ?? "";
      const before = f.code.slice(Math.max(0, m.index - 40), m.index), after = f.code.slice(m.index + m[0].length, m.index + m[0].length + 40);
      const calculates = /(?:[*\/+-]=?)\s*\(?\s*$/.test(before) || /^\s*(?:\?\?\s*[\w.'"]+\s*)?\)*\s*[*\/+-](?![>+-])/.test(after);
      return isMoney(name) && calculates && !/(round|number_format|intdiv|floor|ceil)\(\s*$/.test(before);
    }).map((m) => m.index),
  },
  {
    code: "DROP_TABLE_IN_DOWN", level: 3, axis: "A4", rule: "S7", sure: true, langs: ["php"],
    message: "down() xoá nguyên bảng / collection: rollback một lần là mất dữ liệu thật. Để down() trống có chú thích, hoặc chỉ gỡ index / cột vừa thêm.",
    find: (f) => !/(^|\/)migrations\//i.test(f.rel) ? [] : all(/function\s+down\s*\([^)]*\)[^{;]*\{/g, f.code).flatMap((m) => {
      const open = m.index + m[0].length - 1;
      const close = matchClose(f.code, open, true);
      return all(/Schema::(?:connection\([^)]*\)->)?(?:drop|dropIfExists)\(|->drop\(\s*\)|dropCollection\(/g, f.code.slice(open, close < 0 ? undefined : close))
        .map((d) => open + d.index).filter((at) => !DISPOSABLE_TABLES.test(expressionFrom(f.code, at, true)));
    }),
  },
  {
    code: "MONGO_PUSH_WITHOUT_SLICE", level: 3, axis: "A2", rule: "S4 / BD-MG-01", sure: false, langs: ["php", ...JS],
    message: "$push vào mảng mà không có $slice: mảng tăng vô hạn, chạm trần 16 MB của BSON. Thêm $slice, hoặc tách sang collection riêng.",
    find: (f) => {
      if (/(^|\/)(migrations|seeders)\//i.test(f.rel)) return []; // chạy một lần, số phần tử cố định
      const php = f.ext === "php";
      const ops = all(php ? /['"]\$push['"]\s*=>\s*/g : /['"]?\$push['"]?\s*:\s*/g, f.code).filter((m) => {
        const value = expressionFrom(f.code, m.index + m[0].length, php, true);
        if (/slice|capped/i.test(value) || /^['"]/.test(value) || /(=>|:)\s*['"]\$\w/.test(value)) return false; // có chặn, hoặc là phép gộp trong aggregate
        const before = f.code.slice(Math.max(0, m.index - 3000), m.index);
        return !/\$(group|bucket|bucketAuto|setWindowFields)\b/.test(before.slice(before.lastIndexOf(";") + 1));
      });
      const builder = php ? all(/->push\(\s*['"][\w.]+['"][^,;()]{0,60},/g, f.code).filter((m) => !/,\s*(unique:\s*)?true\s*$/.test(f.code.slice(m.index, matchClose(f.code, f.code.indexOf("(", m.index), true)))) : [];
      return [...ops, ...builder].map((m) => m.index);
    },
  },
  {
    code: "CROSS_CONTEXT_LOOKUP", level: 3, axis: "A1", rule: "S1 / BD-DOM-01", sure: true, langs: ["php"],
    message: "$lookup sang collection do module khác sở hữu: phá ranh giới, xoá module kia là gãy. Đi qua Contract, hoặc giữ bản chiếu cục bộ.",
    find: (f, ctx) => {
      const mod = moduleOf(f.rel);
      return !mod ? [] : all(/['"]\$lookup['"]\s*=>\s*/g, f.code).filter((m) => {
        const from = /['"]from['"]\s*=>\s*['"](\w+)['"]/.exec(expressionFrom(f.code, m.index + m[0].length, true, true))?.[1];
        const owner = from && ctx.owners.get(from);
        return owner && !owner.has(mod);
      }).map((m) => m.index);
    },
  },
  {
    code: "SHARED_COLLECTION_OWNERS", level: 3, axis: "A1", rule: "S1 / BD-DOM-01", sure: true, langs: ["php"],
    message: "Hai module trở lên cùng khai model trên một collection / bảng: không rõ ai sở hữu dữ liệu. Giữ một chủ, module kia đi qua Contract.",
    find: (f, ctx) => [...ctx.owners.values()].filter((o) => o.size > 1).flatMap((o) => [...o.values()]).filter((x) => x.f === f).map((x) => x.at),
  },
  {
    code: "CROSS_CONTEXT_IMPORT", level: 3, axis: "A1", rule: "S1, S2", sure: true, langs: ["php"],
    message: "Import thẳng Infrastructure / Model của module khác. Đi qua Application/Contracts, API hoặc Event.",
    find: (f) => {
      const mod = moduleOf(f.rel)?.toLowerCase();
      return !mod ? [] : all(/^\s*use\s+(?:App\\)?Modules\\(\w+)\\(?:Infrastructure|Models|Domain\\Models)\\/gm, f.code).filter((m) => m[1].toLowerCase() !== mod).map((m) => m.index + m[0].search(/\S/));
    },
  },
  {
    code: "HTTP_WITHOUT_TIMEOUT", level: 2, axis: "A10", rule: "OWASP API10", sure: false, langs: ["php"],
    message: "Http:: không đặt timeout riêng: Laravel chờ tới 30 giây mặc định, đủ giữ kín worker khi đối tác chậm. Đặt timeout + connectTimeout ngắn.",
    find: (f, ctx) => ctx.httpGlobalTimeout || /(^|\/)Console\//.test(f.rel) ? [] : all(/\bHttp::(?!fake|assert|prevent|allow|global|macro|response|sequence|record)\w+/g, f.code)
      .filter((m) => !/timeout/i.test(expressionFrom(f.code, m.index, true))).map((m) => m.index),
  },
  {
    code: "GUZZLE_WITHOUT_TIMEOUT", level: 3, axis: "A10", rule: "S2", sure: false, langs: ["php"],
    message: "Tạo Guzzle Client không có timeout: Guzzle mặc định chờ vô hạn. Đặt timeout + connect_timeout.",
    find: (f) => !/GuzzleHttp\\Client/.test(f.code) ? [] : all(/new\s+\\?(?:GuzzleHttp\\)?Client\s*\(/g, f.code)
      .filter((m) => !/timeout/i.test(expressionFrom(f.code, m.index, true))).map((m) => m.index),
  },
  {
    code: "SIDE_EFFECT_IN_TRANSACTION", level: 3, axis: "A9", rule: "S3 / BD-DIST-03", sure: false, langs: ["php"],
    message: "Bắn event / job / HTTP bên trong transaction: rollback thì việc kia vẫn chạy. Ghi outbox trong transaction, hoặc gửi trong afterCommit.",
    find: (f, ctx) => all(/(?:DB::|->)transaction\s*\(/g, f.code).flatMap((m) => {
      const open = m.index + m[0].length - 1;
      const close = matchClose(f.code, open, true);
      if (close < 0) return [];
      let body = f.code.slice(open, close);
      for (const a of all(/afterCommit\s*\(/g, body)) {
        const from = a.index + a[0].length - 1, to = matchClose(body, from, true);
        if (to > 0) body = body.slice(0, from) + " ".repeat(to - from) + body.slice(to);
      }
      const re = ctx.queueAfterCommit ? /\bHttp::\w+|::dispatchSync\(|\bMail::\w+/g : /\bHttp::\w+|(?<![\w>:$])event\(|::dispatch(?:Sync|Now)?\(|\bMail::\w+|(?<![\w>:$])broadcast\(|Notification::send/g;
      return all(re, body).map((x) => open + x.index);
    }),
  },
  {
    code: "SWALLOWED_EXCEPTION", level: 3, axis: "A9", rule: "S3", sure: false, langs: ["php"],
    message: "Listener / job nuốt lỗi: hàng đợi tưởng đã xong nên không thử lại, sự kiện mất âm thầm. report() rồi ném lại, hoặc đưa vào failed jobs.",
    find: (f) => phpCatches(f).filter((c) => swallowsAsync(f, c)).map((c) => c.at),
  },
  {
    code: "EMPTY_CATCH", level: 2, axis: "A12", rule: "09", sure: false, langs: ["php"],
    message: "catch rỗng, không có cả chú thích lý do. Ghi log, hoặc nói rõ vì sao bỏ qua được.",
    find: (f) => phpCatches(f).filter((c) => !swallowsAsync(f, c) && !c.body.trim() && !f.text.slice(c.bodyAt, c.bodyAt + c.body.length).trim()).map((c) => c.at),
  },
  {
    code: "UNCAPPED_PAGE_SIZE", level: 3, axis: "A5", rule: "S5 / OWASP API4", sure: false, langs: ["php"],
    message: "Cỡ trang lấy từ request mà cả module không có chỗ nào chặn trần. Ép tối đa 100.",
    find: (f, ctx) => ctx.globalPageCap || !HTTP_LAYER.test(f.rel) || ctx.cappedAreas.has(areaOf(f.rel)) ? [] :
      all(/->(?:query|input|get|integer)\(\s*['"](?:per_?page|limit|page_?size)['"]/gi, f.code).map((m) => m.index),
  },
  {
    code: "POSSIBLE_RAW_SQL_INTERPOLATION", level: 4, axis: "A7", rule: "S6 / OWASP Injection", sure: false, langs: ["php", ...JS],
    message: "Ghép biến thẳng vào SQL thô: nguy cơ SQL Injection. Dùng tham số ràng buộc; tên cột động thì qua allowlist.",
    find: (f) => (f.ext === "php"
      ? all(/(?:DB::(?:select|statement|unprepared|raw|insert|update|delete)|(?:where|orderBy|select|having|groupBy)Raw)\(\s*(?:"[^"]*\$[^"]*"|'[^']*'\s*\.\s*\$)/g, f.code)
      : all(/`\s*(?:SELECT\s[^`]*\sFROM|INSERT\s+INTO|UPDATE\s[^`]*\sSET|DELETE\s+FROM)\b[^`]*\$\{/gi, f.code)).map((m) => m.index),
  },
  {
    code: "NOSQL_OPERATOR_INJECTION", level: 3, axis: "A7", rule: "S6 / OWASP Injection", sure: false, langs: ["php"],
    message: "Đưa thẳng input vào where() trên MongoDB: client gửi mảng {\"$ne\": null} là thành toán tử. Ép (string) hoặc validate kiểu trước.",
    find: (f, ctx) => !ctx.mongo ? [] : all(/->(?:where|orWhere|firstWhere)\(\s*['"][\w.]+['"]\s*,\s*(?:\$request|request\(\))->(?:input|query|get|post)\(/g, f.code)
      .filter(() => !/->validate\(|->validated\(|FormRequest/.test(f.code)).map((m) => m.index),
  },
  // ── JavaScript / TypeScript ──
  {
    code: "RAW_EXCEPTION_MESSAGE_IN_RESPONSE", level: 3, axis: "A6", rule: "S5 / RFC 9457", sure: false, langs: [...JS],
    message: "Trả nguyên err.message / err.stack / String(err) ra client. Trả câu cố định + trace_id, ghi chi tiết vào log.",
    find: (f) => all(/catch\s*\(\s*(\w+)[^)]*\)\s*\{/g, f.code).flatMap((m) => {
      const open = m.index + m[0].length - 1, close = matchClose(f.code, open, false);
      if (close < 0) return [];
      const body = f.code.slice(open, close);
      return all(/(?:\b(?:res|reply|response|ctx|c)\b[\w.()]*\.(?:json|send)|Response\.json|NextResponse\.json)\(/g, body)
        .filter((r) => new RegExp(`\\b${m[1]}\\.(message|stack)\\b|String\\(${m[1]}\\)`).test(body.slice(r.index, (matchClose(body, r.index + r[0].length - 1, false) + 1) || undefined)))
        .map((r) => open + r.index);
    }),
  },
  {
    code: "JWT_VERIFY_NO_ALGORITHMS", level: 3, axis: "A7", rule: "S6 / RFC 7519", sure: false, langs: [...JS],
    message: "jwt.verify() không khoá danh sách thuật toán. Truyền algorithms cố định.",
    find: (f) => all(/jwt\.verify\s*\(/gi, f.code).filter((m) => !/algorithms/.test(expressionFrom(f.code, m.index, false))).map((m) => m.index),
  },
  {
    code: "CORS_WILDCARD_CREDENTIALS", level: 3, axis: "A7", rule: "S6 / OWASP API8", sure: true, langs: [...JS],
    message: "CORS mở '*' đi cùng credentials: true.",
    find: (f) => all(/origin\s*:\s*["']\*["'][\s\S]{0,120}?credentials\s*:\s*true/gi, f.code).map((m) => m.index),
  },
];

export const LANGS_WITH_RULES = new Set(RULES.flatMap((r) => r.langs));
