#!/usr/bin/env node
// uiux-web / do-kinh — đo chữ và icon trên thanh kính (backdrop-filter) ở MỌI vị trí cuộn. chup-do chỉ thấy một vị trí nên bỏ sót.
//
//   node do-kinh.mjs <file.html | url> [--theme light,dark] [--kho 390] [--nac 32] [--out DIR] [--phien phien.json] [--json]
//
// Cách đo: cuộn xuống đáy rồi đi lên từng nấc (thanh thu gọn mở lại như người dùng cuộn thật), ẩn chữ trên kính, chụp nền kính,
// so màu chữ với 2% điểm ảnh xấu nhất sau mỗi nhãn. Chữ ≥ 4.5:1, chữ lớn và icon ≥ 3:1.
// Artifact ghép bằng --may có hai lớp kính: "mờ" (Safari, iPhone thấy) và "bẻ cong" (Chrome, Edge thấy) → đo cả hai.
// Exit: 0 đạt hoặc trang không có kính · 1 có nhãn trượt, hoặc mọi lớp kính đang ẩn nên không đo được · 2 sai tham số / không mở được Chrome.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { Browser, sleep } from './lib/cdp.mjs';
import { docPhien, moTab, choXong } from './lib/phien.mjs';

const args = process.argv.slice(2);
const flag = (n, def) => { const i = args.indexOf('--' + n); if (i === -1) return def; const v = args[i + 1]; args.splice(i, 2); return v; };
const asJson = args.includes('--json'); if (asJson) args.splice(args.indexOf('--json'), 1);
const themes = flag('theme', 'light,dark').split(',').map((s) => s.trim()).filter((s) => s === 'light' || s === 'dark');
const kho = Number(flag('kho', '390')), nac = Math.max(8, Number(flag('nac', '32'))), out = flag('out', ''), phien = docPhien(flag('phien', null)), target = args[0];
if (!target || target.startsWith('--') || !themes.length || !kho) { console.error('dùng: node do-kinh.mjs <file.html | url> [--theme light,dark] [--kho 390] [--nac 32] [--out DIR] [--phien phien.json] [--json]'); process.exit(2); }
let goc = target;
if (!/^https?:\/\//.test(target)) { const [tep, tv] = target.split(/\?(.*)/s); if (!existsSync(tep)) { console.error('Không có file: ' + resolve(tep)); process.exit(2); } goc = pathToFileURL(resolve(tep)).href + (tv ? '?' + tv : ''); }
if (out) mkdirSync(resolve(out), { recursive: true });
const voi = (u, k, v) => { const x = new URL(u); x.searchParams.set(k, v); return x.href; };

/** Trong trang: đánh dấu kính, ghi màu + cỡ từng nhãn rồi ẩn chữ; trả số kính, chiều cao cuộn. */
function chuanBi() {
  const hien = (e) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width >= 24 && r.height >= 24 && c.visibility === 'visible' && +c.opacity > 0.05; };
  const lop = [...document.querySelectorAll('body *')].filter((e) => /blur|url/.test(getComputedStyle(e).backdropFilter || '')), kinh = lop.filter(hien);
  const cuonDuoc = [...document.querySelectorAll('body *')].filter((e) => /auto|scroll/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 20 && e.clientHeight > innerHeight * 0.4 && !kinh.some((k) => k.contains(e))).sort((a, b) => b.clientHeight * b.clientWidth - a.clientHeight * a.clientWidth)[0];
  const S = (window.__kinh = { nhan: [], sc: cuonDuoc || document.scrollingElement });
  for (const k of kinh) for (const e of [k, ...k.querySelectorAll('*')]) {
    const c = getComputedStyle(e), svg = e.tagName.toLowerCase() === 'svg', chu = [...e.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim());
    if (e.parentElement?.closest('svg') || (!svg && !chu) || e.closest('option, .sr-only, :disabled, [aria-disabled="true"]')) continue;
    const px = parseFloat(c.fontSize), nut = e.closest('a, button, label, [role]') || e;
    S.nhan.push({ e, k, svg, mau: c.color, san: svg || px >= 24 || (px >= 18.66 && +c.fontWeight >= 700) ? 3 : 4.5, ten: ((svg ? 'icon ' : '') + (nut.getAttribute('aria-label') || nut.innerText || nut.textContent || '')).trim().replace(/\s+/g, ' ').slice(0, 30) });
  }
  // ẩn chữ, icon và chấm nhỏ (huy hiệu nằm trên icon, không phải nền của icon); giữ viên nền của mục đang chọn
  kinh.forEach((k) => { k.dataset.doKinh = ''; for (const e of k.querySelectorAll('*')) { const r = e.getBoundingClientRect(); if (r.width <= 16 && r.height <= 16 && getComputedStyle(e).backgroundColor !== 'rgba(0, 0, 0, 0)' && !e.textContent.trim()) e.style.setProperty('visibility', 'hidden', 'important'); for (const p of ['::before', '::after']) { const c = getComputedStyle(e, p); if (c.content !== 'none' && parseFloat(c.width) <= 16 && parseFloat(c.height) <= 16) e.classList.add('do-kinh-an' + (p === '::after' ? '-a' : '-b')); } } });
  const st = document.createElement('style'); st.textContent = '[data-do-kinh], [data-do-kinh] * { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; caret-color: transparent !important; } [data-do-kinh] :is(svg, hr), [data-do-kinh] ::placeholder { visibility: hidden !important; opacity: 0 !important; } .do-kinh-an-a::after, .do-kinh-an-b::before { display: none !important; }'; document.head.append(st);
  return { an: lop.length - kinh.length, kinh: kinh.length, nhan: S.nhan.length, max: S.sc.scrollHeight - S.sc.clientHeight, beCong: kinh.some((k) => /url/.test(getComputedStyle(k).backdropFilter)) };
}
/** Trong trang: giải ảnh nền kính, tính tỷ lệ xấu nhất (phân vị 2%) sau từng nhãn. */
async function tinh({ anh, o }) {
  const im = await createImageBitmap(new Blob([Uint8Array.from(atob(anh), (x) => x.charCodeAt(0))], { type: 'image/png' })), cv = new OffscreenCanvas(im.width, im.height), c = cv.getContext('2d', { willReadFrequently: true }); c.drawImage(im, 0, 0);
  const kenh = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), sang = (r, g, b) => 0.2126 * kenh(r) + 0.7152 * kenh(g) + 0.0722 * kenh(b);
  const doi = (m) => { const x = new OffscreenCanvas(1, 1).getContext('2d'); x.fillStyle = m; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data]; };
  return o.map((n) => {
    const x = Math.max(0, Math.floor(n.x)), y = Math.max(0, Math.floor(n.y)), w = Math.min(im.width - x, Math.ceil(n.w)), h = Math.min(im.height - y, Math.ceil(n.h)); if (w < 2 || h < 2) return null;
    const d = c.getImageData(x, y, w, h).data, L = sang(...doi(n.mau)), ds = []; for (let i = 0; i < d.length; i += 4) { const l = sang(d[i], d[i + 1], d[i + 2]); ds.push([(Math.max(l, L) + 0.05) / (Math.min(l, L) + 0.05), i]); }
    ds.sort((a, b) => a[0] - b[0]); const [tyLe, i] = ds[Math.floor(ds.length * 0.02)]; return { ten: n.ten, san: n.san, tyLe, nen: `rgb(${d[i]}, ${d[i + 1]}, ${d[i + 2]})` };
  });
}

