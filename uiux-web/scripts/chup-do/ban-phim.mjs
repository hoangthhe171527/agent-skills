#!/usr/bin/env node
// uiux-web / ban-phim — đi trang bằng phím Tab thật (CDP), ghi thứ tự focus, tên truy cập, vòng focus có thấy không,
// focus có bị header / thanh dính che không. Dùng cho lượt C (bàn phím + trình đọc màn hình) của 11 §4 — máy chỉ đo
// phần đo được; nghe tên / vai trò bằng trình đọc thật vẫn là việc của người chấm.
//
//   node ban-phim.mjs <url | file.html> [--phien phien.json] [--kho 1440] [--tab 40] [--out DIR] [--anh 4] [--json]
//
// Ra: bảng các bước Tab + report-ban-phim.json + ảnh focus-NN.jpg (--anh bước đầu tiên có vòng focus, rải đều).
// Exit: 0 không lỗi Sàn · 1 có lỗi Sàn (focus không thấy / bị che / bẫy focus / phần tử không tên) · 2 sai tham số.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { Browser, sleep } from './lib/cdp.mjs';
import { docPhien, moTab, choXong } from './lib/phien.mjs';

const args = process.argv.slice(2);
const flag = (n, def) => { const i = args.indexOf('--' + n); if (i === -1) return def; const v = args[i + 1]; args.splice(i, 2); return v; };
const has = (n) => { const i = args.indexOf('--' + n); if (i === -1) return false; args.splice(i, 1); return true; };
const phienFile = flag('phien', null);
const kho = Number(flag('kho', '1440'));
const soTab = Number(flag('tab', '40'));
const outDir = resolve(flag('out', '.uiux-web/ban-phim'));
const soAnh = Number(flag('anh', '4'));
const asJson = has('json');
const choHet = flag('cho-het', '.animate-pulse,[aria-busy=true]');
const choMs = Number(flag('cho-ms', '20000'));
let url = args[0];
if (url && !/^https?:\/\//.test(url)) { const [tep, tv] = url.split(/\?(.*)/s); if (existsSync(tep)) url = pathToFileURL(resolve(tep)).href + (tv ? '?' + tv : ''); }
if (!url || !/^(https?|file):\/\//.test(url)) { console.error('dùng: node ban-phim.mjs <url | file.html> [--phien f] [--kho 1440] [--tab 40] [--out DIR]'); process.exit(2); }
const phien = docPhien(phienFile);
const H = { 1440: 900, 1280: 800, 768: 1024, 390: 844 }[kho] || 900;
mkdirSync(outDir, { recursive: true });

// đo phần tử đang focus (chạy trong trang)
const PROBE = `(() => {
  const el = document.activeElement; if (!el || el === document.body) return { tag: 'body' };
  const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
  const name = (el.getAttribute('aria-label') || (el.getAttribute('aria-labelledby') || '').split(' ').map((id) => document.getElementById(id)?.textContent || '').join(' ') || el.labels?.[0]?.textContent || el.getAttribute('alt') || (/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) ? '' : el.innerText) || el.getAttribute('title') || el.getAttribute('placeholder') || el.value || '').trim().replace(/\\s+/g, ' ');
  const ow = cs.outlineStyle !== 'none' ? parseFloat(cs.outlineWidth) : 0;
  // so với lúc không focus: bóng / viền có sẵn lúc nghỉ không phải vòng focus (thử thật 27/11)
  const focusSig = cs.outlineStyle + cs.outlineWidth + cs.outlineColor + '|' + cs.boxShadow + '|' + cs.borderColor + '|' + cs.backgroundColor;
  el.blur(); const cr = getComputedStyle(el); const restSig = cr.outlineStyle + cr.outlineWidth + cr.outlineColor + '|' + cr.boxShadow + '|' + cr.borderColor + '|' + cr.backgroundColor;
  try { el.focus({ focusVisible: true, preventScroll: true }); } catch { el.focus(); }
  const ring = focusSig !== restSig && (ow > 0 || cs.boxShadow !== 'none' || cs.borderColor !== cr.borderColor);
  // vòng bị khung cha overflow cắt (thử thật 27/11: tab gạch chân trong khung overflow-x-auto — máy cũ báo 'vòng ✓')
  let vongCat = false;
  if (ring) { const e = (ow ? Math.max(0, ow + (parseFloat(cs.outlineOffset) || 0)) : 0) + (cs.boxShadow !== 'none' && !/inset/.test(cs.boxShadow) ? 3 : 0); for (let q = el.parentElement; q && q !== document.body; q = q.parentElement) { const qc = getComputedStyle(q); if (qc.overflowX !== 'visible' || qc.overflowY !== 'visible') { const qr = q.getBoundingClientRect(); vongCat = r.top - e < qr.top - 1 || r.bottom + e > qr.bottom + 1 || r.left - e < qr.left - 1 || r.right + e > qr.right + 1; break; } } }
  // WCAG 2.5.3 nhãn trong tên: aria-label phải chứa chữ nhìn thấy
  const seen = (el.innerText || '').trim().replace(/\\s+/g, ' ');
  const al = (el.getAttribute('aria-label') || '').trim();
  // chỉ áp cho nút / link có nhãn là chữ; ô chọn (combobox / listbox / select) hiện GIÁ TRỊ, không phải nhãn → bỏ;
  // từ viết tắt avatar (≤ 3 chữ hoa) không tính là nhãn (thử thật 27/11)
  const coGiaTri = /^(combobox|listbox|spinbutton|slider|textbox|searchbox|region|group|dialog)$/.test(el.getAttribute('role') || '') || /^(SELECT|INPUT|TEXTAREA)$/.test(el.tagName) || el.hasAttribute('aria-haspopup') && /listbox/.test(el.getAttribute('aria-haspopup'));
  const tuGoc = (el.innerText || '').split(/[^\\p{L}\\d]+/u).filter((w) => w.length >= 2 && !/^[\\p{Lu}\\d]{1,3}$/u.test(w));
  const lechTen = al && !coGiaTri && tuGoc.length && tuGoc.some((w) => !al.toLowerCase().includes(w.toLowerCase())) ? seen.slice(0, 30) : '';
  // vòng nằm trên phần tử con / cha bọc (focus-within) cũng tính
  let ringNear = ring;
  if (!ringNear) for (const p of [el.parentElement, el.parentElement?.parentElement]) { if (!p) continue; const pc = getComputedStyle(p); if ((pc.outlineStyle !== 'none' && parseFloat(pc.outlineWidth) > 0) || (pc.boxShadow !== 'none' && /focus/.test(p.className))) { ringNear = true; break; } }
  // bị che: điểm giữa phần tử bị một phần tử dính (fixed / sticky) khác phủ lên
  let che = '';
  const cx = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), cy = Math.min(innerHeight - 1, Math.max(0, r.top + Math.min(r.height / 2, 8)));
  const hit = document.elementFromPoint(cx, cy);
  if (hit && hit !== el && !el.contains(hit) && !hit.contains(el)) { for (let p = hit; p && p !== document.body; p = p.parentElement) { const pp = getComputedStyle(p).position; if (pp === 'fixed' || pp === 'sticky') { che = p.tagName.toLowerCase() + (p.getAttribute('role') ? '[' + p.getAttribute('role') + ']' : ''); break; } } }
  const ngoai = r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth;
  const trongAn = !!el.closest('[aria-hidden="true"]');
  return { tag: el.tagName.toLowerCase(), role: el.getAttribute('role') || '', name: name.slice(0, 50), x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height),
    outline: ow ? cs.outlineWidth + ' ' + cs.outlineStyle : '', shadow: cs.boxShadow !== 'none', ring: ringNear, mongVong: ow > 0 && ow < 2, vongCat, lechTen, che, ngoai, trongAn, id: el.id || '', sig: el.tagName + '|' + name.slice(0, 30) + '|' + Math.round(r.left) + ',' + Math.round(r.top) };
})()`;

let browser; try { browser = await Browser.launch({ width: kho, height: H }); } catch (e) { console.error('Không mở được Chrome: ' + e.message); process.exit(2); }
const steps = []; const imgs = []; let tabDuong = [];
try {
  const p = await moTab(browser, { width: kho, height: H, mobile: false }, phien);
  await p.goto(url, { timeoutMs: 30000, settleMs: 300 });
  // thử thật 27/11: chờ cố định 6 s không đủ — Tab chạy khi menu / dữ liệu còn đang dựng, thứ tự focus sai
  const waited = await choXong(p, { choHet, choMs }); if (waited === 'het-gio') console.error('CẢNH BÁO: trang chưa tải xong sau ' + choMs + ' ms — thứ tự focus có thể sai.');
  await sleep(500);
  tabDuong = await p.eval(`([...document.querySelectorAll('[tabindex]')].filter((e) => Number(e.getAttribute('tabindex')) > 0).slice(0, 5).map((e) => e.tagName.toLowerCase() + '[tabindex="' + e.getAttribute('tabindex') + '"]'))`).catch(() => []);
  const key = async (k, code, vk, shift) => {
    await p.send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code, windowsVirtualKeyCode: vk, modifiers: shift ? 8 : 0 });
    await p.send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, windowsVirtualKeyCode: vk, modifiers: shift ? 8 : 0 });
  };
  const every = Math.max(1, Math.floor(soTab / Math.max(1, soAnh)));
  for (let i = 1; i <= soTab; i++) {
    await key('Tab', 'Tab', 9); await sleep(120);
    const s = await p.eval(PROBE).catch(() => ({ tag: '?' }));
    s.i = i; steps.push(s);
    if (imgs.length < soAnh && (i === 1 || i % every === 0) && s.tag !== 'body') { const f = join(outDir, `focus-${String(i).padStart(2, '0')}.jpg`); await p.screenshot({ path: f, quality: 80 }); imgs.push(f); }
  }
  // Shift+Tab một bước phải quay về phần tử trước đó
  await key('Tab', 'Tab', 9, true); await sleep(120);
  const back = await p.eval(PROBE).catch(() => ({}));
  steps.back = back;
} finally { await browser.close(); }

