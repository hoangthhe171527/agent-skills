#!/usr/bin/env node
/**
 * detect-context.mjs — đọc hiện trạng dự án cho uiux-web (qđ 32a). Không phụ thuộc, chỉ đọc.
 * Dùng: "C:\Program Files\nodejs\node.exe" scripts/detect-context.mjs [thu-muc] [--pretty]
 * In JSON: loại (web / mobile / hỗn hợp), stack từng dự án con, Tailwind v3/v4, shadcn
 * (components.json), DESIGN.md + logo (cả thư mục cha tới gốc git, tối thiểu 2 cấp),
 * file theme / token, spec. Exit 0 (luôn), 1 nếu thư mục không tồn tại.
 * Gốc: uiux-architect/scripts/detect-context.mjs (2026-11-03), viết lại 2026-11-27.
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const pretty = args.includes("--pretty");
const root = path.resolve(args.find((a) => !a.startsWith("--")) || process.cwd());
if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
  process.stderr.write(`Không thấy thư mục: ${root}\n`);
  process.exit(1);
}

const IGNORE_DIRS = new Set([
  ".git", "node_modules", "dist", "build", ".next", ".nuxt", ".output", ".svelte-kit", ".dart_tool",
  "vendor", "Pods", ".gradle", ".idea", ".vscode", "coverage", ".uiux-artifacts", ".uiux-web", ".turbo",
  ".cache", "storage", "bootstrap", ".tanstack", ".superpowers", "ios", "android", "macos",
  "windows", "linux", "web-build", "DerivedData", "target", "out",
]);
const LOGO_RE = /(^|[-_.\s])(logo|brand|brandmark|app[_-]?icon|favicon|logomark|wordmark)(?=[-_.\s]).*\.(svg|png|webp|jpe?g|ico)$/i;
const THEME_RE = [
  /^(styles|globals|global|index|app|main|theme|tokens|variables)\.(css|scss)$/i,
  /^tailwind\.config\.(js|ts|mjs|cjs)$/i,
  /(app_colors|app_theme|design_tokens|color_scheme|theme|tokens)\.(dart|ts|tsx|kt|swift)$/i,
];
const MAX = { logos: 15, themeFiles: 15, specDocs: 15, designDocs: 10 };

const out = {
  root: root.replace(/\\/g, "/"),
  gitRoot: null,
  loai: "khong-ro",
  goiY: [],
  duAn: [],
  designDocs: [],
  logos: [],
  mauLogo: {},
  themeFiles: [],
  specDocs: [],
};

const rel = (p) => {
  const r = path.relative(root, p).replace(/\\/g, "/");
  return r || ".";
};
const readJson = (p) => { try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch { return null; } };
const readText = (p, n = 65536) => { try { return fs.readFileSync(p, "utf8").slice(0, n); } catch { return ""; } };
const exists = (...p) => fs.existsSync(path.join(...p));
const ls = (d) => { try { return fs.readdirSync(d, { withFileTypes: true }); } catch { return []; } };
const push = (key, v) => { if (out[key].length < MAX[key] && !out[key].includes(v)) out[key].push(v); };

function svgHexes(file) {
  const m = readText(file, 32768).match(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g) || [];
  return [...new Set(m.map((c) => c.toUpperCase()))]
    .filter((c) => !["#FFFFFF", "#FFF", "#000000", "#000"].includes(c)).slice(0, 8);
}
function addLogo(full) {
  const r = rel(full);
  if (out.logos.includes(r) || out.logos.length >= MAX.logos) return;
  out.logos.push(r);
  if (/\.svg$/i.test(full)) { const h = svgHexes(full); if (h.length) out.mauLogo[r] = h; }
}

/* ---------- gốc git ---------- */
function findGitRoot(start) {
  let d = start;
  for (;;) {
    if (exists(d, ".git")) return d;
    const up = path.dirname(d);
    if (up === d) return null;
    d = up;
  }
}
const gitRoot = findGitRoot(root);
out.gitRoot = gitRoot ? gitRoot.replace(/\\/g, "/") : null;

