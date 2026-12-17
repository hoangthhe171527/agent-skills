#!/usr/bin/env node
/**
 * kiem-token.cjs — bắt giá trị thô thay vì token (qđ 32d). Không phụ thuộc, chỉ đọc.
 * Viết lại từ design-system/scripts/validate-tokens.cjs (2026-11-27).
 *
 * Dùng:
 *   "C:\Program Files\nodejs\node.exe" scripts/kiem-token.cjs <thu-muc|file>... [--allow <glob>]... [--json]
 *        [--max 8] [--palette | --no-palette] [--all]
 *
 * Quét .tsx .jsx .vue .css .scss .html (artifact). Luật:
 *   mau-tho        hex / rgb / hsl / oklch / lab / lch / color() thô trong component hoặc khai báo CSS
 *                  (cho phép: file token — tokens.*, theme.*, variables.*, colors.*, palette.*, tailwind.config.* —
 *                  dòng định nghĩa custom property `--x: ...`, khối @theme; bỏ qua hsl(var(--x)) / rgb(var(--x)))
 *   tw-mau-tuy-y   Tailwind giá trị tuỳ tiện cho màu: bg-[#..], text-[rgb(..)], border-[color:..]
 *   tw-co-tuy-y    Tailwind cỡ tuỳ tiện: text-[13px], p-[7px], gap-[10px], rounded-[6px], leading-[..], tracking-[..]
 *                  (w-/h-/min-/max- không tính: bề rộng cố định có lý do riêng)
 *   tw-z-tuy-y     z-[..] — dùng thang z-dropdown … z-tooltip
 *   tw-mau-bang    màu bảng Tailwind trực tiếp (bg-blue-500, text-slate-600…) khi dự án đã có token
 *   transition-all transition-all / transition: all (qđ 24)
 *   outline-none   outline-none / outline: none mà không kèm focus-visible: (hoặc focus: ring/outline/border) (WCAG 2.4.7)
 *   chu-alpha      alpha trên chữ (06 §4, Sàn): text-<màu>/80, opacity-10…95 cùng chuỗi class có text-…,
 *                  CSS `color:` có "/ 0.x" hoặc color-mix(… transparent). Miễn: biến thể disabled:, text-sm/6 (cỡ/line-height)
 *   phong-khong-tai phông đứng đầu font-family / --font-* không có @font-face, @import, <link> Google Fonts
 *                  hay gói @fontsource nào tải nó (05 §4) — máy có cài thì hiện, máy khác tự thay
 *   forced-color-none forced-color-adjust: none tắt High Contrast (06 §8b, Sàn; miễn có chú thích forced-color-ok)
 *   viewport-khoa-zoom <meta name="viewport"> có user-scalable=no/0 hoặc maximum-scale <= 1 (03 §10, WCAG 1.4.4, Sàn)
 *   oklch-neutral-mix color-mix(in oklch, ...) pha với trắng / đen / trung tính / transparent (lỗi ánh hồng Chromium → dùng in oklab)
 *   break-all      word-break: break-all / Tailwind break-all cho văn xuôi (05 §6)
 *   reduced-motion-001ms (animation|transition)-duration: 0.01ms !important toàn cục (07 §8)
 *   intent-pha-huy nút phá huỷ (Xoá, Gỡ, Thu hồi, Huỷ gói) gắn variant="primary" (06 §1)
 *
 * --allow <glob>   bỏ qua file khớp (lặp được, hoặc cách nhau dấu phẩy); glob theo đường dẫn tương đối, `**` / `*` / `?`;
 *                  glob không có "/" so với tên file.
 * --all            quét cả file test / stories (mặc định bỏ qua *.test.*, *.spec.*, *.stories.*, __tests__/)
 * --palette        luôn bắt tw-mau-bang; --no-palette: không bắt. Mặc định: bắt khi dò thấy dự án có token.
 * Exit: 0 sạch · 1 có phát hiện · 2 sai tham số / không thấy đường dẫn.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const argv = process.argv.slice(2);
const opt = { targets: [], allow: [], json: false, max: 8, palette: null, all: false };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--allow') opt.allow.push(...String(argv[++i] || '').split(',').filter(Boolean));
  else if (a === '--json') opt.json = true;
  else if (a === '--max') opt.max = Math.max(0, Number(argv[++i]) || 0);
  else if (a === '--palette') opt.palette = true;
  else if (a === '--no-palette') opt.palette = false;
  else if (a === '--all') opt.all = true;
  else if (a === '--dir' || a === '-d') opt.targets.push(argv[++i]);
  else if (a === '-h' || a === '--help') { process.stdout.write(fs.readFileSync(__filename, 'utf8').split('*/')[0] + '*/\n'); process.exit(0); }
  else if (a.startsWith('--')) { process.stderr.write('Tham số lạ: ' + a + '\n'); process.exit(2); }
  else opt.targets.push(a);
}
if (!opt.targets.length) { process.stderr.write('Dùng: node kiem-token.cjs <thu-muc|file>... [--allow <glob>] [--json]\n'); process.exit(2); }

