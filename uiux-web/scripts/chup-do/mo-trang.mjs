#!/usr/bin/env node
// uiux-web / mo-trang — mở một trang (đã nạp phiên đăng nhập) trong Chrome headless và giữ nó mở để công cụ khác gắn
// qua cổng DevTools (do-tinh.ps1 -Url … -Phien … gọi engine `impeccable detect --cdp <cổng>`).
//
//   node mo-trang.mjs <url> [--phien phien.json] [--kho 1440] [--theme light|dark] [--js-toi "<JS>"]
//        [--cho-het ".animate-pulse"] [--san-sang <file>] [--dung <file>] [--giu-ms 120000]
//
// In "CONG <port>" khi trang đã tải xong (và ghi cổng vào --san-sang nếu có), rồi chờ tới khi file --dung xuất hiện
// hoặc hết --giu-ms thì đóng Chrome. Exit: 0 · 2 sai tham số / không mở được Chrome.
import { writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { Browser, sleep } from './lib/cdp.mjs';
import { docPhien, moTab, choXong } from './lib/phien.mjs';

const args = process.argv.slice(2);
const flag = (n, def) => { const i = args.indexOf('--' + n); if (i === -1) return def; const v = args[i + 1]; args.splice(i, 2); return v; };
const phienFile = flag('phien', null);
const kho = Number(flag('kho', '1440'));
const theme = flag('theme', 'light');
const jsToi = flag('js-toi', '');
const choHet = flag('cho-het', '');
const sanSang = flag('san-sang', null);
const dung = flag('dung', null);
const giuMs = Number(flag('giu-ms', '120000'));
const giuSrOnly = args.includes('--giu-sr-only');
if (giuSrOnly) args.splice(args.indexOf('--giu-sr-only'), 1);
const url = args[0];
if (!url || !/^https?:\/\//.test(url)) { console.error('dùng: node mo-trang.mjs <url> [--phien f] [--kho 1440] [--theme light|dark] [--san-sang f] [--dung f]'); process.exit(2); }
const phien = docPhien(phienFile);
const HEIGHT = { 1440: 900, 1280: 800, 768: 1024, 390: 844 };

let browser;
try { browser = await Browser.launch({ width: kho, height: HEIGHT[kho] || 900 }); } catch (e) { console.error('Không mở được Chrome: ' + e.message); process.exit(2); }
try {
  const port = new URL(browser.ws.url).port;
  const p = await moTab(browser, { width: kho, height: HEIGHT[kho] || 900, mobile: kho < 600, colorScheme: theme }, phien);
  await p.goto(url, { timeoutMs: 30000, settleMs: 300 });
  await choXong(p, { choHet, choMs: 20000 });
  // Engine nhìn hình: phần tử chỉ dành cho trình đọc màn hình (sr-only — bảng thay thế của biểu đồ…) bị coi là chữ bị SVG che
  // (thử thật 27/11: 26 báo nhầm text-occlusion trên dashboard omni-flow) → ẩn hẳn trước khi quét. --giu-sr-only để tắt.
  if (!giuSrOnly) await p.eval(`(() => { let n = 0; for (const el of document.querySelectorAll('body *')) { const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); if (cs.position === 'absolute' && (cs.clip.startsWith('rect(0') || cs.clipPath === 'inset(50%)' || (r.width <= 1 && r.height <= 1 && cs.overflow === 'hidden'))) { el.style.setProperty('display', 'none', 'important'); n++; } } return n; })()`).catch(() => 0);
  if (theme === 'dark' && jsToi) { await p.eval(jsToi).catch(() => {}); await sleep(400); }
  console.log('CONG ' + port);
  if (sanSang) writeFileSync(sanSang, String(port));
  const end = Date.now() + giuMs;
  while (Date.now() < end && !(dung && existsSync(dung))) await sleep(250);
} finally {
  await browser.close();
}
process.exit(0);