async function mot(browser, theme, kieu) {
  let u = goc; if (kieu) u = voi(u, 'thau', kieu === 'mờ' ? '0' : '1');
  const H = kho < 600 ? 844 : 900, p = await moTab(browser, { width: kho, height: H, mobile: kho < 600, colorScheme: theme }, phien); await p.goto(u, { settleMs: 500 }); await choXong(p, { choMs: 8000 });
  const cb = await p.eval(chuanBi); if (!cb.kinh || !cb.nhan) { await p.close(); return { theme, kieu, kinh: cb.kinh, nhan: 0, viTri: 0, xauNhat: [], ...cb }; }
  await p.eval(() => { const s = window.__kinh.sc; s.scrollTop = s.scrollHeight; }); await sleep(450); await p.eval(() => { window.__kinh.sc.scrollTop -= 10; }); await sleep(700); // thanh thu gọn mở lại, kính bẻ cong vẽ lại
  const buoc = Math.max(12, Math.ceil(cb.max / nac)), kq = new Map(); let viTri = 0;
  for (let y = Math.max(0, cb.max - 20); ; y = Math.max(0, y - buoc)) {
    const v = await p.eval((y) => new Promise((ok) => { const S = window.__kinh; S.sc.scrollTop = y; requestAnimationFrame(() => requestAnimationFrame(() => {
      const o = S.nhan.map((n, i) => { const r = n.svg ? n.e.getBoundingClientRect() : (() => { const g = document.createRange(); g.selectNodeContents(n.e); return g.getBoundingClientRect(); })(), k = n.k.getBoundingClientRect(), x = Math.max(r.left, k.left), t = Math.max(r.top, k.top); return { i, ten: n.ten, mau: n.mau, san: n.san, x, y: t, w: Math.min(r.right, k.right, innerWidth) - x, h: Math.min(r.bottom, k.bottom, innerHeight) - t, op: +getComputedStyle(n.e).opacity }; }).filter((n) => n.w >= 4 && n.h >= 4 && n.op > 0.3);
      if (!o.length) return ok(null); const l = Math.floor(Math.min(...o.map((n) => n.x))), t = Math.floor(Math.min(...o.map((n) => n.y))); ok({ o: o.map((n) => ({ ...n, x: n.x - l, y: n.y - t })), clip: { x: l, y: t, width: Math.ceil(Math.max(...o.map((n) => n.x + n.w))) - l, height: Math.ceil(Math.max(...o.map((n) => n.y + n.h))) - t } });
    })); }), y);
    if (v) { await sleep(30); const anh = await p.screenshot({ format: 'png', clip: v.clip }), r = await p.eval(tinh, { anh, o: v.o }); viTri++; r.forEach((x) => { if (x && x.tyLe < (kq.get(x.ten)?.tyLe ?? 99)) kq.set(x.ten, { nhan: x.ten, tyLe: Math.round(x.tyLe * 100) / 100, san: x.san, nen: x.nen, cuon: Math.round(y) }); }); }
    if (y <= 0) break;
  }
  const ds = [...kq.values()].sort((a, b) => a.tyLe / a.san - b.tyLe / b.san), hong = ds.filter((x) => x.tyLe < x.san);
  if (out) for (const x of hong.slice(0, 2)) { await p.eval((y) => { window.__kinh.sc.scrollTop = y; }, x.cuon); await sleep(80); writeFileSync(join(resolve(out), `kinh-${theme}${kieu ? '-' + (kieu === 'mờ' ? 'mo' : 'cong') : ''}-${x.cuon}.png`), Buffer.from(await p.screenshot({ format: 'png' }), 'base64')); }
  await p.close(); return { theme, kieu, kinh: cb.kinh, nhan: kq.size, viTri, hong: hong.length, xauNhat: ds.slice(0, 5), beCong: cb.beCong };
}

