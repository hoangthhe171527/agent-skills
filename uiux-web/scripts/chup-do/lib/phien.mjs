// uiux-web: mở tab có phiên đăng nhập + chờ trang "xong" — dùng chung cho chup-do, ban-phim, mo-trang (thử thật 27/11).
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { sleep } from './cdp.mjs';

export function docPhien(file) {
  return file ? JSON.parse(readFileSync(resolve(file), 'utf8')) : null;
}

// Tab mới: nạp cookie + localStorage / sessionStorage TRƯỚC khi script trang chạy; theo dõi request để biết mạng rảnh.
export async function moTab(browser, opts, phien) {
  const p = await browser.newPage(opts);
  if (phien) {
    const cookies = (phien.cookies || []).map(({ name, value, domain, path, secure, httpOnly, sameSite, expires }) => ({ name, value, domain, path, secure, httpOnly, sameSite, expires: expires > 0 ? expires : undefined }));
    if (cookies.length) await p.send('Network.setCookies', { cookies }).catch(() => {});
    const src = `(() => { if (location.origin !== ${JSON.stringify(phien.origin)}) return;
      const L = ${JSON.stringify(phien.localStorage || {})}, S = ${JSON.stringify(phien.sessionStorage || {})};
      try { for (const k in L) if (localStorage.getItem(k) === null) localStorage.setItem(k, L[k]); } catch {}
      try { for (const k in S) if (sessionStorage.getItem(k) === null) sessionStorage.setItem(k, S[k]); } catch {} })()`;
    await p.send('Page.addScriptToEvaluateOnNewDocument', { source: src });
  }
  p.inflight = new Map();
  await p.send('Network.enable').catch(() => {});
  browser.on(p.sessionId, 'Network.requestWillBeSent', (e) => { if (!['EventSource', 'WebSocket', 'Ping'].includes(e.type)) p.inflight.set(e.requestId, e.request.url.slice(0, 90)); });
  for (const ev of ['Network.loadingFinished', 'Network.loadingFailed']) browser.on(p.sessionId, ev, (e) => p.inflight.delete(e.requestId));
  return p;
}

// Chờ: phần tử choSel có mặt, choHet vắng mặt, mạng rảnh 500 ms. Trả số ms đã chờ, hoặc 'het-gio' (p.treo = URL còn treo).
export async function choXong(p, { choSel = '', choHet = '', choMs = 15000 } = {}) {
  const t0 = Date.now(); const end = t0 + choMs;
  const cond = `(() => ${choSel ? `!!document.querySelector(${JSON.stringify(choSel)})` : 'true'} && ${choHet ? `!document.querySelector(${JSON.stringify(choHet)})` : 'true'})()`;
  let idleSince = 0;
  while (Date.now() < end) {
    const ok = await p.eval(cond).catch(() => false);
    // request đang bị giữ có chủ ý (gia-lap 'tai') không tính là mạng bận
    if (ok && p.inflight.size <= (p.giaLapHeld ? p.giaLapHeld.length : 0)) { if (!idleSince) idleSince = Date.now(); if (Date.now() - idleSince >= 500) return Date.now() - t0; }
    else idleSince = 0;
    await sleep(100);
  }
  p.treo = [...p.inflight.values()].slice(0, 3);
  return 'het-gio';
}
