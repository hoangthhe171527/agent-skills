// Ca kiểm khung điện thoại cuộn được + lớp kính (23/12/2026, người dùng duyệt "Đưa vào skill" sau bản thử Tổng quan Liquid Glass).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';

const GOC = join(dirname(fileURLToPath(import.meta.url)), '..', '..'), APP = join(GOC, '..', 'uiux-app-mobile'), tam = mkdtempSync(join(tmpdir(), 'may-'));
const doc = (p, g = GOC) => (existsSync(join(g, p)) ? readFileSync(join(g, p), 'utf8') : '');
const TT = '<div class="noi duoi"><nav class="thanh kinh"><a href="#">Tổng quan</a></nav></div><div class="st-ready"><button class="btn pri">Tạo đơn</button><p data-giu="1">a</p><p data-giu="2">b</p><p data-giu="3">c</p></div><div class="st-loading">t</div><div class="st-empty">t</div><div class="st-error">t</div><div class="st-denied">t</div>';
const man = ({ moi = TT, cu = '', css = '' } = {}) => `<!-- man: Hôm nay | muc: Mới | nguon: a.dart | bo-cuc: điểm danh buổi đang dạy → buổi đó đứng đầu, vì làm mỗi ngày -->\n${css && `<template id="css">${css}</template>`}\n${cu && `<template id="cu">${cu}</template><template id="giu"><li>a</li><li>b</li><li>c</li></template>`}\n<template id="chot"><li>q?</li></template>\n<template id="moi">${moi}</template>`;
const dung = (html, ...co) => {
  const vao = join(tam, `m${Math.random().toString(36).slice(2)}.html`), ra = vao.replace('.html', '.ra.html'); writeFileSync(vao, html);
  const r = spawnSync(process.execPath, [join(GOC, 'scripts/dung-artifact.mjs'), vao, `--ra=${ra}`, ...co], { encoding: 'utf8' });
  return { ma: r.status, chu: r.stdout + r.stderr, html: existsSync(ra) ? readFileSync(ra, 'utf8') : '', ra };
};

