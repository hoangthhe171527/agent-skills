// node check-touch.mjs <file.html> [port]
// Mở trang bằng Chrome headless qua CDP và đo trong mỗi khung máy (.scr):
//  - "dinh": hai khối anh em liên tiếp (có nền/viền/bóng) cách nhau < 6px theo chiều dọc, hoặc < 4px theo chiều ngang khi cùng hàng
//  - "chong": hai khối như vậy chồng lên nhau (không tính phần tử absolute/fixed cố ý)
//  - "cat": phần tử chữ bị tràn (scrollWidth > clientWidth) trong khi overflow ẩn
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
const file = path.resolve(process.argv[2]);
const port = +(process.argv[3] || 9351);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const prof = path.join(path.dirname(file), '.prof-check-' + port);
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${port}`, '--no-first-run', `--user-data-dir=${prof}`, 'about:blank'], { stdio: 'ignore' });
let t; for (let i = 0; i < 40; i++) { try { t = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(t.find((x) => x.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'file:///' + file.replace(/\\/g, '/') });
await sleep(4000);
const js = `(() => {
  const out = [];
  const boxed = (el) => { const s = getComputedStyle(el); if (s.display === 'none' || s.visibility === 'hidden') return false;
    if (s.position === 'absolute' || s.position === 'fixed') return false;
    const bg = s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent';
    const bd = parseFloat(s.borderTopWidth) > 0 && parseFloat(s.borderLeftWidth) > 0 && s.borderTopStyle !== 'none' && !s.borderTopColor.endsWith(', 0)');
    const sh = s.boxShadow !== 'none'; const img = s.backgroundImage !== 'none';
    return bg || bd || sh || img; };
  const name = (el) => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).join('.') : '') ;
  const txt = (el) => (el.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 28);
  document.querySelectorAll('.scr').forEach((scr) => {
    const pair = scr.closest('.pair'); const sec = pair ? pair.id : '?';
    scr.querySelectorAll('*').forEach((parent) => {
      const kids = [...parent.children].filter((k) => k.getBoundingClientRect().height > 0 && boxed(k));
      for (let i = 0; i + 1 < kids.length; i++) {
        const a = kids[i].getBoundingClientRect(), b = kids[i + 1].getBoundingClientRect();
        const sameRow = Math.abs(a.top - b.top) < 4 && b.left >= a.left;
        if (sameRow) { const gx = b.left - a.right; if (gx < 4) out.push({ sec, kind: gx < -0.5 ? 'chong' : 'dinh', axis: 'ngang', gap: +gx.toFixed(1), a: name(kids[i]), b: name(kids[i + 1]), ta: txt(kids[i]), tb: txt(kids[i + 1]) }); }
        else { const hx = Math.min(a.right, b.right) - Math.max(a.left, b.left); if (hx > 10) { const gy = b.top - a.bottom; if (gy < 6) out.push({ sec, kind: gy < -0.5 ? 'chong' : 'dinh', axis: 'doc', gap: +gy.toFixed(1), a: name(kids[i]), b: name(kids[i + 1]), ta: txt(kids[i]), tb: txt(kids[i + 1]) }); } }
      }
    });
    scr.querySelectorAll('*').forEach((el) => { const s = getComputedStyle(el);
      if (el.children.length === 0 && (el.innerText || '').trim() && el.scrollWidth > el.clientWidth + 1 && (s.overflow === 'hidden' || s.overflowX === 'hidden' || s.textOverflow === 'ellipsis'))
        out.push({ sec, kind: 'cat', a: name(el), ta: txt(el) }); });
  });
  return JSON.stringify(out);
})()`;
const r = await send('Runtime.evaluate', { expression: js, returnByValue: true });
const rows = JSON.parse(r.result.result.value);
const bySec = {};
for (const x of rows) (bySec[x.sec] ??= []).push(x);
console.log(path.basename(file), 'tổng', rows.length);
for (const [s, xs] of Object.entries(bySec)) {
  console.log('##', s, xs.length);
  for (const x of xs.slice(0, 12)) console.log('  ', x.kind, x.axis || '', x.gap ?? '', x.a, '|', x.ta, x.b ? '→ ' + x.b + ' | ' + x.tb : '');
}
ws.close(); chrome.kill();
