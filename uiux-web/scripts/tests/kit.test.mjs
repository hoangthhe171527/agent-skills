// Ca kiểm kit web + luật bố cục đã được người dùng chốt (Đợt 3, 23/12/2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, mkdtempSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';

const GOC = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const doc = (p) => readFileSync(join(GOC, p), 'utf8');
const kb = (p) => statSync(join(GOC, p)).size / 1000;
const md = (d) => readdirSync(join(GOC, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? md(`${d}/${e.name}`) : e.name.endsWith('.md') ? [`${d}/${e.name}`] : []));
const tam = mkdtempSync(join(tmpdir(), 'kit-'));
const dung = (html, ...co) => {
  const vao = join(tam, `m${Math.random().toString(36).slice(2)}.html`), ra = vao.replace('.html', '.ra.html');
  writeFileSync(vao, html);
  const r = spawnSync(process.execPath, [join(GOC, 'scripts/dung-artifact.mjs'), vao, `--ra=${ra}`, ...co], { encoding: 'utf8' });
  return { ma: r.status, chu: r.stdout + r.stderr, html: existsSync(ra) ? readFileSync(ra, 'utf8') : '' };
};
const MAU = ['danh-sach', 'chi-tiet', 'form', 'dashboard'];
const TT = '<div class="st-ready"><button class="btn pri">Tạo đơn</button><p data-giu="1">a</p><p data-giu="2">b</p><p data-giu="3">c</p></div><div class="st-loading">t</div><div class="st-empty">t</div><div class="st-error">t</div><div class="st-denied">t</div>';
const man = ({ moi = TT, cu = '<p>cũ</p>', giu = '<li>a</li><li>b</li><li>c</li>', chot = '<li>q?</li>' } = {}) =>
  `<!-- man: Đơn hàng | muc: Nặng | nguon: src/Orders.tsx | bo-cuc: duyệt đơn chờ → danh sách đứng đầu, vì việc gấp nằm ở đó -->\n${cu ? `<template id="cu">${cu}</template>` : ''}\n${giu ? `<template id="giu">${giu}</template>` : ''}\n<template id="chot">${chot}</template>\n<template id="moi">${moi}</template>`;

