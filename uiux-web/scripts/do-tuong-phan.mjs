#!/usr/bin/env node
// do-tuong-phan.mjs — đo tương phản WCAG mọi cặp token màu có nghĩa, ở 4 theme (Sáng · Tối · Sáng-hc · Tối-hc),
// và độ phân biệt của data-1…8 khi mù màu. Không phụ thuộc npm.
//
// Chạy (Node 18+; trên máy này Node không có trên PATH):
//   & "C:\Program Files\nodejs\node.exe" scripts\do-tuong-phan.mjs                       # đọc references\token.md
//   & "C:\Program Files\nodejs\node.exe" scripts\do-tuong-phan.mjs D:\du-an\src\styles.css
//   ... [--json] [--tat-ca] (in cả cặp đạt) [--theme light,dark,light-hc,dark-hc]
//
// Nguồn đọc được:
//   • token.md của skill (hoặc DESIGN.md cùng khuôn): bảng "| Token | Sáng | Tối |…", bảng màu dữ liệu,
//     bảng "| Token | Sáng-hc | Tối-hc |…". Ô nhiều token cách nhau " · "; `surface-1…3` = 3 token;
//     một giá trị cho nhiều token = cùng giá trị, nếu không thì giá trị đi theo thứ tự token.
//   • Artifact .html: đọc các khối <style> như file CSS.
//   • File CSS: `:root {…}` = Sáng, `[data-theme="dark"]` = Tối, `[data-contrast="more"]` = Sáng-hc,
//     `[data-theme="dark"][data-contrast="more"]` = Tối-hc. Nhận oklch() / #hex / rgb(); var() được giải.
//     Token không có trong theme hc thì lấy theme gốc (như CSS cascade).
//
// Cách đo: OKLCH → sRGB tuyến tính (Ottosson) → ánh xạ gam màu theo CSS Color 4 (giảm chroma, ΔEOK JND 0.02;
// in ra token nào bị ép) → lượng tử 8 bit như trình duyệt vẽ → độ chói tương đối WCAG 2 → tỉ lệ (L1+0.05)/(L2+0.05).
// Ngưỡng theo vai = 06 §4 (cột Chuẩn cho Sáng / Tối, cột hc cho Sáng-hc / Tối-hc; Sàn WCAG luôn đi kèm).
// Màu dữ liệu: ≥ 3:1 với nền biểu đồ; mô phỏng mù màu Machado 2009 (mức 1.0) protan / deutan / tritan,
// khoảng cách ΔE2000 giữa series; báo số series đầu tiên còn phân biệt từng đôi (ngưỡng ΔE00 ≥ 10).
//
// Exit: 0 không cặp nào trượt · 1 có cặp trượt · 2 sai tham số / không đọc được file.

import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const file = resolve(args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--theme') || join(HERE, '..', 'references', 'token.md'));
const THEMES = opt('--theme', 'light,dark,light-hc,dark-hc').split(',');
const BIEN = 0.2; // biên khuyên khi gợi ý L mới
const DE_DATA = 10; // ngưỡng ΔE2000 coi là phân biệt (series nhỏ: đường, chấm)

if (!existsSync(file)) { console.error('Không thấy file: ' + file); process.exit(2); }

// ---------- màu ----------
const toRad = (d) => (d * Math.PI) / 180;
function oklchToLinear([L, C, H]) {
  const a = C * Math.cos(toRad(H)), b = C * Math.sin(toRad(H));
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s,
  ];
}
function linearToOklab([r, g, b]) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s,
  ];
}
const enc = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const dec = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const inGamut = (rgb, e = 1e-6) => rgb.every((c) => c >= -e && c <= 1 + e);
const clip = (rgb) => rgb.map((c) => Math.min(1, Math.max(0, c)));
const dOK = (x, y) => Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);