// đánh giá
const loi = [];
const real = steps.filter((s) => s.tag && s.tag !== 'body' && s.tag !== '?');
const khongVong = real.filter((s) => !s.ring);
const mong = real.filter((s) => s.mongVong);
const biChe = real.filter((s) => s.che);
const khongTen = real.filter((s) => !s.name && !['input', 'select', 'textarea'].includes(s.tag));
const sigs = real.map((s) => s.sig);
const lap = sigs.length > 6 && new Set(sigs.slice(-6)).size <= 2; // kẹt trong 1–2 phần tử
if (khongVong.length) loi.push({ muc: 'San', id: 'focus-khong-thay', n: khongVong.length, mau: khongVong.slice(0, 5).map((s) => `#${s.i} ${s.tag}${s.role ? '[' + s.role + ']' : ''} "${s.name}"`), luat: 'WCAG 2.4.7 · 09' });
if (biChe.length) loi.push({ muc: 'San', id: 'focus-bi-che', n: biChe.length, mau: biChe.slice(0, 5).map((s) => `#${s.i} "${s.name}" dưới ${s.che}`), luat: 'WCAG 2.4.11 · scroll-padding (09)' });
if (khongTen.length) loi.push({ muc: 'San', id: 'khong-ten', n: khongTen.length, mau: khongTen.slice(0, 5).map((s) => `#${s.i} ${s.tag}${s.role ? '[' + s.role + ']' : ''} ${s.w}x${s.h}`), luat: 'WCAG 4.1.2 · 09' });
const lech = real.filter((s) => s.lechTen);
if (lech.length) loi.push({ muc: 'San', id: 'nhan-khong-trong-ten', n: lech.length, mau: lech.slice(0, 5).map((s) => `#${s.i} tên "${s.name}" ≠ chữ thấy "${s.lechTen}"`), luat: 'WCAG 2.5.3 Label in Name · 09' });
const anFocus = real.filter((s) => s.trongAn);
if (anFocus.length) loi.push({ muc: 'San', id: 'focus-trong-an', n: anFocus.length, mau: anFocus.slice(0, 5).map((s) => `#${s.i} ${s.tag} "${s.name}" trong [aria-hidden="true"]`), luat: 'WCAG 2.4.3 / 4.1.2 · thiếu inert (09 §6)' });
if (tabDuong.length) loi.push({ muc: 'San', id: 'tabindex-duong', n: tabDuong.length, mau: tabDuong, luat: 'WCAG 2.4.3 · cấm tabindex dương (09 §1)' });
if (lap) loi.push({ muc: 'San', id: 'bay-focus', n: 1, mau: [sigs.slice(-3).join(' → ')], luat: 'WCAG 2.1.2' });
const cat = real.filter((s) => s.vongCat);
if (cat.length) loi.push({ muc: 'Chuan', id: 'vong-bi-cat', n: cat.length, mau: cat.slice(0, 5).map((s) => `#${s.i} "${s.name}"`), luat: 'vòng focus bị khung overflow cắt — mở ảnh focus kiểm; cắt gần hết = 2.4.7 (Sàn)' });
if (mong.length) loi.push({ muc: 'Chuan', id: 'vong-mong', n: mong.length, mau: mong.slice(0, 3).map((s) => `#${s.i} "${s.name}" ${s.outline}`), luat: 'vòng ≥ 2px (09)' });
const report = { url, kho, at: new Date().toISOString(), steps, shiftTab: steps.back, loi, anh: imgs };
writeFileSync(join(outDir, 'report-ban-phim.json'), JSON.stringify(report, null, 1));
if (asJson) { console.log(JSON.stringify(report, null, 1)); } else {
  console.log(`UIUX-WEB · BÀN PHÍM   ${url}   ${kho}px · ${soTab} lần Tab`);
  for (const s of steps) console.log(`  ${String(s.i).padStart(2)} ${(s.tag + (s.role ? '[' + s.role + ']' : '')).padEnd(18)} ${(s.name || '(không tên)').padEnd(36).slice(0, 36)} ${s.ring ? 'vòng ✓' : 'VÒNG ✗'}${s.outline ? ' ' + s.outline : s.shadow ? ' shadow' : ''}${s.vongCat ? ' · VÒNG BỊ CẮT' : ''}${s.lechTen ? ' · TÊN≠CHỮ "' + s.lechTen + '"' : ''}${s.che ? ' · CHE bởi ' + s.che : ''}${s.ngoai ? ' · ngoài màn' : ''}`);
  console.log(`  Shift+Tab → ${steps.back?.tag} "${steps.back?.name || ''}"`);
  console.log('');
  if (!loi.length) console.log('KẾT QUẢ: không thấy lỗi đo được — vẫn phải nghe bằng trình đọc màn hình (tên, vai trò, trạng thái).');
  for (const l of loi) console.log(`[${l.muc}] ${l.id} ×${l.n} (${l.luat}): ${l.mau.join('; ')}`);
  console.log(`ảnh: ${imgs.join(', ')}`);
}
process.exit(loi.some((l) => l.muc === 'San') ? 1 : 0);