const EXT = new Set(['.tsx', '.jsx', '.vue', '.css', '.scss', '.html']);
const IGNORE = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.nuxt', '.output', 'coverage', '.turbo', 'vendor', '.cache', 'storybook-static']);
const TEST_RE = /(\.(test|spec|stories)\.[jt]sx?$)|(^|\/)__tests__\//;
// file logo / dấu thương hiệu: màu là tài sản thương hiệu (đã duyệt ở cổng 2), không phải màu giao diện — thử thật 27/11 (BrandMark.tsx 9 báo nhầm)
const LOGO_FILE_RE = /(^|\/)[^/]*(logo|brand-?mark|brand-?icon)[^/]*\.(tsx|jsx|vue|html|svg)$/i;
const TOKEN_FILE_RE = /(^|\/)(tokens?|design[-_.]?tokens|theme|themes|variables|colors?|palette)(\.[\w-]+)*\.(css|scss|tsx|jsx)$|(^|\/)tailwind\.config\.[cm]?[jt]s$/i;

function globToRe(g) {
  let s = '';
  for (let i = 0; i < g.length; i++) {
    const c = g[i];
    if (c === '*') { if (g[i + 1] === '*') { s += '.*'; i++; if (g[i + 1] === '/') i++; } else s += '[^/]*'; }
    else if (c === '?') s += '[^/]';
    else s += c.replace(/[.+^${}()|[\]\\]/g, '\\$&');
  }
  return new RegExp('^' + s + '$', 'i');
}
const allowRes = opt.allow.map((g) => ({ g, re: globToRe(g.replace(/\\/g, '/')), base: !g.includes('/') }));
const isAllowed = (rel) => allowRes.some((a) => a.re.test(a.base ? path.posix.basename(rel) : rel));

/* ---------- gom file ---------- */
const files = [];
const bases = [];
for (const t of opt.targets) {
  const abs = path.resolve(t);
  if (!fs.existsSync(abs)) { process.stderr.write('Không thấy: ' + abs + '\n'); process.exit(2); }
  const base = fs.statSync(abs).isDirectory() ? abs : path.dirname(abs);
  bases.push(base);
  const walk = (p) => {
    const st = fs.statSync(p);
    if (st.isDirectory()) {
      for (const e of fs.readdirSync(p)) if (!IGNORE.has(e)) walk(path.join(p, e));
    } else if (EXT.has(path.extname(p).toLowerCase())) files.push({ abs: p, rel: path.relative(base, p).split(path.sep).join('/') || path.basename(p) });
  };
  walk(abs);
}
let skipped = 0;
const scan = files.filter((f) => {
  if (isAllowed(f.rel) || (!opt.all && TEST_RE.test(f.rel))) { skipped++; return false; }
  return true;
});

/* ---------- dự án có token? ---------- */
function findUp(start, name) {
  let d = start;
  for (let i = 0; i < 6; i++) { const p = path.join(d, name); if (fs.existsSync(p)) return p; const up = path.dirname(d); if (up === d) break; d = up; }
  return null;
}
let coToken = false; let lyDoToken = 'không thấy';
for (const b of bases) {
  const cj = findUp(b, 'components.json');
  if (cj) { try { const c = JSON.parse(fs.readFileSync(cj, 'utf8')); if (c.tailwind && c.tailwind.cssVariables !== false) { coToken = true; lyDoToken = 'components.json cssVariables'; break; } } catch {} }
}
if (!coToken) {
  for (const f of scan) {
    if (!/\.(s?css|html)$/.test(f.rel)) continue;
    const t = fs.readFileSync(f.abs, 'utf8');
    const n = (t.match(/^\s*--[\w-]+\s*:/gm) || []).length;
    if (/@theme\b/.test(t) || n >= 10) { coToken = true; lyDoToken = `${f.rel} (${n} biến CSS${/@theme\b/.test(t) ? ', @theme' : ''})`; break; }
  }
}
const checkPalette = opt.palette === null ? coToken : opt.palette;