test('--may=web|app ghép ra khung điện thoại: vùng cuộn riêng, thanh nổi, mép mờ; không gọi mạng ngoài', () => {
  for (const loai of ['web', 'app']) {
    const r = dung(man(), `--may=${loai}`); assert.equal(r.ma, 0, r.chu);
    assert.match(r.html, /class="mh"/); assert.match(r.html, /class="cuon\b/); assert.match(r.html, /<template id="t-moi">/); assert.doesNotMatch(r.html, /\{\{/);
    assert.doesNotMatch(r.html, /(src|href)="https?:|url\(https?:/); assert.doesNotMatch(r.html, /data-v="1440"/, 'không lẫn khung so sánh máy tính');
  }
  assert.equal(dung(man(), '--may=tivi').ma, 2);
  assert.doesNotMatch(dung(man()).html, /class="mh"/, 'không có cờ thì giữ khung cũ');
});
test('màu theo từng máy: Sáng và Tối đứng cạnh nhau được, và đo tương phản đọc được token', () => {
  for (const loai of ['web', 'app']) {
    const r = dung(man(), `--may=${loai}`); assert.match(r.html, /\.mh\[data-theme="dark"\]/); assert.match(r.html, /:root, \.mh/);
    const k = JSON.parse(spawnSync(process.execPath, [join(GOC, 'scripts/do-tuong-phan.mjs'), r.ra, '--theme', 'light,dark', '--json'], { encoding: 'utf8' }).stdout).rows.filter((x) => !x.thieu);
    assert.ok(k.length > 80, `${loai}: ${k.length} cặp`); assert.deepEqual(k.filter((x) => x.ratio < x.san).map((x) => `${x.theme} ${x.fg}/${x.bg} ${x.ratio}`), [], loai);
  }
});
test('màn đang có: hai máy đang chạy | đề xuất; vẫn bắt đủ 3 điểm giữ, tiền rút gọn, bo-cuc', () => {
  const r = dung(man({ cu: '<p>cũ</p>' }), '--may=app'); assert.equal(r.ma, 0, r.chu); assert.match(r.html, /<template id="t-cu">/); assert.match(r.html, /Giữ từ bản đang chạy/);
  assert.equal(dung(man({ cu: '<p>cũ</p>', moi: TT.replace(' data-giu="3"', '') }), '--may=app').ma, 1);
  assert.equal(dung(man({ moi: TT.replace('Tạo đơn', 'Thu 12,5tr') }), '--may=app').ma, 1);
});
test('kính: chặn kính chồng kính; tự viết backdrop-filter thì nhắc dùng lớp .kinh', () => {
  const r = dung(man({ moi: TT.replace('<a href="#">', '<a class="nut kinh" href="#">') }), '--may=app'); assert.equal(r.ma, 1, r.chu); assert.match(r.chu, /kính.*kính/i);
  const h = dung(man({ moi: `<div class="noi tren"><button class="kinh">A</button></div>${TT}` }), '--may=app'); assert.equal(h.ma, 0, `hai thanh kính cạnh nhau thì được: ${h.chu}`);
  assert.match(dung(man({ css: '.x{backdrop-filter:blur(4px)}' }), '--may=app').chu, /CẢNH BÁO[^\n]*\.kinh/);
});
test('lệnh in ra đo đúng màn trần, và có lệnh đo chữ trên kính khi màn dùng kính', () => {
  const r = dung(man(), '--may=app'); assert.match(r.chu, /chup-do\.mjs[^\n]*\?sach=1[^\n]*--kho 390,320/); assert.match(r.chu, /do-kinh\.mjs/);
  assert.doesNotMatch(dung(man({ moi: TT.replace(' kinh', '') }), '--may=app').chu, /do-kinh\.mjs/);
});
test('lớp kính có đủ lối lùi: giảm trong suốt, tương phản cao, và số đo trong luật khớp CSS', () => {
  const k = doc('templates/kit/khung-may.html'), l = doc('references/06-mau-token.md').split('## 8c')[1]?.split('\n## ')[0] ?? '';
  assert.match(k, /prefers-reduced-transparency/); assert.match(k, /prefers-contrast: more/); assert.match(k, /-webkit-backdrop-filter/);
  const nen = k.match(/--kinh-nen:[^;]*?([\d.]+)%/)?.[1]; assert.ok(nen >= 45 && nen <= 65, `nền kính ${nen}%`);
  assert.match(l, /do-kinh\.mjs/); assert.match(l, /50–60%/); assert.doesNotMatch(l, /nền 60–80%/, 'số cũ làm kính đục, không còn thấy nền trôi bên dưới');
  if (existsSync(APP)) assert.doesNotMatch(doc('references/09-hieu-nang.md', APP), /nền 60–80%/);
});
test('hai skill dùng chung một nguồn; agent đọc một bảng ≤ 4,5 KB, không phải mở khung', () => {
  assert.ok(existsSync(join(GOC, 'references/so-do-may.md'))); assert.ok(statSync(join(GOC, 'references/so-do-may.md')).size <= 4500);
  const b = doc('references/so-do-may.md'); for (const t of ['--may=app', '--may=web', 'class="noi', 'kinh', 'data-cuon', 'data-xuong', 'do-kinh.mjs', 'bo-cuc']) assert.ok(b.includes(t), t);
  assert.match(b, /không phải bố cục/i); assert.match(doc('references/00-duong-doc.md'), /so-do-may\.md/);
  if (existsSync(APP)) { assert.match(doc('references/12-quy-trinh.md', APP), /so-do-may\.md/); assert.match(doc('references/00-duong-doc.md', APP), /so-do-may\.md/); }
});
test('CSS riêng của màn: chỉnh được khung bằng .mh, :is() không bị tưởng là trùng tên, đứng sau khung nên thắng khi ngang bậc', () => {
  const r = dung(man({ css: '.mh{--day:90px}.dm-a{color:var(--ink)}.mh :is(.st-ready, .st-loading) .dm-a{gap:4px}' }), '--may=app'); assert.equal(r.ma, 0, r.chu);
  assert.ok(r.html.indexOf('--day:90px') > r.html.indexOf('--kinh-nen'), 'CSS riêng phải nằm sau CSS khung');
});
test('viết lại :root cho từng máy không làm hỏng bộ chọn dài (từng làm trắng cả trang)', () => {
  const r = dung(man({ css: ':root:not([data-state="ready"]) .dm-so{display:none}:root[data-theme="dark"] .dm-b{color:var(--ink)}' }), '--may=app'), css = r.html.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/\/\*[\s\S]*?\*\//g, '');
  assert.match(css, /(^|[}\s]):root:not\(\[data-state="ready"\]\) \.dm-so\{/); assert.doesNotMatch(css, /:root, \.mh:not/); assert.match(css, /\.mh\[data-theme="dark"\] \.dm-b\{/);
  assert.doesNotMatch(css, /:root\[data-theme="dark"\], \.mh\[data-theme="dark"\] [^{,\s]/, 'phần đuôi của bộ chọn phải đi cùng cả hai vế, nếu không gốc trang nhận nhầm kiểu của thành phần con');
});
test('bảng tra khung đủ để không phải mở mã nguồn: logo, tham số địa chỉ, nơi gắn trạng thái', () => {
  const s = doc('references/so-do-may.md'); for (const x of ['class="logo"', '?sach=1&state=', 'y=', 'chu=2', 'data-state']) assert.ok(s.includes(x), x);
});