// CSS Color 4 §13.2 gamut mapping (binary search chroma, JND 0.02).
function gamutMap([L, C, H]) {
  if (L >= 1) return { rgb: [1, 1, 1], mapped: false };
  if (L <= 0) return { rgb: [0, 0, 0], mapped: false };
  const lin = oklchToLinear([L, C, H]);
  if (inGamut(lin)) return { rgb: lin, mapped: false };
  let lo = 0, hi = C, best = clip(lin);
  if (dOK(linearToOklab(best), linearToOklab(lin)) < 0.02) return { rgb: best, mapped: true, C: C };
  while (hi - lo > 0.0001) {
    const mid = (lo + hi) / 2, cand = oklchToLinear([L, mid, H]);
    if (inGamut(cand)) { lo = mid; best = cand; continue; }
    const cl = clip(cand);
    if (dOK(linearToOklab(cl), linearToOklab(cand)) < 0.02) { best = cl; lo = mid; if (0.02 - dOK(linearToOklab(cl), linearToOklab(cand)) < 0.0001) break; }
    else hi = mid;
  }
  return { rgb: clip(best), mapped: true, C: lo };
}

function parseColor(str) {
  str = str.trim();
  let m = str.match(/^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?\s*(?:\/\s*([\d.]+%?))?\s*\)$/i);
  if (m) {
    if (m[5] !== undefined) return null; // có alpha (scrim): bỏ qua
    const L = m[2] ? +m[1] / 100 : +m[1];
    return { oklch: [L, +m[3], +m[4]] };
  }
  m = str.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (m) {
    let h = m[1]; if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    return { srgb8: [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) };
  }
  m = str.match(/^rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)\s*\)$/i);
  if (m) return { srgb8: [+m[1], +m[2], +m[3]] };
  return null;
}