/* ---------- luật ---------- */
const COLOR_FN = /\b(rgba?|hsla?|oklch|oklab|lab|lch|hwb|color)\(\s*([^)]*)\)/gi;
const HEX = /(^|[^\w&#/-])#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})(?![\w-])/g;
// mọi giá trị tuỳ tiện -[...] có chứa màu (bg-[#..], text-[rgb(..)], shadow-[0_4px_8px_rgba(..)], border-[color:..])
const TW_COLOR_ARB = /(?:^|[\s"'`{:])(?:[\w-]+:)*[a-z][\w-]*-\[[^\]\s]*?(?:#[0-9a-fA-F]{3,8}(?![\w])|rgba?\(|hsla?\(|oklch\(|oklab\(|color:)[^\]\s]*\]/g;
// thử thật 27/11: thêm text-[clamp(..)] / text-[calc(..)] (cỡ chữ tuỳ tiện dạng hàm — sót ở dashboard omni-flow)
const TW_SIZE_ARB = /(?:^|[\s"'`{:])(?:[\w-]+:)*-?(?:(?:text|p[xytrblse]?|m[xytrblse]?|gap(?:-[xy])?|space-[xy]|inset(?:-[xy])?|top|right|bottom|left|rounded(?:-[trbl]{1,2}|-[se][se]?)?|leading|tracking)-\[-?\d*\.?\d+(?:px|rem|em)\]|text-\[(?:clamp|calc|min|max)\([^\]\s]*\])/g;
const TW_Z_ARB = /(?:^|[\s"'`{:])(?:[\w-]+:)*-?z-\[[^\]]+\]/g;
const TW_PALETTE = /(?:^|[\s"'`{:])(?:[\w-]+:)*(?:bg|text|border(?:-[trblxy])?|ring|ring-offset|fill|stroke|from|via|to|outline|divide|placeholder|shadow|accent|caret|decoration)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|[1-9]00|950)(?:\/\d+)?(?![\w-])/g;
const TRANS_ALL = /(?:^|[\s"'`{:])(?:[\w-]+:)*transition-all(?![\w-])|transition(?:-property)?\s*:\s*all\b/g;
const OUTLINE_NONE = /(?:^|[\s"'`{:])(?:[\w-]+:)*outline-none(?![\w-])|outline\s*:\s*(?:none|0)\b/g;
// có tín hiệu focus khác: focus-visible:, focus:ring/outline/border/shadow/bg, focus-within:, mục menu Radix / cmdk (data-[highlighted], aria-selected:)
const OVERLAY_BOX = /\bfixed\b[^"'`]*\binset-0\b|\binset-0\b[^"'`]*\bfixed\b|(?:data-\[state=open\]:)?animate-in\b/;
const FOCUS_OK = /focus-visible:|focus:(?:ring|outline|border|shadow|bg)|focus-within:|data-\[(?:highlighted|selected)|aria-selected:/;
// chu-alpha (thêm sau thử thật 27/11: do-tuong-phan đo token, không thấy alpha thêm ở component)
const DISABLED_VARIANT = /(?:^|:)(?:disabled|aria-disabled|peer-disabled|group-disabled|data-\[disabled[^\]]*\]|group-data-\[disabled[^\]]*\])$/;
const TW_TEXT_ALPHA = /(?:^|[\s"'`{])((?:[\w-]+:|[\w-]+-\[[^\]]*\]:)*)text-([a-z][\w-]*)\/(\d{1,3}|\[[^\]\s]+\])(?![\w-])/g;
const TEXT_SIZE_NAME = /^(?:xs|sm|base|lg|[2-9]?xl)$/;
const TW_OPACITY = /(?:^|[\s"'`{])((?:[\w-]+:|[\w-]+-\[[^\]]*\]:)*)opacity-(\d{1,2})(?![\w-])/g;
const CSS_COLOR_ALPHA = /(?:^|[;{\s])color\s*:\s*[^;]*(?:\/\s*(?:0?\.\d+|\d{1,2}%)\s*\)|color-mix\([^;]*transparent)/;
// phong-khong-tai
const FONT_DECL = /(?:^|[;{\s])(?:font-family|--font-(?!weight|size|feature|variation|stretch|style|display|synthesis)[\w-]+)\s*:\s*([^;}{]*)/g;
const GENERIC_FONT = /^(?:inherit|initial|unset|revert|var\(.*|system-ui|-apple-system|blinkmacsystemfont|segoe ui|segoe ui variable|roboto|helvetica|helvetica neue|arial|sans-serif|serif|monospace|cursive|fantasy|ui-sans-serif|ui-serif|ui-monospace|ui-rounded|emoji|math|menlo|monaco|consolas|courier new|sf mono|sf pro|sf pro text|sf pro display|apple color emoji|segoe ui emoji|noto color emoji)$/i;
const fontKey = (s) => s.toLowerCase().replace(/["']/g, '').replace(/[\s_-]+/g, ' ').trim();
// luật nền tảng web hiện đại (2.2.0)
const FORCED_COLOR_NONE = /forced-color-adjust\s*:\s*none\b/gi;
const META_VIEWPORT = /<meta\b[^>]*name\s*=\s*["']viewport["'][^>]*>/gi;
const VIEWPORT_LOCK = /(?:user-scalable\s*=\s*(?:no|0)\b|maximum-scale\s*=\s*(?:0(?:\.\d+)?|1(?:\.0+)?)(?![\d.]))/i;
const OKLCH_NEUTRAL_MIX = /color-mix\(\s*in\s+oklch\b(?:[^;()]|\([^()]*\))*(?:\b(?:white|black|transparent)\b|#(?:fff|ffffff|000|000000)\b|oklch\(\s*[\d.]+%?\s+0(?:\.0[01]\d*)?\s)/gi;
const CSS_BREAK_ALL = /word-break\s*:\s*break-all\b/g;
const TW_BREAK_ALL = /(?:^|[\s"'`{:])(?:[\w-]+:)*break-all(?![\w-])/g;
const REDUCED_001MS = /(?:animation|transition)-duration\s*:\s*0?\.01ms\s*!important/gi;
const INTENT_DESTRUCTIVE = /<(?:Button|button)\b[^>]*\bvariant\s*=\s*["']primary["'][^>]*>\s*(?:Xoá|Xóa|Delete|Remove|Revoke|Huỷ\s+gói|Hủy\s+gói)(?=$|[\s<"'`!?.])/gi;

const out = [];
const fontDecls = [];
const add =(luat, f, line, col, doan) => out.push({ luat, file: f.rel, dong: line, cot: col, doan: doan.trim().slice(0, 90) });

function enclosingString(line, idx) {
  // chuỗi bao quanh vị trí idx trên cùng dòng (className="...", cn('...'), `...`)
  let l = idx, r = idx;
  while (l > 0 && !`"'\``.includes(line[l - 1])) l--;
  while (r < line.length && !`"'\``.includes(line[r])) r++;
  return line.slice(l, r);
}

for (const f of scan) {
  const text = fs.readFileSync(f.abs, 'utf8');
  const isCss = /\.(s?css)$/.test(f.rel);
  const tokenFile = TOKEN_FILE_RE.test(f.rel) || LOGO_FILE_RE.test(f.rel);
  const lines = text.split(/\r?\n/);
  let inBlockComment = false; let themeDepth = 0; let inTheme = false;
  let depth = 0; let printDepth = -1; // @media print: #fff / #000 cho bản in là hợp lệ
  for (let i = 0; i < lines.length; i++) {
    let raw = lines[i];
    // bỏ chú thích
    if (inBlockComment) { const e = raw.indexOf('*/'); if (e === -1) continue; raw = raw.slice(e + 2); inBlockComment = false; }
    raw = raw.replace(/\/\*.*?\*\//g, '');
    const s = raw.indexOf('/*'); if (s !== -1) { raw = raw.slice(0, s); inBlockComment = true; }
    if (/^\s*\/\//.test(raw)) continue;
    if (!isCss) raw = raw.replace(/\{\/\*.*?\*\/\}/g, '');
    if (!raw.trim()) continue;
    const ln = i + 1;

    // khối @theme (Tailwind v4) = định nghĩa token
    if (isCss) {
      if (/@theme\b/.test(raw)) { inTheme = true; themeDepth = 0; }
      if (inTheme) { themeDepth += (raw.match(/\{/g) || []).length - (raw.match(/\}/g) || []).length; if (themeDepth <= 0 && /\}/.test(raw)) { inTheme = false; continue; } }
    }
    const isDef = /^\s*--[\w-]+\s*:/.test(raw) || inTheme;
    let inPrint = false;
    if (isCss) {
      if (/@media[^{]*\bprint\b/.test(raw) && printDepth < 0) printDepth = depth;
      inPrint = printDepth >= 0;
      depth += (raw.match(/\{/g) || []).length - (raw.match(/\}/g) || []).length;
      if (printDepth >= 0 && depth <= printDepth) printDepth = -1;
    }

    // mau-tho (màu nằm trong -[...] của Tailwind tính ở tw-mau-tuy-y)
    if (!tokenFile && !isDef && !inPrint) {
      for (const m of raw.matchAll(HEX)) {
        const at = m.index + m[1].length;
        if (/url\(\s*$/.test(raw.slice(0, at)) || /href\s*=\s*["'{`]?\s*$/.test(raw.slice(0, at))) continue;
        if (/-\[[^\]\s]*$/.test(raw.slice(0, at))) continue; // trong -[...] Tailwind: tính ở tw-mau-tuy-y
        add('mau-tho', f, ln, at + 1, raw.slice(Math.max(0, at - 30), at + 40));
      }
      for (const m of raw.matchAll(COLOR_FN)) {
        if (/var\(|currentColor|from\s/i.test(m[2])) continue;
        if (/-\[[^\]\s]*$/.test(raw.slice(0, m.index))) continue; // trong -[...] Tailwind: tính ở tw-mau-tuy-y
        add('mau-tho', f, ln, m.index + 1, raw.slice(Math.max(0, m.index - 20), m.index + 50));
      }
    }
    if (!isCss || /@apply/.test(raw)) {
      for (const m of raw.matchAll(TW_COLOR_ARB)) add('tw-mau-tuy-y', f, ln, m.index + 1, m[0]);
      for (const m of raw.matchAll(TW_SIZE_ARB)) add('tw-co-tuy-y', f, ln, m.index + 1, m[0]);
      for (const m of raw.matchAll(TW_Z_ARB)) add('tw-z-tuy-y', f, ln, m.index + 1, m[0]);
      if (checkPalette) for (const m of raw.matchAll(TW_PALETTE)) add('tw-mau-bang', f, ln, m.index + 1, m[0]);
    }
    for (const m of raw.matchAll(TRANS_ALL)) add('transition-all', f, ln, m.index + 1, m[0]);
    for (const m of raw.matchAll(OUTLINE_NONE)) {
      // khai báo CSS (outline: none / 0) — trong .css hoặc <style> của .html: đạt nếu file có quy tắc :focus-visible / :focus-within
      if (isCss || /^outline\s*:/.test(m[0].trim())) { if (!/focus-visible|focus-within/.test(text)) add('outline-none', f, ln, m.index + 1, raw); continue; }
      const strIn = enclosingString(raw, m.index + m[0].length - 1);
      // khung lớp phủ (dialog / popover content: fixed inset-0, hoặc z-* + animate-in) nhận focus bằng code (tabIndex -1), không phải đích Tab — thử thật 27/11
      if (OVERLAY_BOX.test(strIn) && /\bz-(?:\d+|\[|[a-z]+)/.test(strIn)) continue;
      if (!FOCUS_OK.test(strIn)) add('outline-none', f, ln, m.index + 1, strIn || raw);
    }

    // chu-alpha
    if (!isCss || /@apply/.test(raw)) {
      for (const m of raw.matchAll(TW_TEXT_ALPHA)) {
        if (TEXT_SIZE_NAME.test(m[2]) || DISABLED_VARIANT.test(m[1].replace(/:$/, ''))) continue;
        add('chu-alpha', f, ln, m.index + 1, m[0]);
      }
      for (const m of raw.matchAll(TW_OPACITY)) {
        const n = Number(m[2]);
        if (n === 0 || n >= 100 || DISABLED_VARIANT.test(m[1].replace(/:$/, ''))) continue;
        const strIn = enclosingString(raw, m.index + m[0].length - 1);
        if (!/(?:^|\s)(?:[\w-]+:)*text-[a-z]/.test(strIn)) continue; // chỉ khi phần tử mang chữ (có class text-…)
        add('chu-alpha', f, ln, m.index + 1, m[0]);
      }
    } else if (!isDef && CSS_COLOR_ALPHA.test(raw)) add('chu-alpha', f, ln, 1, raw);

    // phong-khong-tai: gom khai báo, xét sau khi đã thấy mọi nguồn tải
    if (isCss || /<style|font-family|--font-/.test(raw)) {
      for (const m of raw.matchAll(FONT_DECL)) {
        // giá trị xuống dòng sau dấu ":" (vd `--font-sans:` rồi danh sách ở dòng kế) — thử trên omni-flow
        const val = m[1].trim() || (lines[i + 1] || '').trim();
        const first = val.split(',')[0].trim();
        if (!first || GENERIC_FONT.test(first.replace(/["']/g, '').trim()) || /^var\(/.test(first)) continue;
        fontDecls.push({ f, ln, col: m.index + 1, name: fontKey(first), doan: m[0] });
      }
    }

    // forced-color-none (Sàn, 06 §8b)
    if (!/forced-color-ok/i.test(lines[i])) {
      for (const m of raw.matchAll(FORCED_COLOR_NONE)) add('forced-color-none', f, ln, m.index + 1, m[0]);
    }
    // viewport-khoa-zoom (Sàn, 03 §10 / WCAG 1.4.4)
    if (!isCss) {
      for (const m of raw.matchAll(META_VIEWPORT)) if (VIEWPORT_LOCK.test(m[0])) add('viewport-khoa-zoom', f, ln, m.index + 1, m[0]);
    }
    // oklch-neutral-mix (lỗi ánh hồng Chromium 565837690 → dùng in oklab)
    if (!inPrint) {
      for (const m of raw.matchAll(OKLCH_NEUTRAL_MIX)) add('oklch-neutral-mix', f, ln, m.index + 1, m[0]);
    }
    // break-all (05 §6 — miễn khối code / pre / mono)
    if (!/<(?:code|pre|kbd)\b|\bfont-mono\b/.test(raw)) {
      if (isCss) { for (const m of raw.matchAll(CSS_BREAK_ALL)) add('break-all', f, ln, m.index + 1, m[0]); }
      else { for (const m of raw.matchAll(TW_BREAK_ALL)) add('break-all', f, ln, m.index + 1, m[0]); }
    }
    // reduced-motion-001ms (07 §8)
    for (const m of raw.matchAll(REDUCED_001MS)) add('reduced-motion-001ms', f, ln, m.index + 1, m[0]);
    // intent-pha-huy (06 §1)
    if (!isCss) {
      for (const m of raw.matchAll(INTENT_DESTRUCTIVE)) add('intent-pha-huy', f, ln, m.index + 1, m[0]);
    }
  }
}

/* ---------- phong-khong-tai ---------- */
{
  let loaded = '';
  const nguon = scan.map((f) => f.abs);
  for (const b of bases) for (const n of ['index.html', 'package.json']) { const p = findUp(b, n); if (p) nguon.push(p); }
  for (const p of new Set(nguon)) {
    const t = fs.readFileSync(p, 'utf8');
    for (const m of t.matchAll(/@font-face\s*\{[^}]*font-family\s*:\s*([^;}]+)/gi)) loaded += '|' + fontKey(m[1]);
    for (const m of t.matchAll(/fonts\.googleapis\.com\/css2?\?([^"'\s)]+)/gi)) for (const fam of m[1].matchAll(/family=([^&:;]+)/g)) loaded += '|' + fontKey(decodeURIComponent(fam[1]).replace(/\+/g, ' '));
    for (const m of t.matchAll(/@fontsource(?:-variable)?\/([\w-]+)/g)) loaded += '|' + fontKey(m[1]) + '|' + fontKey(m[1]) + ' variable';
  }
  const set = new Set(loaded.split('|').filter(Boolean));
  for (const d of fontDecls) if (!set.has(d.name)) add('phong-khong-tai', d.f, d.ln, d.col, d.doan);
}

/* ---------- in ---------- */
const LUAT = {
  'mau-tho': 'Màu thô (hex / rgb / hsl / oklch) ngoài file token -> dùng var(--token) / class token',
  'tw-mau-tuy-y': 'Tailwind màu tuỳ tiện -[#..] -> thêm token vào @theme / config',
  'tw-co-tuy-y': 'Tailwind cỡ tuỳ tiện text-[13px] / p-[7px] -> dùng thang chữ / khoảng',
  'tw-z-tuy-y': 'Tailwind z-[..] -> dùng thang z (dropdown … tooltip)',
  'tw-mau-bang': 'Màu bảng Tailwind trực tiếp trong dự án có token -> dùng màu ngữ nghĩa',
  'transition-all': 'transition-all -> liệt kê thuộc tính (transform / opacity / màu) (qđ 24)',
  'outline-none': 'Bỏ outline mà không có focus-visible -> mất vòng focus (WCAG 2.4.7)',
  'chu-alpha': 'Alpha trên chữ (/80, opacity, color / 0.x) -> dùng token chữ đã đo ≥ 4.5:1 (06 §4, Sàn)',
  'phong-khong-tai': 'Phông đầu font-family không được tải (@font-face / link / @fontsource) -> tải hoặc bỏ khỏi stack (05 §4)',
  'forced-color-none': 'forced-color-adjust: none tắt High Contrast -> bỏ khỏi nội dung, dùng từ khoá màu hệ thống (06 §8b, Sàn)',
  'viewport-khoa-zoom': 'Viewport khoá zoom (user-scalable=no / maximum-scale=1) -> bỏ để người dùng phóng được ≥ 200% (WCAG 1.4.4, Sàn)',
  'oklch-neutral-mix': 'color-mix(in oklch, ...) pha trung tính / alpha gây ánh hồng trên Chromium -> đổi sang color-mix(in oklab, ...) (06 §6)',
  'break-all': 'word-break: break-all bẻ giữa từ tiếng Việt -> dùng overflow-wrap: anywhere (05 §6)',
  'reduced-motion-001ms': 'animation/transition-duration: 0.01ms !important toàn cục phá sự kiện và gây giật -> bọc prefers-reduced-motion có chủ đích (07 §8)',
  'intent-pha-huy': 'Nút phá huỷ gắn variant="primary" -> đổi sang variant="destructive" / danger nhất quán xuyên luồng (06 §1)',
};
const theoLuat = {};
for (const k of Object.keys(LUAT)) theoLuat[k] = 0;
for (const x of out) theoLuat[x.luat]++;
const theoFile = {};
for (const x of out) theoFile[x.file] = (theoFile[x.file] || 0) + 1;

if (opt.json) {
  process.stdout.write(JSON.stringify({ muc: opt.targets, soFile: scan.length, boQua: skipped, coToken, lyDoToken, batMauBang: checkPalette, tong: out.length, theoLuat, phatHien: out }, null, 1) + '\n');
  process.exit(out.length ? 1 : 0);
}
const w = (s = '') => process.stdout.write(s + '\n');
w(`KIEM-TOKEN  ${opt.targets.join(', ')}  ·  ${scan.length} file (bỏ qua ${skipped})  ·  dự án có token: ${coToken ? 'có — ' + lyDoToken : 'không'}${checkPalette ? '' : '  ·  không bắt tw-mau-bang'}`);
w('');
for (const [k, mo] of Object.entries(LUAT)) {
  const list = out.filter((x) => x.luat === k);
  if (!list.length) continue;
  w(`[${k}] ${list.length}  ${mo}`);
  if (k !== 'mau-tho' && k !== 'outline-none' && list.length > opt.max) {
    const cnt = {};
    for (const x of list) { const v = x.doan.replace(/^[\s"'`{:]*/, '').replace(/^([\w-]+:)*/, ''); cnt[v] = (cnt[v] || 0) + 1; }
    w('    hay gặp: ' + Object.entries(cnt).sort((p, q) => q[1] - p[1]).slice(0, 8).map(([v, n]) => `${v} ${n}`).join(' · '));
  }
  for (const x of list.slice(0, opt.max)) w(`    ${x.file}:${x.dong}:${x.cot}  ${x.doan}`);
  if (list.length > opt.max) w(`    … còn ${list.length - opt.max} (dùng --json hoặc --max)`);
}
const top = Object.entries(theoFile).sort((a, b) => b[1] - a[1]).slice(0, 5);
if (top.length) { w(''); w('Nhiều nhất: ' + top.map(([f, n]) => `${f} (${n})`).join(' · ')); }
w('');
w(out.length ? `KẾT QUẢ: ${out.length} phát hiện · ` + Object.entries(theoLuat).filter(([, n]) => n).map(([k, n]) => `${k} ${n}`).join(' · ') : 'KẾT QUẢ: sạch.');
process.exit(out.length ? 1 : 0);