let browser; try { browser = await Browser.launch({ width: kho, height: 900 }); } catch (e) { console.error('Không mở được Chrome: ' + e.message); process.exit(2); }
const luot = [];
try {
  // mỗi giao diện một tab, chạy cùng lúc
  luot.push(...(await Promise.all(themes.map(async (t) => {
    const dau = await mot(browser, t, ''); // như trình duyệt đang thấy
    if (!dau.beCong) return [dau]; dau.kieu = 'bẻ cong'; return [dau, await mot(browser, t, 'mờ')];
  }))).flat());
} finally { await browser.close(); }
const an = luot.some((x) => !x.kinh && x.an), hong = luot.reduce((s, x) => s + (x.hong || 0), 0);
if (asJson) console.log(JSON.stringify({ url: target, kho, luot, hong, khongDo: an }));
else {
  for (const x of luot) {
    if (!x.kinh && x.an) { console.log(`${x.theme}: KHÔNG ĐO ĐƯỢC, cả ${x.an} lớp kính đang ẩn. Trang bị trắng, hoặc kính nằm trong lớp chưa mở (thêm tham số mở nó, vd &tam=<tên>).`); continue; }
    if (!x.nhan) { console.log(`${x.theme}: ${x.kinh ? 'có kính nhưng không có chữ hay icon trên đó' : 'không thấy lớp kính nào (backdrop-filter)'}.`); continue; }
    console.log(`${x.theme}${x.kieu ? ` · kính ${x.kieu}` : ''}: ${x.nhan} nhãn × ${x.viTri} vị trí cuộn, ${x.hong ? `${x.hong} TRƯỢT` : 'đạt hết'}`);
    for (const n of (x.hong ? x.xauNhat.filter((y) => y.tyLe < y.san) : x.xauNhat.slice(0, 1))) console.log(`  ${n.tyLe < n.san ? 'TRƯỢT ' : 'thấp nhất'} "${n.nhan}" ${n.tyLe}:1 (sàn ${n.san}) trên ${n.nen}, cuộn ${n.cuon}px`);
  }
  if (hong) console.log('Sửa: tăng độ đục --kinh-nen từng 4% (trần 65%), giảm bão hoà ở nền tối, hoặc thêm mép mờ dưới thanh. Không đổi màu chữ theo từng vị trí.');
}
process.exit(hong || an ? 1 : 0);
