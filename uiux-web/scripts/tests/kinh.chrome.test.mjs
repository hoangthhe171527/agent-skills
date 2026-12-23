// Cần Chrome. Lệnh đo chữ trên kính + hai báo nhầm đã gặp 23/12/2026 (chữ trôi dưới kính, lớp phủ độ đục 0).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';

const GOC = join(dirname(fileURLToPath(import.meta.url)), '..', '..'), FX = join(GOC, 'scripts/tests/fixtures/chup-do/kinh.html'), tam = mkdtempSync(join(tmpdir(), 'kinh-'));
const chay = (f, ...a) => new Promise((ok) => { const p = spawn(process.execPath, [join(GOC, 'scripts/chup-do', f), ...a]); let s = ''; p.stdout.on('data', (d) => (s += d)); p.stderr.on('data', (d) => (s += d)); p.on('close', (ma) => ok({ ma, chu: s })); });
const json = (s) => { try { return JSON.parse(s.slice(s.indexOf('{'))); } catch { return {}; } };

test('do-kinh: kính đọc được thì đạt; kính quá trong thì FAIL, nêu nhãn và vị trí cuộn', { concurrency: true }, async () => {
  const [tot, te] = await Promise.all([chay('do-kinh.mjs', FX, '--theme', 'light', '--json'), chay('do-kinh.mjs', `${FX}?te`, '--theme', 'light', '--json')]);
  assert.equal(tot.ma, 0, tot.chu.slice(0, 400)); assert.ok(json(tot.chu).luot?.[0].viTri >= 10, 'đo ở nhiều vị trí cuộn');
  assert.equal(te.ma, 1, te.chu.slice(0, 400)); const x = json(te.chu).luot[0].xauNhat[0]; assert.match(x.nhan, /Trang chủ|Đơn hàng|Khách/); assert.ok(x.tyLe < 3, String(x.tyLe)); assert.ok(x.cuon > 0);
});
test('chup-do: nội dung trôi dưới kính và lớp phủ đang ẩn không phải lỗi che chữ; nhắc chạy do-kinh', async () => {
  const r = json((await chay('chup-do.mjs', FX, '--kho', '390', '--theme', 'light', '--out', join(tam, 'a'), '--json')).chu), ids = r.findings.map((x) => x.id);
  assert.ok(!ids.includes('chu-chong'), JSON.stringify(r.findings.find((x) => x.id === 'chu-chong'))); assert.ok(!ids.includes('covered-text'), JSON.stringify(r.findings.find((x) => x.id === 'covered-text')));
  assert.match(r.findings.find((x) => x.id === 'co-kinh')?.fix ?? '', /do-kinh\.mjs/);
});
test('khung máy: thanh nổi đứng yên khi cuộn, thanh thu gọn theo hướng cuộn, màn trần không tràn, kính đạt', async () => {
  const vao = join(tam, 'm.html'), ra = join(tam, 'm.ra.html');
  writeFileSync(vao, `<!-- man: Hôm nay | muc: Mới | bo-cuc: điểm danh buổi đang dạy → buổi đó đứng đầu, vì làm mỗi ngày -->
<template id="css">.hn-tab{display:flex;justify-content:space-around;height:62px;align-items:center;font-size:12px}.hn-d{height:120px;margin:0 16px 12px;padding:16px;background:var(--ink);color:var(--bg);font-size:20px}</template>
<template id="moi"><div class="noi duoi"><nav class="hn-tab kinh" aria-label="Chính"><a href="#">Hôm nay</a><a href="#">Lịch</a></nav></div><div class="st-ready"><h1>Hôm nay</h1>${'<div class="hn-d">Buổi học</div>'.repeat(9)}</div><div class="st-loading">t</div><div class="st-empty">t</div><div class="st-error">t</div><div class="st-denied">t</div></template>`);
  const g = spawnSync(process.execPath, [join(GOC, 'scripts/dung-artifact.mjs'), vao, `--ra=${ra}`, '--may=app'], { encoding: 'utf8' }); assert.equal(g.status, 0, g.stdout + g.stderr); assert.ok(existsSync(ra));
  const [k, c] = await Promise.all([chay('do-kinh.mjs', `${ra}?sach=1`, '--json'), chay('chup-do.mjs', `${ra}?sach=1`, '--kho', '390,320', '--theme', 'light,dark', '--out', join(tam, 'b'), '--json')]);
  const kj = json(k.chu); assert.equal(k.ma, 0, k.chu.slice(0, 600)); assert.deepEqual([...new Set(kj.luot.map((x) => x.theme))].sort(), ['dark', 'light']); assert.ok(kj.luot.every((x) => x.nhan >= 2 && x.viTri >= 10), JSON.stringify(kj.luot));
  assert.deepEqual(json(c.chu).findings.filter((x) => x.level === 'FAIL').map((x) => `${x.id} ${x.message}`), []);
  assert.ok(!json(c.chu).findings.some((x) => ['cuon-hai-lop', 'khong-theo-he-thong'].includes(x.id)), 'màn trần chỉ cuộn một lớp, theo Sáng / Tối của máy');
});
test('trang trắng hoặc có lớp kính mà không đo được thì phải FAIL, không báo sạch', async () => {
  const f = join(tam, 'trang.html'); writeFileSync(f, '<!DOCTYPE html><html lang="vi"><title>x</title><body style="background:#fff"><main style="display:none"><h1>Đơn</h1><nav class="kinh" style="backdrop-filter:blur(8px)">Đơn hàng</nav></main></body></html>');
  const [c, k] = await Promise.all([chay('chup-do.mjs', f, '--kho', '390', '--theme', 'light', '--out', join(tam, 'c'), '--json'), chay('do-kinh.mjs', f, '--theme', 'light')]);
  assert.ok(json(c.chu).findings.some((x) => x.id === 'trang-trong' && x.level === 'FAIL'), c.chu.slice(0, 300)); assert.equal(k.ma, 1, k.chu); assert.match(k.chu, /không đo được/i);
});
test('chữ lớn trôi dưới viên đang chọn (nền mờ nằm trong thanh kính) không phải covered-text', async () => {
  const f = join(tam, 'vien.html'); writeFileSync(f, readFileSync(FX, 'utf8').replace('<a href="#a">', '<a href="#a" style="background:rgba(0,0,0,.1);width:200px">').replace('<section class="khoi">Dòng đầu</section>', '<section class="khoi" style="height:640px"></section><b style="display:block;font-size:30px;line-height:36px;padding-left:24px">10:30 Chị Hạnh</b>'));
  const r = json((await chay('chup-do.mjs', f, '--kho', '390', '--theme', 'light', '--out', join(tam, 'd'), '--json')).chu); assert.deepEqual(r.findings.filter((x) => x.id === 'covered-text').map((x) => x.message), []);
});
test('ban-phim nhận file như các lệnh khác; khung máy đi Tab sạch, thanh trên tới trước nội dung', async () => {
  const vao = join(tam, 'p.html'), ra = join(tam, 'p.ra.html');
  writeFileSync(vao, `<!-- man: Hôm nay | muc: Mới | bo-cuc: điểm danh buổi đang dạy → buổi đó đứng đầu, vì làm mỗi ngày -->
<template id="moi"><div class="st-ready"><h1>Hôm nay</h1><button class="btn">Điểm danh</button>${'<p style="height:120px">Buổi</p>'.repeat(9)}</div><div class="noi tren"><button class="kinh" aria-label="Tìm">T</button></div><div class="st-loading">t</div><div class="st-empty">t</div><div class="st-error">t</div><div class="st-denied">t</div></template>`);
  const g = spawnSync(process.execPath, [join(GOC, 'scripts/dung-artifact.mjs'), vao, `--ra=${ra}`, '--may=app'], { encoding: 'utf8' }); assert.equal(g.status, 0, g.stdout);
  const r = await chay('ban-phim.mjs', `${ra}?sach=1`, '--kho', '390', '--tab', '4', '--anh', '0', '--out', join(tam, 'e')); assert.equal(r.ma, 0, r.chu.slice(0, 900)); assert.ok(r.chu.indexOf('Tìm') < r.chu.indexOf('Điểm danh'), r.chu.slice(0, 900));
});