// → { srgb8, lin (đã lượng tử), mapped, raw }
function resolveColor(raw) {
  const p = parseColor(raw);
  if (!p) return null;
  if (p.srgb8) return { raw, srgb8: p.srgb8, lin: p.srgb8.map((v) => dec(v / 255)), mapped: false };
  const g = gamutMap(p.oklch);
  const srgb8 = g.rgb.map((c) => Math.round(enc(Math.min(1, Math.max(0, c))) * 255));
  return { raw, oklch: p.oklch, srgb8, lin: srgb8.map((v) => dec(v / 255)), mapped: g.mapped, mappedC: g.C };
}
const lum = (lin) => 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
const ratio = (a, b) => { const x = lum(a.lin), y = lum(b.lin); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const hex = (c) => '#' + c.srgb8.map((v) => v.toString(16).padStart(2, '0')).join('');

// ---------- đọc nguồn ----------
function expandNames(cell) {
  const out = [];
  for (const m of cell.matchAll(/`([a-z0-9-]+?)(?:-(\d+)…(\d+))?`/g)) {
    if (m[2]) for (let i = +m[2]; i <= +m[3]; i++) out.push(`${m[1]}-${i}`);
    else out.push(m[1]);
  }
  return out;
}
function cellValues(cell) {
  return [...cell.matchAll(/oklch\([^)]*\)|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g)].map((m) => m[0]);
}
function assign(target, names, vals, where) {
  if (!names.length || !vals.length) return;
  if (vals.length === 1) { for (const n of names) target[n] = vals[0]; return; }
  if (vals.length !== names.length) { console.error(`Bỏ dòng (số giá trị ≠ số token): ${where}`); return; }
  names.forEach((n, i) => { target[n] = vals[i]; });
}
function readMarkdown(text) {
  const t = { light: {}, dark: {}, 'light-hc': {}, 'dark-hc': {} };
  let mode = null;
  for (const line of text.split(/\r?\n/)) {
    if (/^##\s/.test(line) && !/^##\s+Màu/.test(line)) { if (mode) mode = 'stop'; }
    if (mode === 'stop') continue;
    if (!line.startsWith('|')) continue;
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (/^Token$/i.test(cells[0])) {
      mode = cells[1] === 'Sáng-hc' ? 'hc' : cells[1] === 'Sáng' ? 'base' : null;
      continue;
    }
    if (!mode || /^-+$/.test(cells[0].replace(/[:\s]/g, ''))) continue;
    const names = expandNames(cells[0]);
    if (mode === 'base') { assign(t.light, names, cellValues(cells[1] || ''), line); assign(t.dark, names, cellValues(cells[2] || ''), line); }
    else { assign(t['light-hc'], names, cellValues(cells[1] || ''), line); assign(t['dark-hc'], names, cellValues(cells[2] || ''), line); }
  }
  return t;
}
function splitLightDark(val) {
  const m = val.match(/^light-dark\(\s*([\s\S]+)\s*\)$/i);
  if (!m) return null;
  const inner = m[1];
  let depth = 0;
  for (let i = 0; i < inner.length; i++) {
    const c = inner[i];
    if (c === '(') depth++;
    else if (c === ')') depth--;
    else if (c === ',' && depth === 0) return [inner.slice(0, i).trim(), inner.slice(i + 1).trim()];
  }
  return null;
}
function readCss(text) {
  const t = { light: {}, dark: {}, 'light-hc': {}, 'dark-hc': {} };
  const clean = text.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const sel = m[1].trim().split('\n').pop().trim();
    const dark = /data-theme=["']?dark|\.dark\b/.test(sel), hc = /data-contrast=["']?more/.test(sel);
    if (!/:root|^\.dark$|^html/.test(sel)) continue;
    if (/data-theme=["']?light/.test(sel) && !hc) continue;
    if (/data-contrast=["']?normal/.test(sel)) continue;
    const key = dark ? (hc ? 'dark-hc' : 'dark') : (hc ? 'light-hc' : 'light');
    for (const d of m[2].matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
      const name = d[1], val = d[2].trim();
      const ld = splitLightDark(val);
      if (ld) {
        if (key === 'light') { t.light[name] = ld[0]; if (!(name in t.dark)) t.dark[name] = ld[1]; }
        else if (key === 'light-hc') { t['light-hc'][name] = ld[0]; if (!(name in t['dark-hc'])) t['dark-hc'][name] = ld[1]; }
        else t[key][name] = ld[1];
      } else t[key][name] = val;
    }
  }
  // giải var()
  for (const key of Object.keys(t)) {
    const base = key.startsWith('dark') ? { ...t.light, ...t.dark } : { ...t.light };
    const all = { ...base, ...(key.endsWith('hc') ? t[key] : {}) };
    for (const [n, v] of Object.entries(t[key])) {
      let val = v, guard = 0;
      while (/^var\(--([a-z0-9-]+)\)$/i.test(val) && guard++ < 10) val = all[val.match(/^var\(--([a-z0-9-]+)\)$/i)[1]] || val;
      t[key][n] = val;
    }
  }
  return t;
}
const text = readFileSync(file, 'utf8');
const loai = extname(file).toLowerCase();
const src = loai === '.css' ? readCss(text) : /^\.html?$/.test(loai) ? readCss([...text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n')) : readMarkdown(text);
const theme = {
  light: { ...src.light },
  dark: { ...src.dark },
  'light-hc': { ...src.light, ...src['light-hc'] },
  'dark-hc': { ...src.dark, ...src['dark-hc'] },
};

// ---------- cặp + ngưỡng theo vai (06 §4) ----------
const BGS = ['bg', 'surface-1', 'surface-2', 'surface-3'];
const R = (san, chuan, hc) => ({ san, chuan, hc });
const T_INK = R(4.5, 7, 11), T_MUTED = R(4.5, 4.5, 7), T_TEXT = R(4.5, 4.5, 7), T_ON = R(4.5, 7, 11), T_UI = R(3, 3, 4.5), T_DATA = R(3, 3, 3);
const PAIRS = [];
const add = (fg, bgs, t, nhom, chiHc = false) => { for (const b of bgs) PAIRS.push({ fg, bg: b, t, nhom, chiHc }); };
add('ink', [...BGS, 'fill', 'surface-1-hover', 'selected'], T_INK, 'chữ');
add('ink-muted', [...BGS, 'fill', 'surface-1-hover', 'selected'], T_MUTED, 'chữ');
// ink-muted đứng trên MỌI nền nó có thể đặt (06 §4): cả nền tint của banner / nhãn / gợi ý (thử thật 27/11: chữ phụ là chỗ trượt AA hay gặp nhất)
add('ink-muted', ['action-tint', 'danger-tint', 'success-tint', 'warning-tint', 'info-tint'], T_MUTED, 'chữ phụ trên tint');
add('action', [...BGS, 'fill'], T_TEXT, 'link / action làm chữ');
add('action', ['selected'], T_UI, 'vạch / ✓ trên selected');
add('link-visited', BGS, T_TEXT, 'link đã mở');
add('action-ink', ['action', 'action-hover'], T_ON, 'chữ trên nút chính');
add('action-tint-ink', ['action-tint'], T_TEXT, 'chữ trên tint');
for (const s of ['danger', 'success', 'warning', 'info']) {
  add(`${s}-ink`, [`${s}-tint`], T_TEXT, 'chữ trên tint');
  add(`${s}-ink`, ['bg', 'surface-1'], T_TEXT, 'chữ trạng thái trơn');
  add(s, ['bg', 'surface-1'], T_UI, 'icon / chấm trạng thái');
}
add('danger-on', ['danger'], T_TEXT, 'chữ trên nút phá huỷ');
add('line-strong', [...BGS, 'fill'], T_UI, 'viền control');
add('focus', [...BGS, 'fill'], T_UI, 'vòng focus');
add('line', BGS, R(0, 0, 3), 'kẻ (chỉ đòi ở hc)', true);
add('inverse-ink', ['inverse-surface'], T_TEXT, 'đảo');
add('inverse-action', ['inverse-surface'], T_TEXT, 'đảo');
for (let i = 1; i <= 8; i++) add(`data-${i}`, ['bg', 'surface-1'], T_DATA, 'dữ liệu');

// ---------- đo ----------
const resolved = {};
const mappedList = [];
for (const th of THEMES) {
  resolved[th] = {};
  for (const [n, v] of Object.entries(theme[th] || {})) {
    const c = resolveColor(v);
    if (!c) continue;
    resolved[th][n] = c;
    if (c.mapped) mappedList.push({ theme: th, token: n, raw: v, C: +c.mappedC?.toFixed(3), hex: hex(c) });
  }
}

function suggestL(th, p, need) {
  // giữ hue, chroma; dò L của fg (rồi bg nếu fg chạm biên) tới khi đạt need + BIEN
  const cols = resolved[th];
  for (const which of ['fg', 'bg']) {
    const name = p[which], c = cols[name];
    if (!c?.oklch) continue;
    const other = cols[which === 'fg' ? p.bg : p.fg];
    const goDark = lum(c.lin) < lum(other.lin);
    for (let k = 1; k <= 200; k++) {
      const L = +(c.oklch[0] + (goDark ? -1 : 1) * k * 0.005).toFixed(3);
      if (L <= 0 || L >= 1) break;
      const cand = resolveColor(`oklch(${L} ${c.oklch[1]} ${c.oklch[2]})`);
      if (ratio(cand, other) >= need + BIEN) return `${name} → oklch(${L} ${c.oklch[1]} ${c.oklch[2]})`;
    }
  }
  return '—';
}

const rows = [];
for (const th of THEMES) {
  const hc = th.endsWith('hc');
  for (const p of PAIRS) {
    if (p.chiHc && !hc) continue;
    const a = resolved[th][p.fg], b = resolved[th][p.bg];
    if (!a || !b) { rows.push({ theme: th, ...p, thieu: !a ? p.fg : p.bg }); continue; }
    const r = ratio(a, b);
    const need = hc ? p.t.hc : p.t.chuan;
    const ok = r >= need && r >= p.t.san;
    rows.push({ theme: th, fg: p.fg, bg: p.bg, nhom: p.nhom, ratio: +r.toFixed(2), need, san: p.t.san, ok, sat: ok && r < need + BIEN, goiY: ok ? undefined : suggestL(th, p, Math.max(need, p.t.san)) });
  }
}

// ---------- màu dữ liệu: mù màu ----------
const CVD = {
  protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
  tritan: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]],
};
const mul = (M, v) => M.map((r) => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
function linToLab(lin) {
  const [r, g, b] = lin;
  const X = (0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047;
  const Y = 0.2126729 * r + 0.7151522 * g + 0.0721750 * b;
  const Z = (0.0193339 * r + 0.1191920 * g + 0.9503041 * b) / 1.08883;
  const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))];
}
function de2000(l1, l2) {
  const [L1, a1, b1] = l1, [L2, a2, b2] = l2;
  const C1 = Math.hypot(a1, b1), C2 = Math.hypot(a2, b2), Cb = (C1 + C2) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cb ** 7 / (Cb ** 7 + 25 ** 7)));
  const a1p = (1 + G) * a1, a2p = (1 + G) * a2;
  const C1p = Math.hypot(a1p, b1), C2p = Math.hypot(a2p, b2);
  const h = (b, a) => { const x = (Math.atan2(b, a) * 180) / Math.PI; return x < 0 ? x + 360 : x; };
  const h1p = h(b1, a1p), h2p = h(b2, a2p);
  const dLp = L2 - L1, dCp = C2p - C1p;
  let dhp = 0;
  if (C1p * C2p !== 0) { dhp = h2p - h1p; if (dhp > 180) dhp -= 360; else if (dhp < -180) dhp += 360; }
  const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin(toRad(dhp / 2));
  const Lbp = (L1 + L2) / 2, Cbp = (C1p + C2p) / 2;
  let hbp = h1p + h2p;
  if (C1p * C2p !== 0) { if (Math.abs(h1p - h2p) > 180) hbp += h1p + h2p < 360 ? 360 : -360; hbp /= 2; }
  const T = 1 - 0.17 * Math.cos(toRad(hbp - 30)) + 0.24 * Math.cos(toRad(2 * hbp)) + 0.32 * Math.cos(toRad(3 * hbp + 6)) - 0.20 * Math.cos(toRad(4 * hbp - 63));
  const dTheta = 30 * Math.exp(-(((hbp - 275) / 25) ** 2));
  const RC = 2 * Math.sqrt(Cbp ** 7 / (Cbp ** 7 + 25 ** 7));
  const SL = 1 + (0.015 * (Lbp - 50) ** 2) / Math.sqrt(20 + (Lbp - 50) ** 2);
  const SC = 1 + 0.045 * Cbp, SH = 1 + 0.015 * Cbp * T;
  const RT = -Math.sin(toRad(2 * dTheta)) * RC;
  return Math.sqrt((dLp / SL) ** 2 + (dCp / SC) ** 2 + (dHp / SH) ** 2 + RT * (dCp / SC) * (dHp / SH));
}
const dataReport = {};
for (const th of ['light', 'dark']) {
  if (!THEMES.includes(th)) continue;
  const names = Array.from({ length: 8 }, (_, i) => `data-${i + 1}`).filter((n) => resolved[th][n]);
  if (names.length < 2) continue;
  const views = { thuong: (x) => x, ...Object.fromEntries(Object.entries(CVD).map(([k, M]) => [k, (x) => clip(mul(M, x))])) };
  const de = {}; // de[view][i][j]
  for (const [v, fn] of Object.entries(views)) {
    const labs = names.map((n) => linToLab(fn(resolved[th][n].lin)));
    de[v] = labs.map((a) => labs.map((b) => de2000(a, b)));
  }
  const minAll = (i, j) => Math.min(...Object.keys(views).map((v) => de[v][i][j]));
  const ke = [];
  for (let i = 0; i + 1 < names.length; i++) {
    const per = Object.fromEntries(Object.keys(views).map((v) => [v, +de[v][i][i + 1].toFixed(1)]));
    ke.push({ cap: `${names[i]}–${names[i + 1]}`, ...per, min: +minAll(i, i + 1).toFixed(1) });
  }
  // số series đầu tiên mà mọi đôi trong đó ≥ DE_DATA ở cả 4 cách nhìn
  let k = 1;
  for (let n = 2; n <= names.length; n++) {
    let ok = true;
    for (let i = 0; i < n && ok; i++) for (let j = i + 1; j < n; j++) if (minAll(i, j) < DE_DATA) { ok = false; break; }
    if (ok) k = n; else break;
  }
  let worst = { d: Infinity };
  for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) {
    for (const v of Object.keys(views)) if (de[v][i][j] < worst.d) worst = { d: de[v][i][j], cap: `${names[i]}–${names[j]}`, view: v };
  }
  const minMatrix = names.map((_, i) => names.map((__, j) => (i === j ? 0 : +minAll(i, j).toFixed(2))));
  dataReport[th] = { ke, kPhanBiet: k, kemNhat: { ...worst, d: +worst.d.toFixed(1) }, names, minMatrix };
}

// ---------- in ----------
// Artifact .html: token ngoài nhóm gốc là phần kit không dùng; thiếu token gốc vẫn là lỗi
const GOC_TOKEN = /^(bg|surface-1|ink|ink-muted|action|action-ink|line-strong|focus|(danger|success|warning)-(ink|tint))$/;
const boQua = /^\.html?$/.test(loai) ? rows.filter((r) => r.thieu && !GOC_TOKEN.test(r.thieu)) : [];
const fails = rows.filter((r) => r.ok === false || r.thieu).filter((r) => !boQua.includes(r));
const TEN = { light: 'Sáng', dark: 'Tối', 'light-hc': 'Sáng-hc', 'dark-hc': 'Tối-hc' };
if (flag('--json')) {
  const colors = Object.fromEntries(Object.entries(resolved).map(([th, cs]) => [th, Object.fromEntries(Object.entries(cs).map(([n, c]) => [n, { raw: c.raw, hex: hex(c) }]))]));
  console.log(JSON.stringify({ file, rows, mapped: mappedList, data: dataReport, nguongDE00: DE_DATA, colors }, null, 2));
} else {
  console.log(`Nguồn: ${file}`);
  console.log(`Đo ${rows.length} cặp ở ${THEMES.map((t) => TEN[t]).join(' · ')} — ngưỡng: Chuẩn (Sáng/Tối), hc (Sáng-hc/Tối-hc), Sàn WCAG luôn kèm.`);
  const ep = mappedList.filter((m) => m.C !== undefined && Math.abs(m.C - +m.raw.match(/oklch\(\s*[\d.]+%?\s+([\d.]+)/)[1]) > 0.005);
  const cat = mappedList.length - ep.length;
  if (cat) console.log(`\n${cat} giá trị hơi ngoài gam sRGB, cắt kênh lệch < JND (ΔEOK 0.02) — không cần sửa.`);
  if (ep.length) {
    console.log(`\nNgoài gam sRGB, trình duyệt sẽ ép chroma (CSS Color 4) — nên ghi lại giá trị trong gam:`);
    for (const m of ep) console.log(`  ${TEN[m.theme]}  ${m.token}  ${m.raw} → chroma ${m.C}  ${m.hex}`);
  }
  if (boQua.length) console.log(`\nTHIẾU (artifact không dùng, không tính): ${[...new Set(boQua.map((r) => r.thieu))].join(', ')}.`);
  for (const th of THEMES) {
    const list = rows.filter((r) => r.theme === th && !boQua.includes(r) && (flag('--tat-ca') || !r.ok || r.sat));
    if (!list.length) continue;
    console.log(`\n${TEN[th]}`);
    for (const r of list) {
      if (r.thieu) { console.log(`  THIẾU  ${r.fg} / ${r.bg}: không có token ${r.thieu}`); continue; }
      const tag = !r.ok ? 'TRƯỢT' : r.sat ? 'sát  ' : 'đạt  ';
      console.log(`  ${tag} ${r.fg.padEnd(16)} / ${r.bg.padEnd(16)} ${r.ratio.toFixed(2).padStart(5)} (cần ${r.need})  ${r.nhom}${r.goiY ? '  gợi ý: ' + r.goiY : ''}`);
    }
  }
  for (const [th, d] of Object.entries(dataReport)) {
    console.log(`\nMàu dữ liệu ${TEN[th]} — ΔE2000 cặp kề (thường / protan / deutan / tritan):`);
    for (const e of d.ke) console.log(`  ${e.cap.padEnd(15)} ${e.thuong} / ${e.protan} / ${e.deutan} / ${e.tritan}  → min ${e.min}${e.min < DE_DATA ? '  < ' + DE_DATA : ''}`);
    console.log(`  ${d.kPhanBiet} series đầu phân biệt từng đôi (ΔE00 ≥ ${DE_DATA}, cả 4 cách nhìn); cặp gần nhất: ${d.kemNhat.cap} ${d.kemNhat.view} ${d.kemNhat.d}.`);
    console.log(d.kPhanBiet >= d.names.length
      ? `  → đủ ${d.names.length} series; vẫn kèm nét / ký hiệu / nhãn trực tiếp (Sàn, 06 §5); > ${d.names.length} → gộp "Khác".`
      : `  → từ series thứ ${d.kPhanBiet + 1} bắt buộc thêm nét / ký hiệu / nhãn trực tiếp (hoặc đổi thứ tự / độ sáng).`);
  }
  const sat = rows.filter((r) => r.sat).length;
  console.log(`\n${fails.length ? fails.length + ' cặp TRƯỢT' + (fails.some((r) => r.thieu) ? ` (trong đó ${fails.filter((r) => r.thieu).length} do thiếu token)` : '') : '0 trượt'} · ${sat} cặp sát ngưỡng (< +${BIEN}) · ${rows.length - boQua.length} cặp.`);
}
process.exit(fails.length ? 1 : 0);
