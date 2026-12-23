/** Liệt kê file, đọc nguồn và tách chuỗi / chú thích. Dùng chung cho script quét. */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const IGNORE_DIRS = new Set([
  ".git", "node_modules", "dist", "build", ".next", ".nuxt", ".output", "vendor", "coverage", ".turbo", ".cache",
  ".idea", ".vscode", "target", "bin", "obj", "__pycache__", ".venv", "venv", ".dart_tool", "Pods", ".gradle",
  "storage", "tmp", "temp", "out", ".angular", "graphify-out", ".worktrees", ".trash",
]);
const GENERATED = /(^|\/)(bootstrap\/cache|public\/(build|vendor))\/|\.min\.js$|\.d\.ts$|(^|\/)_ide_helper[^/]*\.php$|\.blade\.php$/;
const TESTS = /(^|\/)(tests?|__tests__|spec|e2e|fixtures)\/|\.(test|spec)\.[cm]?[jt]sx?$|Test\.php$|_test\.(go|py)$/i;

export const isTest = (rel) => TESTS.test(rel);
export const isGenerated = (rel) => GENERATED.test(rel);

function walk(root, start, acc) {
  let entries;
  try { entries = fs.readdirSync(path.join(root, start), { withFileTypes: true }); } catch { return acc; }
  for (const e of entries) {
    if (IGNORE_DIRS.has(e.name)) continue;
    const rel = start ? `${start}/${e.name}` : e.name;
    if (e.isDirectory()) walk(root, rel, acc);
    else if (e.isFile()) acc.push(rel);
  }
  return acc;
}

/** Repo git: hỏi git (đúng .gitignore, gồm file chưa commit). Không phải git: tự duyệt. */
export function listFiles(root) {
  const ok = (rel) => !rel.split("/").slice(0, -1).some((d) => IGNORE_DIRS.has(d));
  try {
    const raw = execFileSync("git", ["-C", root, "ls-files", "-z", "-co", "--exclude-standard"], {
      maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"],
    }).toString("utf8");
    const files = [];
    for (const rel of new Set(raw.split("\0"))) {
      if (!rel) continue;
      if (rel.endsWith("/")) walk(root, rel.slice(0, -1), files); // repo git lồng bên trong
      else files.push(rel);
    }
    return { source: "git", files: files.filter(ok) };
  } catch {
    return { source: "walk", files: walk(root, "", []) };
  }
}

export function readText(file, max = 4 * 1024 * 1024) {
  try {
    if (fs.statSync(file).size > max) return { tooLarge: true, text: "" };
    return { text: fs.readFileSync(file, "utf8") };
  } catch {
    return { missing: true, text: "" };
  }
}

/** Vị trí ngay sau chuỗi bắt đầu tại i (text[i] là dấu mở chuỗi). */
function skipString(text, i, php) {
  const q = text[i];
  for (let j = i + 1; j < text.length; j++) {
    if (text[j] === "\\") { j++; continue; }
    if (text[j] === q) return j + 1;
    if (!php && q !== "`" && text[j] === "\n") return j; // JS: nháy trong regex, dừng ở cuối dòng
  }
  return text.length;
}

function skipHeredoc(text, i) {
  const m = /^<<<[ \t]*(['"]?)(\w+)\1\r?\n/.exec(text.slice(i, i + 120));
  if (!m) return i + 3;
  const end = new RegExp(`\\n[ \\t]*${m[2]}\\b`).exec(text.slice(i + m[0].length - 1));
  return end ? i + m[0].length - 1 + end.index + end[0].length : text.length;
}

/** Thay chú thích bằng khoảng trắng, giữ nguyên độ dài và số dòng. */
export function maskComments(text, php) {
  const out = [];
  let last = 0;
  const blank = (from, to) => {
    out.push(text.slice(last, from), text.slice(from, to).replace(/[^\n]/g, " "));
    last = to;
  };
  for (let i = 0; i < text.length;) {
    const c = text[i];
    if (c === "'" || c === '"' || c === "`") { i = skipString(text, i, php); continue; }
    if (php && c === "<" && text.startsWith("<<<", i)) { i = skipHeredoc(text, i); continue; }
    if (c === "/" && text[i + 1] === "*") {
      const e = text.indexOf("*/", i + 2);
      const to = e < 0 ? text.length : e + 2;
      blank(i, to); i = to; continue;
    }
    if ((c === "/" && text[i + 1] === "/") || (php && c === "#" && text[i + 1] !== "[")) {
      const e = text.indexOf("\n", i);
      const to = e < 0 ? text.length : e;
      blank(i, to); i = to; continue;
    }
    i++;
  }
  out.push(text.slice(last));
  return out.join("");
}

const PAIR = { "(": ")", "[": "]", "{": "}" };

/** Vị trí của dấu đóng ứng với dấu mở tại i; bỏ qua chuỗi. -1 nếu không cân. */
export function matchClose(text, i, php) {
  const stack = [];
  for (let j = i; j < text.length;) {
    const c = text[j];
    if (c === "'" || c === '"' || c === "`") { j = skipString(text, j, php); continue; }
    if (PAIR[c]) stack.push(PAIR[c]);
    else if (c === ")" || c === "]" || c === "}") {
      if (stack.pop() !== c) return -1;
      if (!stack.length) return j;
    }
    j++;
  }
  return -1;
}

/** Phần còn lại của biểu thức từ i: dừng ở `;`, hoặc `,` khi stopAtComma, hoặc khi thoát khỏi ngoặc bao. */
export function expressionFrom(text, i, php, stopAtComma = false) {
  let depth = 0;
  for (let j = i; j < text.length;) {
    const c = text[j];
    if (c === "'" || c === '"' || c === "`") { j = skipString(text, j, php); continue; }
    if (PAIR[c]) depth++;
    else if (c === ")" || c === "]" || c === "}") { if (--depth < 0) return text.slice(i, j); }
    else if (depth === 0 && (c === ";" || (stopAtComma && c === ","))) return text.slice(i, j);
    j++;
  }
  return text.slice(i);
}

export function lineIndex(text) {
  const starts = [0];
  for (let i = text.indexOf("\n"); i >= 0; i = text.indexOf("\n", i + 1)) starts.push(i + 1);
  return (pos) => {
    let lo = 0, hi = starts.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (starts[mid] <= pos) lo = mid; else hi = mid - 1; }
    return lo + 1;
  };
}
