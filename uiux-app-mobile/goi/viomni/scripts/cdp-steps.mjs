// Điều khiển Chrome headless qua CDP theo kịch bản: node cdp-steps.mjs <url> <outDir> <steps.json>
// steps: [{wait:ms} | {shot:name} | {tap:[x,y]} | {type:"text"} | {key:"Enter"} | {hash:"#/route"} | {scroll:[x,y,dy]} | {reload:1}]
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const [url, outDir, stepsFile] = process.argv.slice(2);
const steps = JSON.parse(fs.readFileSync(stepsFile, 'utf8'));
const CDP = +(process.env.CDP_PORT || 9340);
fs.mkdirSync(outDir, { recursive: true });
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', `--remote-debugging-port=${CDP}`, '--hide-scrollbars', '--no-first-run',
  `--user-data-dir=${path.join(outDir, '.profile')}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 60; i++) { try { targets = await (await fetch(`http://127.0.0.1:${CDP}/json`)).json(); break; } catch { await sleep(250); } }
const page = targets.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (process.env.LOGC && m.method === 'Runtime.consoleAPICalled') console.log('console', m.params.type, (m.params.args||[]).map(x=>x.value??x.description).join(' ').slice(0,400)); if (m.method === 'Runtime.exceptionThrown') console.log('EXC', JSON.stringify(m.params.exceptionDetails).slice(0,600)); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
if (process.env.DARK) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
await send('Page.navigate', { url });
const tap = async (x, y) => {
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
};
for (const st of steps) {
  if (st.wait) await sleep(st.wait);
  else if (st.tap) { await tap(st.tap[0], st.tap[1]); await sleep(400); }
  else if (st.type) { await send('Input.insertText', { text: st.type }); await sleep(300); }
  else if (st.key) { await send('Input.dispatchKeyEvent', { type: 'keyDown', key: st.key, code: st.key, windowsVirtualKeyCode: st.key === 'Enter' ? 13 : 9 }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: st.key, code: st.key }); await sleep(300); }
  else if (st.reload) { await send('Page.reload'); await sleep(1000); }
  else if (st.eval) { const r = await send('Runtime.evaluate', { expression: st.eval, returnByValue: true }); console.log('eval', JSON.stringify(r.result?.result?.value)); }
  else if (st.touch) { const [x, y] = st.touch; await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await sleep(60); await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await sleep(400); }
  else if (st.hash) { await send('Runtime.evaluate', { expression: `location.hash=${JSON.stringify(st.hash)}` }); await sleep(2500); }
  else if (st.scroll) { await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: st.scroll[0], y: st.scroll[1], deltaX: 0, deltaY: st.scroll[2] }); await sleep(1000); }
  else if (st.shot) { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(outDir, st.shot + '.png'), Buffer.from(r.result.data, 'base64')); console.log('shot', st.shot); }
}
ws.close(); chrome.kill(); process.exit(0);
