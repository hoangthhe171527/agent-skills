#!/usr/bin/env node
/**
 * dung-artifact.mjs — ghép thân màn (viết bằng lớp của kit) thành artifact so sánh "đang chạy | đề xuất", và bắt lỗi hay gặp.
 *   node scripts/dung-artifact.mjs <man.html> --ra=<file.html> [--goi=viomni|evovi|<file.css>] [--logo=<file.svg>]
 * Thân màn: dòng đầu  <!-- man: Tên màn | muc: Nặng|Nhẹ|Mới | nguon: file code đã đọc | bo-cuc: việc chính → khối đứng đầu, vì sao -->
 *   rồi các <template id="moi"> (bắt buộc) · "cu" (màn đang chạy) · "giu" (3 <li>, bắt buộc khi có "cu") · "chot" (≤ 3 <li>) · "css" (lớp riêng của màn, đứng sau gói nên ghi đè được).
 * --may=web|app: khung điện thoại 390 × 844 cuộn được, có lớp nổi và kính (references/so-do-may.md); app thêm token + cỡ chữ của uiux-app-mobile. Nhận thêm <template id="js"> (thân hàm (m, $), chạy cho từng máy).
 * Icon viết {{plus}}. Khung file để điền + bảng lớp: references/so-do-kit.md.
 * Exit: 0 đã ghi · 1 có LỖI, không ghi · 2 sai tham số.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SK = join(dirname(fileURLToPath(import.meta.url)), '..'), KIT = join(SK, 'templates', 'kit');
const co = Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => { const i = a.indexOf('='); return i < 0 ? [a.slice(2), true] : [a.slice(2, i), a.slice(i + 1)]; }));
const vao = process.argv.slice(2).find((a) => !a.startsWith('--'));
const thoat = (m) => { console.error(m); process.exit(2); };
if (!vao || !co.ra) thoat('Cách dùng: node scripts/dung-artifact.mjs <man.html> --ra=<file.html> [--goi=viomni|evovi|<file.css>] [--logo=<file.svg>] [--may=web|app]');
if (co.may && !['web', 'app'].includes(co.may)) thoat('--may nhận web (web trên điện thoại) hoặc app (app gốc).');
if (!existsSync(vao)) thoat(`Không thấy file: ${vao}`);

const src = readFileSync(vao, 'utf8').replace(/\r\n/g, '\n');
const phan = (id) => src.match(new RegExp(`<template id="${id}">([\\s\\S]*?)</template>`))?.[1].trim() ?? '';
const meta = Object.fromEntries((src.match(/<!--\s*(man:[^]*?)-->/)?.[1] ?? '').split('|').map((x) => { const i = x.indexOf(':'); return [x.slice(0, i).trim(), x.slice(i + 1).trim()]; }));
const moi = phan('moi'), cu = phan('cu'), giu = phan('giu'), chot = phan('chot'), rieng = phan('css'), js = phan('js');
const loi = [], nhac = [];

// cắt khối có lớp cho trước, hoặc khối mang thuộc tính hidden (đếm thẻ lồng nhau)
function botKhoi(html, lop) {
  const tim = lop === '[hidden]' ? /<(?!input|img|br)([a-z]+)\b[^>]*\shidden(?:="[^"]*")?(?=[\s>])[^>]*>/ : new RegExp(`<([a-z]+)\\b[^>]*class="[^"]*\\b${lop}\\b[^"]*"[^>]*>`);
  for (;;) {
    const m = tim.exec(html); if (!m) return html;
    const re = new RegExp(`<(/?)${m[1]}\\b[^>]*>`, 'g'); re.lastIndex = m.index; let sau = 0, x;
    while ((x = re.exec(html))) { sau += x[1] ? -1 : 1; if (!sau) break; }
    html = html.slice(0, m.index) + (x ? html.slice(re.lastIndex) : '');
  }
}
const dem = (s, re) => (s.match(re) ?? []).length;
const chu = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');

if (!moi) loi.push('Thiếu <template id="moi"> (màn đề xuất).');
if (!meta.man) nhac.push('Thiếu dòng đầu <!-- man: Tên màn | muc: … | nguon: … -->.');
if ((meta['bo-cuc'] ?? '').length < 20) loi.push('Dòng đầu thiếu "bo-cuc:": một câu nêu việc chính của người dùng → khối đứng đầu → vì sao. Bố cục chọn theo luật và sản phẩm này, không theo màn có sẵn.');
if (cu) {
  const n = dem(giu, /<li\b/g), thieu = ['1', '2', '3'].filter((k) => !new RegExp(`data-giu="${k}"`).test(moi));
  if (n !== 3) loi.push(`Vẽ lại màn cũ phải ghi đúng 3 điểm giữ trong <template id="giu"> (đang có ${n}): điều người dùng đang quen hoặc làm nhanh nhờ bản cũ.`);
  if (thieu.length) loi.push(`Điểm giữ ${thieu.join(', ')} chưa thấy trong bản đề xuất: gắn data-giu="${thieu[0]}" lên đúng chỗ. Muốn bỏ một điểm thì đưa vào "chot", không tự bỏ.`);
  if (!meta.nguon) nhac.push('Màn đang chạy chưa ghi nguon: (file code đã đọc).');
}
if (dem(chot, /<li\b/g) > 3) loi.push('"Cần chốt" quá 3 câu.');
const tien = chu(moi).match(/(?<![\p{L}\d.,])\d+(?:[.,]\d+)?\s?(?:tr|triệu|tỷ|tỉ|k)(?![\p{L}\d])/giu); if (tien) loi.push(`Tiền viết rút gọn: ${tien.slice(0, 3).join(' · ')}. Viết đủ số.`);
const emoji = moi.match(/\p{Emoji_Presentation}|\p{Emoji}\uFE0F/gu); if (emoji) loi.push(`Emoji trong màn: ${[...new Set(emoji)].join(' ')}. Dùng icon {{ten}}.`);
const chinh = ['st-loading', 'st-empty', 'st-error', 'st-denied', 'pop', '[hidden]'].reduce(botKhoi, moi).replace(/<dialog[\s\S]*?<\/dialog>/g, '');
const pri = dem(chinh, /class="[^"]*\bbtn\b[^"]*\bpri\b/g); if (pri > 1) loi.push(`${pri} nút chính (btn pri) trên màn có dữ liệu: chỉ giữ 1, các nút còn lại dùng btn.`);
const tt = ['ready', 'loading', 'empty', 'error', 'denied'].filter((s) => !new RegExp(`\\bst-${s}\\b`).test(moi)); if (moi && tt.length) nhac.push(`Đề xuất thiếu trạng thái: ${tt.join(', ')}.`);
if (/style="[^"]*#[0-9a-f]{3,8}/i.test(moi)) nhac.push('Màu hex thô trong style: dùng token var(--…).');

const khungMay = co.may ? readFileSync(join(KIT, 'khung-may.html'), 'utf8') : '';
let css = readFileSync(join(KIT, 'kit.css'), 'utf8') + (co.may === 'app' ? `\n${readFileSync(join(KIT, 'app.css'), 'utf8')}` : ''), sau = '', coToi = true;
// lớp đứng một mình trong CSS → khai báo của nó (dấu phẩy trong :is() không tách bộ chọn)
const lopDon = (s) => new Map([...s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\((?:[^()]|\([^()]*\))*\)/g, (x) => x.replace(/,/g, ' ')).matchAll(/([^{}]+)\{(?=([^{}]*))/g)].flatMap(([, chon, than]) => chon.split(',').map((x) => [/^\s*\.([\w-]+)(?::[\w-]+(?:\([^)]*\))?)*\s*$/.exec(x)?.[1], than.trim()])).filter(([k]) => k).reverse());
// vỏ và khung lớn: dự án được sửa ngay trong màn. Các lớp nhỏ còn lại hay trùng tên tình cờ (.so, .ten, .chon…).
const DUOC_SUA = new Set('app side main top body brand logo crumb panel btn tag strip tabs seg tb phead mh'.split(' ')); // mh: chỉnh biến của khung điện thoại
const cuaKit = lopDon(css + khungMay.replace(/^[\s\S]*?<style>|<\/style>[\s\S]*$/g, '').replace(/\{\{\w+\}\}/g, '')), trung = [...lopDon(rieng).keys()].filter((x) => cuaKit.has(x) && !DUOC_SUA.has(x));
if (trung.length) loi.push(`CSS riêng trùng tên lớp có sẵn của kit: ${trung.map((x) => `.${x} (kit: ${cuaKit.get(x).slice(0, 60)}…)`).join(' · ')}. Khối mới thì đổi tên lớp; cố ý đổi kiểu của kit thì viết trong file gói.`);
if (co.goi) {
  const f = existsSync(join(KIT, 'goi', `${co.goi}.css`)) ? join(KIT, 'goi', `${co.goi}.css`) : resolve(String(co.goi));
  if (!existsSync(f)) thoat(`Không thấy gói màu: ${co.goi}`); const g = readFileSync(f, 'utf8'); sau += `\n${g}`; coToi = /\[data-theme="?dark"?\]/.test(g);
  const nhap = []; sau = sau.replace(/^[ \t]*@import\s+(?:url\([^)]*\)|"[^"]*"|'[^']*')[^;\n]*;[ \t]*\n?/gm, (m) => { nhap.push(m.trim()); return ''; }); css = [...nhap, css].join('\n'); // @import chỉ có hiệu lực ở đầu
}
const coKinh = /class="[^"]*\bkinh\b/.test(moi);
if (co.may) {
  // kính lồng trong kính: đếm thẻ từ thẻ mở của mỗi .kinh tới thẻ đóng của nó
  for (const m of moi.matchAll(/<([a-z]+)\b[^>]*class="[^"]*\bkinh\b[^"]*"[^>]*>/g)) {
    const re = new RegExp(`<(/?)${m[1]}\\b[^>]*>`, 'g'); re.lastIndex = m.index; let sau = 0, x; while ((x = re.exec(moi))) { sau += x[1] ? -1 : 1; if (!sau) break; }
    if (/class="[^"]*\bkinh\b/.test(moi.slice(m.index + m[0].length, x ? x.index : undefined))) { loi.push('Kính nằm trong kính (.kinh lồng .kinh): gom thành một thanh, hoặc đặt hai thanh cạnh nhau.'); break; }
  }
  if (/backdrop-filter/.test(rieng)) nhac.push('Màn tự viết backdrop-filter: dùng lớp .kinh, đã có viền sáng, giảm trong suốt và tương phản cao.');
  if (coKinh && !/class="[^"]*\bnoi\b/.test(moi) && !/sticky/.test(rieng)) nhac.push('Có .kinh nhưng không nằm trong .noi hay thanh dính: kính chỉ dành cho lớp nổi, thẻ và danh sách để nền đặc.');
} else if (js) nhac.push('<template id="js"> chỉ chạy với --may.');
if (rieng) sau += `\n/* riêng màn này */\n${rieng}`;
if (!co.may) css += sau; // khung điện thoại: gói và CSS riêng đứng sau CSS khung
if (/#[0-9a-f]{3,8}\b|\brgba?\(/i.test(rieng)) nhac.push('Màu thô trong <template id="css">: dùng token var(--…).');
if (co.logo && !existsSync(co.logo)) thoat(`Không thấy logo: ${co.logo}`);
const logo = co.logo ? readFileSync(co.logo, 'utf8').replace(/<\?xml[^>]*>|<!--[\s\S]*?-->/g, '').trim() : '';
const kho = JSON.parse(readFileSync(join(KIT, 'icon.json'), 'utf8')), dung = new Set(), la = new Set();
const icon = (s) => s.replace(/\{\{([\w-]+)\}\}/g, (_, t) => { if (!kho[t]) { la.add(t); return ''; } dung.add(t); return `<svg class="i" aria-hidden="true"><use href="#i-${t}"/></svg>`; });
const pane = (id, ten, ghi, than) => than && `<section data-pane="${id}"><div class="kh"><h2>${ten}</h2><span class="phu">${ghi}</span></div><div class="kv"><div class="kf"><div class="screen">${icon(logo ? than.replace(/<span class="logo">[\s\S]*?<\/span>/g, () => `<span class="logo">${logo}</span>`) : than)}<div class="st-thieu">Bản này chưa có trạng thái đang chọn.</div></div></div></div></section>`;
const o = {
  ten: meta.man || 'So sánh màn', css,
  giu: cu && giu ? `<section><h2>Giữ từ bản đang chạy</h2><ol>${giu}</ol></section>` : '',
  chot: chot ? `<section><h2>Cần chốt</h2><ol>${chot}</ol></section>` : '',
  cu: pane('cu', 'Đang chạy', meta.nguon ? `vẽ từ ${meta.nguon}` : '', cu), moi: pane('moi', 'Đề xuất', [meta.muc && `mức sửa: ${meta.muc}`, meta['bo-cuc']].filter(Boolean).join(' · '), moi),
};
o.icons = [...dung].map((t) => `<symbol id="i-${t}" viewBox="0 0 24 24">${kho[t]}</symbol>`).join('');
if (la.size) loi.push(`Không có icon: ${[...la].join(', ')}. Có: ${Object.keys(kho).join(' ')}.`);
for (const x of nhac) console.log(`CẢNH BÁO  ${x}`);
if (loi.length) { for (const x of loi) console.log(`LỖI  ${x}`); process.exit(1); }
const ra = resolve(co.ra); mkdirSync(dirname(ra), { recursive: true });
if (co.may) {
  // token theo từng máy: Sáng và Tối đứng cạnh nhau trên cùng trang
  // (:root đứng một mình thì thêm .mh; "[data-theme] .x" đi theo từng máy; bộ chọn khác giữ nguyên)
  const theoMay = (s) => s.replace(/(?<=^|[\s,}])(?::root)?\[data-theme=(["']?)(dark|light)\1\](?=\s+[^\s,{])/g, '.mh[data-theme="$2"]')
    .replace(/:root\[data-theme=(["']?)(dark|light)\1\](?=\s*[,{])/g, ':root[data-theme="$2"], .mh[data-theme="$2"]').replace(/:root(?=\s*[,{])/g, ':root, .mh');
  const mau = (id, than) => than && `<template id="t-${id}">${icon(logo ? than.replace(/<span class="logo">[\s\S]*?<\/span>/g, () => `<span class="logo">${logo}</span>`) : than)}</template>`;
  const m = { ...o, css: theoMay(css), sau: theoMay(sau), may: co.may, cu: mau('cu', cu), moi: mau('moi', moi), js, toi: String(coToi), lydo: `<section><h2>Bố cục</h2><p>${meta['bo-cuc']}</p></section>` };
  m.icons = [...dung].map((t) => `<symbol id="i-${t}" viewBox="0 0 24 24">${kho[t]}</symbol>`).join('');
  writeFileSync(ra, khungMay.replace(/\{\{(ten|css|sau|may|icons|giu|chot|lydo|cu|moi|js|toi)\}\}/g, (_, k) => m[k]));
  const che = coToi ? 'light,dark' : 'light', lenh = (f, x = ra) => `node "${join(SK, 'scripts', f)}" "${x}"`;
  console.log(`Đã ghi ${ra}\nĐo tương phản: ${lenh('do-tuong-phan.mjs')} --theme ${che}\nChụp kiểm: ${lenh('chup-do/chup-do.mjs', `${ra}?sach=1`)} --kho 390,320 --theme ${che} --out "${join(dirname(ra), 'chup-kiem')}"${coKinh ? `\nĐo chữ trên kính: ${lenh('chup-do/do-kinh.mjs', `${ra}?sach=1`)} --theme ${che}` : ''}`);
  process.exit(0);
}
let khung = readFileSync(join(KIT, 'khung.html'), 'utf8');
if (!coToi) khung = khung // gói không khai chế độ tối: dự án chỉ có Sáng
  .replace(/<script>document\.documentElement\.dataset\.theme = [^\n]*<\/script>/, "<script>document.documentElement.dataset.theme = 'light';</script>")
  .replace(/\n[^\n]*data-set="theme"[^\n]*/, '').replace("theme: ['light', 'dark']", "theme: ['light']").replace('let chon = false', 'let chon = true');
const che = coToi ? 'light,dark' : 'light', lenh = (f, x = ra) => `node "${join(SK, 'scripts', f)}" "${x}"`;
writeFileSync(ra, khung.replace(/\{\{(ten|css|icons|giu|chot|cu|moi)\}\}/g, (_, k) => o[k]));
console.log(`Đã ghi ${ra}\nĐo tương phản: ${lenh('do-tuong-phan.mjs')} --theme ${che}\nChụp kiểm: ${lenh('chup-do/chup-do.mjs', `${ra}?mode=de-xuat&mark=off`)} --kho 1440,390 --theme ${che} --out "${join(dirname(ra), 'chup-kiem')}"`);
