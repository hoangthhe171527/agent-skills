// Chụp màn THẬT của bản web demo (DEMO_MODE) qua Chrome headless + CDP, khung 390×844 @2x.
// node shoot-screens.mjs <webDir> <outDir> [tên,tên | kịch-bản.json]
// Biến môi trường WEB_PORT / CDP_PORT để chạy song song. Kịch bản JSON: xem SKILL.md.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const [webDir, outDir, onlyArg] = process.argv.slice(2);
const WEB = +(process.env.WEB_PORT || 8765), CDP = +(process.env.CDP_PORT || 9333);
const only = onlyArg ? new Set(onlyArg.split(',')) : null;
const P = '01900000-0000-7000-8000-00000000';
const C = '01900000-0000-7000-8000-0000000c0001';
const routes = [
  ['home', '/home'], ['inbox', '/inbox'], ['thread', `/inbox/${C}`], ['thread-info', `/inbox/${C}/info`],
  ['customers', '/customers'], ['customer-new', '/customers/new'],
  ['opportunities', '/opportunities'], ['opportunity-new', '/opportunities/new'],
  ['tasks', '/tasks'], ['task-new', '/tasks/new'], ['task-search', '/tasks/search'],
  ['task-detail', `/tasks/${P}e001`], ['timeline', '/timeline'], ['teams', '/teams'],
  ['plan-board', `/plans/${P}b003`], ['plan-fields', `/plans/${P}b003/fields`],
  ['team', '/team'], ['notifications', '/notifications'], ['channels', '/channels'],
  ['finance-expenses', '/finance/expenses'], ['finance-summary', '/finance/summary'],
  ['more', '/more'], ['settings-account', '/settings/account'], ['settings-permissions', '/settings/permissions'],
  ['settings-notifications', '/settings/notifications'], ['settings-background', '/settings/background'],
];

const types = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.wasm': 'application/wasm', '.css': 'text/css', '.png': 'image/png', '.otf': 'font/otf', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const f = path.join(webDir, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(WEB, '127.0.0.1', r));
fs.mkdirSync(outDir, { recursive: true });

const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', `--remote-debugging-port=${CDP}`, '--hide-scrollbars', '--no-first-run',
  `--user-data-dir=${path.join(outDir, '.profile')}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 40; i++) { try { targets = await (await fetch(`http://127.0.0.1:${CDP}/json`)).json(); break; } catch { await sleep(250); } }
const page = targets.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });

await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await send('Emulation.setTouchEmulationEnabled', { enabled: true });
// Nạp app một lần (đăng nhập demo), sau đó đổi hash cho từng route.
await send('Page.navigate', { url: `http://127.0.0.1:${WEB}/#/home` });
await sleep(9000);
// Chế độ kịch bản: tham số thứ 3 là file .json
// [{ "name": "plan-menu", "route": "/plans/...", "steps": [ {"tap":[x,y]}, {"wait":800}, {"long":[x,y]}, {"scroll":[x,y,dy]}, {"shot":"tên-phụ"} ] }]
// Toạ độ theo px CSS của khung 390×844 (ảnh chụp ×2 → chia đôi toạ độ đo trên ảnh).
const mouse = async (type, x, y) => send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1, pointerType: 'mouse' });
if (onlyArg && onlyArg.endsWith('.json')) {
  const scen = JSON.parse(fs.readFileSync(onlyArg, 'utf8'));
  for (const s of scen) {
    await send('Runtime.evaluate', { expression: `location.hash = '#/home'` });
    await sleep(1200);
    await send('Runtime.evaluate', { expression: `location.hash = '#${s.route}'` });
    await sleep(3000);
    for (const st of s.steps || []) {
      if (st.tap) { await mouse('mouseMoved', ...st.tap); await mouse('mousePressed', ...st.tap); await sleep(60); await mouse('mouseReleased', ...st.tap); await sleep(st.after ?? 1500); }
      else if (st.long) { await mouse('mouseMoved', ...st.long); await mouse('mousePressed', ...st.long); await sleep(900); await mouse('mouseReleased', ...st.long); await sleep(1500); }
      else if (st.scroll) { await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: st.scroll[0], y: st.scroll[1], deltaX: 0, deltaY: st.scroll[2] }); await sleep(1000); }
      else if (st.wait) await sleep(st.wait);
      else if (st.shot) { const sh = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(outDir, `${s.name}--${st.shot}.png`), Buffer.from(sh.result.data, 'base64')); }
    }
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(outDir, `${s.name}.png`), Buffer.from(shot.result.data, 'base64'));
    console.log('ok', s.name);
  }
  ws.close(); chrome.kill(); server.close();
  process.exit(0);
}
for (const [name, r] of routes) {
  if (only && !only.has(name)) continue;
  await send('Runtime.evaluate', { expression: `location.hash = '#${r}'` });
  await sleep(3500);
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(outDir, `${name}.png`), Buffer.from(shot.result.data, 'base64'));
  console.log('ok', name);
}
ws.close(); chrome.kill(); server.close();
