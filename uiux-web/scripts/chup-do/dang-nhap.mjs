#!/usr/bin/env node
// uiux-web / dang-nhap — đăng nhập một lần bằng form thật (CDP, không npm), lưu phiên để chup-do dùng lại.
//
//   node dang-nhap.mjs <url-trang-dang-nhap> --out phien.json
//        [--user-sel "input[type=email]"] [--pass-sel "input[type=password]"] [--submit-sel "button[type=submit]"]
//        [--cho-sel "<selector có sau khi vào>"] [--timeout 20000]
//   Tài khoản lấy từ biến môi trường UIUX_USER / UIUX_PASS (không để mật khẩu trong lịch sử lệnh);
//   hoặc --user / --pass khi chạy với tài khoản demo cục bộ.
//
// Phiên lưu: { origin, at, url, localStorage, sessionStorage, cookies } — chứa token: để trong scratchpad / .uiux-web,
// KHÔNG commit, xoá khi xong. chup-do nhận lại bằng --phien phien.json.
// Exit: 0 đã vào (URL rời trang đăng nhập) · 1 không vào được · 2 sai tham số / không có Chrome.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Browser, sleep } from './lib/cdp.mjs';

const args = process.argv.slice(2);
const flag = (n, def) => { const i = args.indexOf('--' + n); if (i === -1) return def; const v = args[i + 1]; args.splice(i, 2); return v; };
const out = resolve(flag('out', '.uiux-web/phien.json'));
const userSel = flag('user-sel', 'input[type=email], input[name=email], input[name=username], input[autocomplete=username]');
const passSel = flag('pass-sel', 'input[type=password]');
const submitSel = flag('submit-sel', 'button[type=submit], input[type=submit]');
const choSel = flag('cho-sel', '');
const timeout = Number(flag('timeout', '20000'));
const user = flag('user', process.env.UIUX_USER || '');
const pass = flag('pass', process.env.UIUX_PASS || '');
const url = args[0];
if (!url || !/^https?:\/\//.test(url) || !user || !pass) {
  console.error('dùng: node dang-nhap.mjs <url đăng nhập> --out phien.json  (UIUX_USER / UIUX_PASS hoặc --user / --pass)');
  process.exit(2);
}

const waitFor = async (page, js, ms) => {
  const end = Date.now() + ms;
  while (Date.now() < end) { if (await page.eval(js).catch(() => false)) return true; await sleep(200); }
  return false;
};
const typeInto = async (page, sel, text) => {
  const ok = await page.eval(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return false; e.focus(); e.select && e.select(); return true; })()`);
  if (!ok) throw new Error('không thấy ô ' + sel);
  await page.send('Input.insertText', { text }); // gõ thật → React / Vue nhận sự kiện input
};

let browser;
try { browser = await Browser.launch(); } catch (e) { console.error('Không mở được Chrome: ' + e.message); process.exit(2); }
let code = 1;
try {
  const page = await browser.newPage({ width: 1280, height: 800 });
  await page.goto(url, { timeoutMs: timeout, settleMs: 300 });
  if (!(await waitFor(page, `!!document.querySelector(${JSON.stringify(passSel)})`, timeout))) throw new Error('không thấy ô mật khẩu ' + passSel);
  const start = await page.eval('location.href');
  await typeInto(page, userSel, user);
  await typeInto(page, passSel, pass);
  await sleep(150);
  const clicked = await page.eval(`(() => { const b = document.querySelector(${JSON.stringify(submitSel)}); if (!b || b.disabled) return false; b.click(); return true; })()`);
  if (!clicked) await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: '\r' });
  const left = await waitFor(page, `location.href !== ${JSON.stringify(start)} && !document.querySelector(${JSON.stringify(passSel)})`, timeout);
  if (!left) {
    const msg = await page.eval(`(document.querySelector('[role=alert], [aria-live]')?.innerText || '').slice(0, 200)`).catch(() => '');
    throw new Error('vẫn ở trang đăng nhập' + (msg ? ': ' + msg : ''));
  }
  if (choSel) await waitFor(page, `!!document.querySelector(${JSON.stringify(choSel)})`, timeout);
  await sleep(1500); // cho app ghi token / chọn công ty xong
  const st = await page.eval(`(() => { const d = (s) => { const o = {}; for (let i = 0; i < s.length; i++) { const k = s.key(i); o[k] = s.getItem(k); } return o; };
    return { origin: location.origin, url: location.href, localStorage: d(localStorage), sessionStorage: d(sessionStorage) }; })()`);
  const { cookies } = await page.send('Network.getAllCookies').catch(() => ({ cookies: [] }));
  writeFileSync(out, JSON.stringify({ ...st, at: new Date().toISOString(), cookies }, null, 1));
  console.log(`ĐÃ VÀO: ${st.url}\nphiên: ${out} · localStorage ${Object.keys(st.localStorage).length} khoá · sessionStorage ${Object.keys(st.sessionStorage).length} · cookie ${cookies.length}\nChứa token — không commit, xoá khi xong.`);
  code = 0;
} catch (e) {
  console.error('KHÔNG VÀO ĐƯỢC: ' + e.message);
} finally {
  await browser.close();
}
process.exit(code);