/** Người dùng 23/12/2026: "đây chỉ là của VIOMNI, không dùng mẫu cho mọi trang, dự án khác được, cần linh hoạt" · "kể cả viomni cũng không nhất quyết theo màn có sẵn, theo chuẩn rule là được". */
const CHUNG = ['SKILL.md', ...md('references').filter((f) => !f.includes('/goi/'))];
test('bố cục theo luật, không theo màn có sẵn: không chỗ nào bảo chép màn mẫu, kể cả gói Viomni', () => {
  for (const f of ['SKILL.md', ...md('references')]) assert.doesNotMatch(doc(f), /mẫu gần nhất|chép màn mẫu|chép (ra|từ) (file|màn) mẫu|màn mẫu `(danh-sach|chi-tiet|form|dashboard)`|templates\/kit\/mau-/i, f);
  for (const f of CHUNG.filter((x) => !x.endsWith('so-do-kit.md') && !x.endsWith('hoc-chon-loc.md'))) assert.doesNotMatch(doc(f), /tham-khao-viomni|[Bb]ố cục đã duyệt/, f);
  assert.match(doc('references/so-do-kit.md'), /không phải bố cục/i); assert.match(doc('references/goi/viomni.md'), /tham-khao-viomni[^\n]*không bắt buộc|không bắt buộc[^\n]*tham-khao-viomni/i);
  assert.match(doc('references/hoc-chon-loc.md'), /tham khảo/i);
});
test('dự án có kiểu riêng nhất quán thì theo dự án; luật chung không ghim một cách xếp', () => {
  assert.match(doc('SKILL.md'), /kiểu nhất quán[^\n]*theo (kiểu đó|dự án)/i);
  assert.match(doc('references/04-thanh-phan.md'), /Thanh lọc[^|]*một kiểu cho cả sản phẩm/i);
  for (const f of CHUNG) assert.doesNotMatch(doc(f), /luôn xếp theo thứ tự cố định|table-card-toolbar/, f);
});
test('lệnh ghép bắt nêu lý do bố cục, và nhận CSS riêng của màn', () => {
  const r = dung(man().replace(/ \| bo-cuc: [^|]*?(?= -->)/, '')); assert.equal(r.ma, 1); assert.match(r.chu, /bo-cuc/); assert.equal(r.html, '');
  const c = dung(man().replace('<template id="moi">', '<template id="css">.lich-tuan { display: grid; }</template>\n<template id="moi">'), '--goi=evovi');
  assert.equal(c.ma, 0, c.chu); assert.ok(c.html.indexOf('.lich-tuan') > c.html.indexOf('oklch(0.465'), 'CSS của màn phải đứng sau gói để ghi đè được'); assert.match(c.html, /duyệt đơn[^<]*việc gấp/);
});
test('khối kit không khoá số cột: dải số 3 hay 5 ô, chia cột tuỳ màn, vỏ không sidebar', () => {
  const css = doc('templates/kit/kit.css');
  assert.doesNotMatch(css, /\.(strip|bon)\s*\{[^}]*repeat\(4/); assert.match(css, /\.cot\s*\{[^}]*var\(--cot/); assert.match(css, /\.app:not\(:has\(> \.side\)\)/);
});
test('số và tên riêng của Evovi chỉ nằm trong gói Evovi', () => {
  for (const f of md('references').filter((x) => !x.includes('/goi/') && !x.endsWith('00-duong-doc.md'))) assert.doesNotMatch(doc(f), /evovi|`72px`|`204px`|72 \+ 204/i, f);
  assert.match(doc('references/goi/evovi.md'), /204/);
});
test('kit không phá luật người dùng đã góp ý: vạch màu trái, nút chuyển đoạn tô đặc, thanh cuộn dày', () => {
  const css = doc('templates/kit/kit.css') + doc('templates/kit/khung.html');
  assert.doesNotMatch(css, /border-left(-width)?:\s*[2-9]px/);
  assert.doesNotMatch(css, /\.seg[^{]*\[aria-pressed="true"\][^{]*\{[^}]*background:\s*var\(--action\)/);
  assert.match(css, /::-webkit-scrollbar\s*\{\s*width:\s*4px/);
});
test('4 màn tham khảo ghép sạch, đủ trạng thái, không gọi mạng ngoài', () => {
  for (const m of MAU) for (const goi of [[], ['--goi=viomni'], ['--goi=evovi']]) {
    const r = dung(doc(`templates/kit/tham-khao-viomni/${m}.html`), ...goi);
    assert.equal(r.ma, 0, `${m} ${goi}: ${r.chu}`);
    assert.doesNotMatch(r.chu, /CẢNH BÁO/, `${m}: ${r.chu}`);
    assert.doesNotMatch(r.html, /(src|href)="https?:|@import|url\(https?:/, m);
    assert.doesNotMatch(r.html, /\{\{/, `${m} còn dấu ghép`);
  }
});
test('vẽ lại màn cũ: bắt buộc 3 điểm giữ, mỗi điểm thấy được trong bản đề xuất', () => {
  assert.equal(dung(man()).ma, 0, dung(man()).chu);
  for (const [ten, o] of [['thiếu mục giữ', { giu: '' }], ['chỉ 2 điểm', { giu: '<li>a</li><li>b</li>' }], ['không đánh dấu trong đề xuất', { moi: TT.replace(' data-giu="3"', '') }]]) {
    const r = dung(man(o)); assert.equal(r.ma, 1, ten); assert.match(r.chu, /giữ/i, ten); assert.equal(r.html, '', `${ten}: không được ghi file`);
  }
  assert.equal(dung(man({ cu: '', giu: '' })).ma, 0, 'trang mới không cần mục giữ');
});
test('bắt lỗi hay gặp trước khi gửi duyệt', () => {
  const chen = (x) => man({ moi: TT.replace('</button>', `</button>${x}`) });
  for (const [ten, x] of [['tiền rút gọn', '<td>12,5tr</td>'], ['tiền rút gọn', '<b>3.2 tỷ</b>'], ['emoji', '<b>🚀 Nhanh</b>'], ['nhiều nút chính', '<button class="btn pri">Lưu</button>'], ['quá 3 câu', null]]) {
    const r = x ? dung(chen(x)) : dung(man({ chot: '<li>1</li><li>2</li><li>3</li><li>4</li>' }));
    assert.equal(r.ma, 1, `${ten}: ${x}`);
  }
  assert.equal(dung(chen('<td>12.500.000 ₫</td><td>Trạm 5 · 3 trang · kho Tr. An</td>')).ma, 0, 'không báo nhầm');
  assert.match(dung(man({ moi: TT.replace('<div class="st-error">t</div>', '') })).chu, /CẢNH BÁO.*error/);
  assert.match(dung(chen('{{khong-co-icon}}')).chu, /icon/);
});
test('agent đọc ít: chỉ cần bảng tra kit (≤ 6 KB, có sẵn khung file để điền), không phải mở màn nào', () => {
  assert.ok(kb('references/so-do-kit.md') <= 6, String(kb('references/so-do-kit.md')));
  const khung = doc('references/so-do-kit.md').match(/```html\n([\s\S]*?)```/)?.[1] ?? '';
  for (const t of ['<!-- man:', 'bo-cuc:', 'id="css"', 'id="cu"', 'id="giu"', 'id="chot"', 'id="moi"', 'st-ready', 'st-loading', 'st-empty', 'st-error', 'st-denied']) assert.ok(khung.includes(t), t);
  for (const f of ['SKILL.md', ...md('references')]) assert.doesNotMatch(doc(f), /web-so-sanh\.html/, f);
  assert.match(doc('references/00-duong-doc.md'), /so-do-kit\.md/);
});
test('quy trình có bước giữ điểm mạnh bản cũ', () => {
  for (const f of ['SKILL.md', 'references/12-quy-trinh.md']) assert.match(doc(f), /3 điểm bản cũ/i, f);
});
/** Token thật của sản phẩm Viomni (omni-flow/src/styles.css): viền ô nhập đạt 3.15:1 trên thẻ trắng, nơi ô nhập nằm; không tự đổi màu sản phẩm. */
const NGOAI_LE = { viomni: ['light line-strong/bg', 'light line-strong/surface-3', 'light data-3/bg'] };
test('tương phản kit: 3 bảng màu đạt Sàn WCAG ở Sáng và Tối, đo thẳng từ artifact .html', () => {
  for (const goi of ['', 'viomni', 'evovi']) {
    const f = join(tam, `tp-${goi}.html`); spawnSync(process.execPath, [join(GOC, 'scripts/dung-artifact.mjs'), join(GOC, 'templates/kit/tham-khao-viomni/dashboard.html'), `--ra=${f}`, ...(goi ? [`--goi=${goi}`] : [])]);
    const { rows } = JSON.parse(spawnSync(process.execPath, [join(GOC, 'scripts/do-tuong-phan.mjs'), f, '--theme', 'light,dark', '--json'], { encoding: 'utf8' }).stdout), do_ = rows.filter((r) => !r.thieu);
    assert.ok(do_.length > 100, `${goi}: chỉ đo được ${do_.length} cặp`);
    assert.deepEqual(do_.filter((r) => r.ratio < r.san).map((r) => `${r.theme} ${r.fg}/${r.bg}`).sort(), [...(NGOAI_LE[goi] ?? [])].sort(), goi || 'trung tính');
  }
});
test('gói màu dự án: có khuôn để chép, @import phông được đưa lên đầu, bảng tra đủ để không phải đọc kit.css', () => {
  const khuon = doc('templates/kit/goi/_mau.css'), tra = doc('references/so-do-kit.md'), f = join(tam, 'goi.css'), ra = join(tam, 'goi.html');
  assert.ok(khuon.length < 2000); assert.match(khuon, /data-theme="dark"/);
  for (const t of ['--bg', '--ink-muted', '--line-strong', '--action-ink', '--link', '--focus', '--danger-tint', '--warning-ink', '--font', '--radius-m']) assert.equal(khuon.split(`${t}:`).length - 1 >= 1, true, t);
  assert.match(tra, /_mau\.css/); for (const i of Object.keys(JSON.parse(doc('templates/kit/icon.json')))) assert.ok(tra.includes(i), `icon ${i} chưa có trong bảng tra`);
  writeFileSync(f, `@import url("https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600&display=swap");\n${khuon}`);
  const r = spawnSync(process.execPath, [join(GOC, 'scripts/dung-artifact.mjs'), join(GOC, 'templates/kit/tham-khao-viomni/form.html'), `--ra=${ra}`, `--goi=${f}`], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr); assert.match(readFileSync(ra, 'utf8'), /<style>\s*@import url\("https:\/\/fonts\.googleapis\.com\/css2\?family=Be\+Vietnam\+Pro:wght@400;600&display=swap"\);/);
});
test('lớp kit dùng trong bảng tra và màn mẫu đều có trong kit.css', () => {
  const css = doc('templates/kit/kit.css') + doc('templates/kit/khung.html'), thieu = new Set();
  for (const m of MAU) for (const [, c] of doc(`templates/kit/tham-khao-viomni/${m}.html`).split('<template id="moi">')[1].matchAll(/class="([^"]+)"/g)) for (const x of c.split(/\s+/)) if (!css.includes(`.${x}`)) thieu.add(`${m}: ${x}`);
  assert.deepEqual([...thieu], []);
});
test('do-tuong-phan với artifact: token kit không dùng thì ghi gọn, không tính là trượt; thiếu token gốc thì vẫn báo lỗi', () => {
  const chay = (f) => spawnSync(process.execPath, [join(GOC, 'scripts/do-tuong-phan.mjs'), f, '--theme', 'light,dark'], { encoding: 'utf8' });
  const f = join(tam, 'ev.html'); spawnSync(process.execPath, [join(GOC, 'scripts/dung-artifact.mjs'), join(GOC, 'templates/kit/tham-khao-viomni/form.html'), `--ra=${f}`, '--goi=evovi']);
  const a = chay(f); assert.equal(a.status, 0, a.stdout.slice(-300)); assert.match(a.stdout, /0 trượt/); assert.ok((a.stdout.match(/THIẾU/g) ?? []).length <= 1);
  const g = join(tam, 'rong.html'); writeFileSync(g, '<style>:root{--mau:#fff}</style>'); assert.equal(chay(g).status, 1);
});
test('hộp xác nhận có sẵn trong kit, mở được không cần viết CSS hay script', () => {
  const css = doc('templates/kit/kit.css'), tra = doc('references/so-do-kit.md');
  assert.match(css, /\.hoi\s*\{/); assert.match(css, /\.hoi::backdrop/); assert.match(css, /\.btn\.xoa\s*\{/);
  assert.match(tra, /class="hoi"[^`]*popover[^`]*role="dialog"/); assert.match(tra, /popovertarget=/); assert.match(tra, /btn xoa/);
});
/** Thử thật 23/12 (trung tâm nhạc, menu ngang, chỉ có chế độ sáng): agent đặt lớp `.so` cho "sổ điểm danh", trúng `.so` ô đếm của kit
 *  (cao 32px, display: grid) → khối bẹp, đè nhau, và hai khối `hidden` cũng hiện ra. */
test('CSS riêng của màn trùng tên lớp kit thì chặn; sửa vỏ, khung, nút theo dự án thì cho', () => {
  const voi = (css) => dung(man().replace('<template id="moi">', `<template id="css">${css}</template>\n<template id="moi">`));
  const r = voi('.so{padding:0}\n@media(max-width:600px){.ten , .buoi{gap:4px}}'); assert.equal(r.ma, 1, r.chu); assert.match(r.chu, /\.so\b[^\n]*height: 32px/); assert.match(r.chu, /\.ten\b/); assert.match(r.chu, /đổi tên|file gói/);
  const d = voi('.app{display:block} .panel,.the-b{border:0} .btn{min-height:44px} .strip a{color:inherit} .panel .so{color:inherit} .so-dd{padding:0}'); assert.equal(d.ma, 0, d.chu);
});
test('phần tử hidden luôn ẩn, và nút chính trong khối hidden không tính', () => {
  assert.match(doc('templates/kit/kit.css'), /\[hidden\]\s*\{\s*display:\s*none\s*!important/);
  const an = '<section class="panel" hidden><input type="hidden"><button class="btn pri">Lưu</button></section>';
  assert.equal(dung(man({ moi: TT.replace('</button>', `</button>${an}`) })).ma, 0);
  assert.equal(dung(man({ moi: TT.replace('</button>', `</button>${an.replace(' hidden>', '>')}`) })).ma, 1, 'khối đang hiện thì vẫn chặn');
});
test('menu ngang là lựa chọn có sẵn, không phải tự viết CSS', () => {
  const css = doc('templates/kit/kit.css'); assert.match(css, /\.top \.nav\s*\{[^}]*display:\s*flex/); assert.match(css, /\.top:has\(> \.nav\)/);
  assert.match(doc('references/so-do-kit.md'), /[Mm]enu ngang[^|\n]*`nav`[^|\n]*`top`/); assert.match(css, /\.strip a/);
});
test('gói không có khối dark = dự án chỉ có chế độ sáng: không vẽ nút Tối, lệnh đo và chụp chỉ chạy Sáng', () => {
  const g = join(tam, 'sang.css'); writeFileSync(g, ':root { --action: #B4432B; }');
  const s = dung(man(), `--goi=${g}`); assert.equal(s.ma, 0, s.chu); assert.doesNotMatch(s.html, /data-v="dark"/); assert.match(s.chu, /chup-do\.mjs[^\n]*--theme light(\s|$)/); assert.match(s.chu, /do-tuong-phan\.mjs[^\n]*--theme light(\s|$)/);
  assert.match(s.chu, /chup-do\.mjs[^\n]*--out "[^"]*chup-kiem"/, 'ảnh chụp nằm cạnh artifact, không rơi vào repo');
  const h = dung(man(), '--goi=viomni'); assert.match(h.html, /data-v="dark"/); assert.match(h.chu, /chup-do\.mjs[^\n]*--theme light,dark/); assert.match(h.chu, /do-tuong-phan\.mjs[^\n]*--theme light,dark/);
  assert.match(doc('references/so-do-kit.md'), /chưa có chế độ tối/);
});
