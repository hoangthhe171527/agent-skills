// Đo khung hình khi cuộn từng màn của bản web demo, ở CPU thường và CPU chậm.
// node perf.mjs <webDir> <out.json>
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const [webDir, outFile] = process.argv.slice(2);
const ONLY = new Set(['Hộp thư','Tổng quan','Khách','Chi tiết việc','Dòng thời gian','Tất cả']);
const WEB = 8791, CDP = 9391;
const P = '01900000-0000-7000-8000-00000000';
const routes = [
  ['Hộp thư', '/inbox'], ['Hội thoại', '/inbox/01900000-0000-7000-8000-0000000c0001'],
  ['Tổng quan', '/home'], ['Khách', '/customers'], ['Việc (team)', '/teams'],
  ['Việc của tôi', '/tasks'], ['Chi tiết việc', `/tasks/${P}e001`], ['Bảng kế hoạch', `/plans/${P}b003`],
  ['Dòng thời gian', '/timeline'], ['Thông báo', '/notifications'], ['Sổ chi phí', '/finance/expenses'],
  ['Tổng hợp chi phí', '/finance/summary'], ['Tất cả', '/more'],
];
const types = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.wasm': 'application/wasm', '.png': 'image/png', '.otf': 'font/otf', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(webDir, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(WEB, '127.0.0.1', r));
const prof = path.join(path.dirname(outFile), '.prof-perf');
// Có GPU thật (không --disable-gpu) để blur đi qua GPU như trên máy.
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${CDP}`, '--no-first-run', `--user-data-dir=${prof}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t; for (let i = 0; i < 40; i++) { try { t = await (await fetch(`http://127.0.0.1:${CDP}/json`)).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(t.find((x) => x.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;

await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await send('Page.navigate', { url: `http://127.0.0.1:${WEB}/#/home` });
await sleep(9000);

const recorder = `new Promise(res => { const ts=[]; let stop=false; const f=t=>{ ts.push(t); if(!stop) requestAnimationFrame(f); }; requestAnimationFrame(f); setTimeout(()=>{ stop=true; const d=[]; for(let i=1;i<ts.length;i++) d.push(ts[i]-ts[i-1]); res(d); }, 3200); })`;
const stats = (d) => {
  if (!d || !d.length) return null;
  const s = [...d].sort((a, b) => a - b); const q = (p) => s[Math.min(s.length - 1, Math.floor(p * s.length))];
  return { frames: d.length, fps: +(1000 / (d.reduce((a, b) => a + b, 0) / d.length)).toFixed(1), p50: +q(.5).toFixed(1), p95: +q(.95).toFixed(1), max: +s[s.length - 1].toFixed(1), jank: +(100 * d.filter((x) => x > 33.4).length / d.length).toFixed(1) };
};
const out = [];
for (const hc of [false, true]) {
const rate = 4;
await send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: hc ? 'active' : 'none' }, { name: 'prefers-contrast', value: hc ? 'more' : 'no-preference' }] });
await evalJs('location.reload()'); await sleep(9000);
  await send('Emulation.setCPUThrottlingRate', { rate });
  for (const [name, r] of routes) { if (!ONLY.has(name)) continue;
    await evalJs(`location.hash = '#/home'`); await sleep(800);
    await evalJs(`location.hash = '#${r}'`); await sleep(2500);
    const rec = send('Runtime.evaluate', { expression: recorder, awaitPromise: true, returnByValue: true });
    // Cuộn đều trong 3 giây: 30 lượt lăn chuột, mỗi lượt 60px.
    for (let i = 0; i < 30; i++) {
      await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 195, y: 450, deltaX: 0, deltaY: i < 15 ? 60 : -60 });
      await sleep(100);
    }
    const res = await rec;
    out.push({ blur: hc ? 'tắt (nền đặc)' : 'bật', screen: name, ...stats(res.result?.result?.value) });
    console.log(rate, name, JSON.stringify(out[out.length - 1]));
  }
}
fs.writeFileSync(outFile, JSON.stringify(out, null, 1));
ws.close(); chrome.kill(); server.close();