/* ---------- Tailwind + shadcn ---------- */
function tailwindInfo(dir, deps) {
  const ver = deps.tailwindcss || "";
  const hasV4Plugin = Boolean(deps["@tailwindcss/vite"] || deps["@tailwindcss/postcss"] || deps["@tailwindcss/cli"]);
  const cfg = ls(dir).find((e) => /^tailwind\.config\.(js|ts|mjs|cjs)$/i.test(e.name));
  if (!ver && !hasV4Plugin && !cfg) return null;
  let v = null;
  const m = ver.match(/(\d+)/);
  if (m) v = Number(m[1]);
  if (!v && hasV4Plugin) v = 4;
  return { v: v ? `v${v}` : cfg ? "v3?" : "?", config: cfg ? cfg.name : null, version: ver || null };
}
function cssMarks(file) {
  const t = readText(file);
  return {
    v4: /@import\s+["']tailwindcss["']|@theme\b/.test(t),
    v3: /@tailwind\s+(base|components|utilities)/.test(t),
    bienCss: (t.match(/^\s*--[\w-]+\s*:/gm) || []).length,
    darkClass: /\.dark\b|@custom-variant\s+dark|\[data-theme=["']?dark/.test(t),
    darkMedia: /prefers-color-scheme:\s*dark/.test(t),
  };
}
function shadcnInfo(dir) {
  const c = readJson(path.join(dir, "components.json"));
  if (!c) return null;
  const tw = c.tailwind || {};
  return {
    style: c.style || null,
    css: tw.css || null,
    baseColor: tw.baseColor || null,
    cssVariables: tw.cssVariables ?? null,
    config: tw.config || null,
    iconLibrary: c.iconLibrary || null,
  };
}

/* ---------- nhận stack một thư mục ---------- */
function detectProject(dir) {
  const stack = [];
  let kind = null; // web | mobile | backend
  if (exists(dir, "pubspec.yaml")) {
    const y = readText(path.join(dir, "pubspec.yaml"));
    stack.push("flutter");
    kind = /sdk:\s*flutter/.test(y) ? "mobile" : "dart";
  }
  const pkg = readJson(path.join(dir, "package.json"));
  let deps = {};
  if (pkg) {
    deps = { ...pkg.dependencies, ...pkg.devDependencies };
    if (deps["react-native"] || deps.expo) { stack.push(deps.expo ? "expo" : "react-native"); kind = "mobile"; }
    else {
      if (deps.next) stack.push("nextjs");
      else if (deps["@remix-run/react"] || deps["react-router"]) stack.push("react-router");
      if (deps.react && !deps.next) stack.push("react");
      if (deps.vue || deps.nuxt) stack.push(deps.nuxt ? "nuxt" : "vue");
      if (deps.svelte) stack.push("svelte");
      if (deps.astro) stack.push("astro");
      if (deps.vite) stack.push("vite");
      if (deps["@tanstack/react-router"]) stack.push("tanstack-router");
      if (stack.length) kind = kind || "web";
    }
  }
  const files = ls(dir).map((e) => e.name);
  if (files.some((f) => f.endsWith(".xcodeproj")) || (files.includes("Package.swift") && files.some((f) => /\.swift$/.test(f)))) {
    stack.push("swiftui"); kind = "mobile";
  }
  for (const g of ["build.gradle.kts", "build.gradle", "app/build.gradle.kts", "app/build.gradle"]) {
    if (exists(dir, g) && /compose/i.test(readText(path.join(dir, g)))) { stack.push("jetpack-compose"); kind = "mobile"; break; }
  }
  if (exists(dir, "artisan")) {
    stack.push("laravel");
    // Laravel chỉ có vite (Blade) -> backend; có react/vue/svelte (Inertia) -> web.
    if (!stack.some((s) => ["react", "vue", "nuxt", "svelte", "nextjs"].includes(s)) && kind !== "mobile") kind = "backend";
  }
  if (!stack.length) return null;

  const p = { dir: rel(dir), loai: kind, stack };
  const tw = pkg ? tailwindInfo(dir, deps) : null;
  const sc = shadcnInfo(dir);
  if (sc) p.shadcn = sc;
  const cssFile = sc?.css ? path.join(dir, sc.css) : null;
  if (tw || cssFile) {
    const marks = cssFile ? cssMarks(cssFile) : null;
    const t = tw || { v: "?", config: null, version: null };
    if (marks?.v4) t.v = "v4";
    else if (marks?.v3 && t.v !== "v4") t.v = "v3";
    if (marks) { t.css = rel(cssFile); t.bienCss = marks.bienCss; t.dark = marks.darkClass ? "class" : marks.darkMedia ? "media" : "khong"; }
    p.tailwind = t;
  }
  return p;
}

/* ---------- quét xuống ---------- */
function walk(dir, depth) {
  if (depth > 4) return;
  for (const ent of ls(dir)) {
    if (IGNORE_DIRS.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (depth <= 1) { const p = detectProject(full); if (p) out.duAn.push(p); }
      walk(full, depth + 1);
      continue;
    }
    const r = rel(full);
    if (ent.name.toLowerCase() === "design.md") push("designDocs", r);
    else if (LOGO_RE.test(ent.name)) addLogo(full);
    else if (THEME_RE.some((re) => re.test(ent.name))) push("themeFiles", r);
    else if ((/(^|\/)(specs?|prd|requirements)\//i.test(r) || /(spec|prd|feature).*\.md$/i.test(ent.name))) push("specDocs", r);
  }
}

const self = detectProject(root);
if (self) out.duAn.unshift(self);
walk(root, 0);

/* ---------- quét lên thư mục cha: tới gốc git, và ít nhất 2 cấp ---------- */
{
  let d = root;
  for (let lvl = 1; ; lvl++) {
    const up = path.dirname(d);
    if (up === d) break;
    const insideRepo = gitRoot && path.relative(gitRoot, d) !== "" && !path.relative(gitRoot, d).startsWith("..");
    if (lvl > 2 && !insideRepo) break;
    d = up;
    for (const ent of ls(d)) {
      const full = path.join(d, ent.name);
      if (ent.isFile() && ent.name.toLowerCase() === "design.md") push("designDocs", rel(full));
      else if (ent.isFile() && LOGO_RE.test(ent.name)) addLogo(full);
      else if (ent.isDirectory() && /^(brand|branding|logo|logos|design)$/i.test(ent.name)) {
        for (const e2 of ls(full)) if (e2.isFile() && LOGO_RE.test(e2.name)) addLogo(path.join(full, e2.name));
      }
    }
  }
}

/* ---------- kết luận ---------- */
const kinds = new Set(out.duAn.map((p) => p.loai).filter((k) => k === "web" || k === "mobile"));
out.loai = kinds.size === 2 ? "hon-hop" : kinds.has("mobile") ? "mobile" : kinds.has("web") ? "web" : "khong-ro";
if (kinds.has("mobile")) {
  const m = out.duAn.filter((p) => p.loai === "mobile").map((p) => `${p.dir} (${p.stack.join("+")})`);
  out.goiY.push(`App mobile native: ${m.join(", ")} -> dùng skill uiux-app-mobile, không áp uiux-web.`);
}
if (!out.designDocs.length) out.goiY.push("Chưa có DESIGN.md -> cổng thương hiệu (qđ 31).");
if (!out.logos.length) out.goiY.push("Chưa thấy logo -> dừng, hỏi + đề xuất logo (qđ 31).");
for (const p of out.duAn) {
  if (p.tailwind?.v === "v4" && p.tailwind.config) out.goiY.push(`${p.dir}: Tailwind v4 nhưng còn ${p.tailwind.config} -> token nằm ở @theme trong CSS hay config? kiểm trước khi sửa.`);
  if (p.shadcn && p.shadcn.cssVariables === false) out.goiY.push(`${p.dir}: shadcn cssVariables=false -> màu viết thẳng class, khó đổi theme.`);
}
for (const k of ["goiY", "designDocs", "logos", "themeFiles", "specDocs"]) if (!out[k].length) delete out[k];
if (!Object.keys(out.mauLogo).length) delete out.mauLogo;

process.stdout.write(JSON.stringify(out, null, pretty ? 2 : 1) + "\n");
