#!/usr/bin/env node
// uiux-web / chup-do — mở trang trong Chrome thật (CDP, không npm), chụp + đo ở nhiều khổ và Sáng / Tối.
//
//   node chup-do.mjs <url | file.html> [--out DIR] [--kho 1440,1280,768,390] [--theme light,dark]
//                    [--nhanh app|mkt|nd] [--man 4] [--allow luat,luat] [--gu] [--json]
//
// Gốc: design-taste-frontend/scripts/inspect.mjs (chép 2026-11-27). Đã sửa cho uiux-web:
//  - thêm --theme (giả lập prefers-color-scheme), tên ảnh <theme>-<khổ>-fold.jpg / -page-NN.jpg;
//  - thêm lib/do-uiux.mjs: tràn ngang, cỡ chữ nhỏ nhất, vùng bấm nhỏ (24 chuột / 44 cảm ứng, qđ 1), nền theo theme;
//  - luật "gu" của bản gốc (cấm hairline / mono / tím / kem, đòi chuyển động, hero, ảnh thật…) TẮT mặc định — bật lại bằng --gu;
//  - tương phản dưới ngưỡng WCAG luôn là FAIL (Sàn, qđ 13);
//  - bỏ direction.json, scroll scene, film, late-title, font-not-dealt (thuộc quy trình skill cũ).
// Exit: 0 không FAIL · 1 có FAIL · 2 sai tham số / không mở được Chrome. Cần Node 22+ và Chrome / Edge.
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync, createReadStream, readdirSync, unlinkSync } from 'node:fs';
import { resolve, join, relative, dirname, extname, sep } from 'node:path';
import { createServer } from 'node:http';
import { Browser, sleep } from './lib/cdp.mjs';
import { probe, frame, layout, app, colourShare } from './lib/probe.mjs';
import { judge, judgeLayout, judgeApp, APP_SKIP } from './lib/rules.mjs';
import { viewportClass as vpName, screenshotLabel, isInspectionScreenshot } from './lib/inspection-files.mjs';
import { doUiux, chuChong } from './lib/do-uiux.mjs';
import { moTab, choXong } from './lib/phien.mjs';
import { giaLap, TRANG_THAI } from './lib/gia-lap.mjs';

// Luật gu của bản gốc — bậc E, không thành luật lõi (qđ "Thứ tự bằng chứng", qđ 27). Tắt trừ khi --gu.
const GU = new Set([
  'headline-lines', 'statement-length', 'focal-point', 'hero-words', 'mixed-font-headline', 'eyebrow', 'mono', 'numbering',
  'micro-label', 'emoji', 'gradient', 'gradient-text', 'shadow', 'text-shadow', 'button-fx', 'hairline', 'outlined-box', 'dashed',
  'glass', 'icon-cards', 'card-rows', 'pill-nav', 'palette-claude', 'palette-terracotta', 'palette-cream', 'palette-purple',
  'font-count', 'body-size', 'small-text', 'tiny-text', 'grey-body', 'all-centred', 'no-hero', 'first-action', 'few-pictures',
  'no-real-pictures', 'no-footage', 'side-scroll', 'off-centre', 'lopsided', 'empty-middle', 'untitled-section', 'ragged-edges',
  'name-only-title', 'small-title', 'hero-void', 'one-sided-bleed', 'no-poster', 'ui-wrapper', 'heavy-shadow', 'heavy-borders',
  'radius-mix', 'unused-canvas', 'below-fold', 'panel-void', 'no-data-hue', 'pinned-over-picture',
]);

// Phát hiện được giữ mức FAIL (Sàn / ảnh hỏng); mọi FAIL khác hạ WARN.
const SAN = new Set(['contrast', 'overflow', 'cat-mep', 'vung-bam-sat', 'broken-image', 'covered-text', 'clipped-text',
  'anh-khong-hop-le', 'trang-trong', 'chu-tran-khung', 'chu-chong', 'reduced-hidden', 'placeholder-data', 'sidebar-phone', 'script-error',
  'thieu-lang', 'viewport-khoa-zoom']);

const args = process.argv.slice(2);
const flag = (n, def) => { const i = args.indexOf('--' + n); if (i === -1) return def; const v = args[i + 1]; args.splice(i, 2); return v; };
const has = (n) => { const i = args.indexOf('--' + n); if (i === -1) return false; args.splice(i, 1); return true; };
const outDir = resolve(flag('out', '.uiux-web/chup-do'));
const widths = (flag('kho', null) || flag('widths', '1440,1280,768,390')).split(',').map(Number).filter(Boolean);
const themes = flag('theme', 'light,dark').split(',').map((s) => s.trim()).filter((s) => s === 'light' || s === 'dark');
let nhanh = flag('nhanh', 'app');
if (has('app')) nhanh = 'app';
const maxScreens = Math.max(0, Number(flag('man', '4')));
const allow = flag('allow', '').split(',').filter(Boolean);
const withGu = has('gu');
const asJson = has('json');
// Trang cần đăng nhập (thử thật 27/11 trên omni-flow): --phien <file> từ dang-nhap.mjs (localStorage / sessionStorage / cookie
// được nạp trước khi script trang chạy); --cho <sel> chờ phần tử có dữ liệu; --cho-het <sel> chờ khung xương / spinner biến mất;
// luôn chờ mạng rảnh 500 ms (tối đa --cho-ms) — SPA tải dữ liệu sau sự kiện load, chụp ngay là chụp khung xương.
const phienFile = flag('phien', null);
const choSel = flag('cho', '');
const choHet = flag('cho-het', '');
const choMs = Math.max(1000, Number(flag('cho-ms', '15000')));
// Trang có theme riêng (lớp .dark / data-theme, không theo hệ thống): --js-toi "<JS>" chạy ở lượt Tối sau khi tải,
// vd "document.documentElement.classList.add('dark')". Lưu ý: chỉ đổi CSS; thành phần đọc theme từ store JS có thể lệch.
const jsToi = flag('js-toi', '');
// Ảnh trạng thái cho bước 0 (11 §4b) trên app đang chạy: --trang-thai tai|trong|loi|khong-quyen chặn request khớp --api
// (mặc định "*/api/*"; nên thu hẹp về API dữ liệu của trang, vd "*/api/v1/orders*") — lib/gia-lap.mjs.
const trangThai = flag('trang-thai', '');
const apiMau = flag('api', '*/api/*');
const rongJson = flag('rong-json', '{"data":[],"meta":{"total":0}}');
if (trangThai && !TRANG_THAI.includes(trangThai)) { console.error('--trang-thai phải là: ' + TRANG_THAI.join(' | ')); process.exit(2); }
const target = args[0];
if (!target || target === '-h' || target.startsWith('--') || !['app', 'mkt', 'nd'].includes(nhanh) || !themes.length) {
  console.error('dùng: node chup-do.mjs <url | file.html> [--out DIR] [--kho 1440,1280,768,390] [--theme light,dark] [--nhanh app|mkt|nd] [--man 4] [--allow luat] [--gu] [--json] [--phien phien.json] [--cho <sel>] [--cho-het <sel>] [--cho-ms 15000]');
  process.exit(2);
}
const appMode = nhanh === 'app';
let phien = null;
if (phienFile) {
  try { phien = JSON.parse(readFileSync(resolve(phienFile), 'utf8')); } catch (e) { console.error('Không đọc được --phien: ' + e.message); process.exit(2); }
}

// File cục bộ được phục vụ qua http 127.0.0.1 để đường dẫn tương đối, fetch, module chạy như khi host thật.
let url = target; let server = null;
if (!/^https?:\/\//.test(target)) {
  const [tep, truyVan] = target.split(/\?(.*)/s); // nhận "man.html?mode=de-xuat"
  const file = resolve(tep);
  if (!existsSync(file)) { console.error('Không có file: ' + file); process.exit(2); }
  const cwd = resolve('.');
  const root = file.startsWith(cwd + sep) ? cwd : dirname(file);
  const MIME = { '.html': 'text/html; charset=utf-8', '.htm': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.otf': 'font/otf', '.mp4': 'video/mp4', '.webm': 'video/webm', '.txt': 'text/plain; charset=utf-8' };
  server = createServer((req, res) => {
    try {
      let f = resolve(join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
      if (f !== root && !f.startsWith(root + sep)) { res.writeHead(403); return res.end(); }
      if (statSync(f).isDirectory()) f = join(f, 'index.html');
      res.writeHead(200, { 'content-type': MIME[extname(f).toLowerCase()] || 'application/octet-stream', 'content-length': statSync(f).size, 'cache-control': 'no-store' });
      createReadStream(f).pipe(res);
    } catch { res.writeHead(404); res.end('not found'); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  url = `http://127.0.0.1:${server.address().port}/${relative(root, file).split(sep).map(encodeURIComponent).join('/')}${truyVan ? '?' + truyVan : ''}`;
}
const HEIGHT = { 1440: 900, 1280: 800, 1024: 768, 768: 1024, 390: 844, 375: 812, 320: 640 };

mkdirSync(outDir, { recursive: true });
for (const f of readdirSync(outDir)) if (isInspectionScreenshot(f)) unlinkSync(join(outDir, f));
let browser;
try { browser = await Browser.launch(); } catch (e) { console.error('Không mở được Chrome: ' + e.message); if (server) server.close(); process.exit(2); }
const helper = await browser.newPage({ width: 1600, height: 1000 });
const report = { url: server ? target : url, at: new Date().toISOString(), nhanh, themes, gu: withGu, allow, phien: !!phien, trangThai: trangThai || null, viewports: [], findings: [], images: [] };

// Mở tab có phiên + chờ trang xong: lib/phien.mjs (dùng chung với ban-phim, mo-trang).
const openPage = (opts) => moTab(browser, opts, phien);
const settle = (p) => choXong(p, { choSel, choHet, choMs });

async function sheet(frames, cols, cellW, cellH, path) {
  const rows = Math.ceil(frames.length / cols);
  await helper.setViewport({ width: cols * cellW, height: rows * cellH, dsf: 1 });
  await helper.eval((a) => {
    document.body.style.cssText = `margin:0;background:#888;display:grid;grid-template-columns:repeat(${a.cols},${a.cellW}px)`;
    document.body.innerHTML = a.frames.map((s) => `<img src="data:image/jpeg;base64,${s}" style="width:${a.cellW}px;height:${a.cellH}px;display:block;outline:1px solid #888">`).join('');
    return Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
  }, { frames, cols, cellW, cellH });
  await helper.screenshot({ path, quality: 76 });
}

const HIDDEN_JS = `(() => {
        const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const rg = document.createRange();
        for (let n = w.nextNode(); n; n = w.nextNode()) {
          const t = n.nodeValue.trim(); const el = n.parentElement; if (t.length < 3 || !el || el.closest('script, style, noscript, template, [aria-hidden="true"], [hidden]')) continue;
          rg.selectNodeContents(n); const r = rg.getBoundingClientRect(); if (r.width < 2 || r.top > innerHeight || r.bottom < 0) continue;
          let o = 1, gone = false; for (let p = el; p && p !== document.documentElement; p = p.parentElement) { const cs = getComputedStyle(p); if (cs.visibility === 'hidden') { gone = true; break; } o *= +cs.opacity; }
          if (gone || o < 0.1) out.push(t.slice(0, 40));
        }
        return out;
      })()`;
const bgSeen = {}; // nền theo theme ở từng khổ — để biết trang có đổi theo prefers-color-scheme không
try {
  for (const theme of themes) {
    for (const w of widths) {
      const h = HEIGHT[w] || Math.round(w * 0.625);
      const mobile = w < 600;
      const label = vpName(w);
      const imageLabel = `${trangThai ? trangThai + '-' : ''}${theme}-${screenshotLabel(w, widths)}`;
      const page = await openPage({ width: w, height: h, dsf: 1, mobile, colorScheme: theme });
      if (trangThai) await giaLap(browser, page, { trangThai, api: apiMau, rongJson });
      const how = await page.goto(url, { timeoutMs: 30000, settleMs: 300 });
      // 'tai': request API của trang bị giữ (không trả); choXong không tính chúng là mạng bận → chụp khi phần còn lại đã tải
      // thử thật 27/11: chờ cố định 1,5 s chỉ chụp được spinner khởi động app → chờ mọi request KHÁC xong rồi mới chụp
      const waited = await settle(page);
      const finalUrl = await page.eval('location.href').catch(() => url);
      // nền trước khi ép theme bằng JS — để biết trang có tự theo prefers-color-scheme không
      const nenTruoc = await page.eval('getComputedStyle(document.body).backgroundColor').catch(() => null);
      if (theme === 'dark' && jsToi) { await page.eval(jsToi).catch((e) => console.error('--js-toi lỗi: ' + e.message)); await sleep(400); }
      const devServer = await page.eval(`(() => { const s = [...document.scripts].map((x) => x.src || '').join(' '); return /@vite\\/client|webpack-dev-server|\\/_next\\/static\\/development\\/|react-refresh|webpack-hmr/.test(s); })()`).catch(() => false);
      await page.eval('document.fonts.ready.then(() => true)').catch(() => {});
      await sleep(500);
      const fold = join(outDir, `${imageLabel}-fold.jpg`);
      await page.screenshot({ path: fold, quality: 82 });
      const metrics = await page.eval(probe);
      const doM = await page.eval(doUiux, mobile).catch((e) => ({ loi: e.message }));
      bgSeen[`${theme}@${w}`] = nenTruoc || doM.nenTrang;

      const frames = [readFileSync(fold).toString('base64')];
      const frameChecks = [await page.eval(frame).catch(() => null)], chong = [await page.eval(chuChong).catch(() => null)];
      // App shell: document không cuộn, nội dung cuộn trong <main> / khung lớn — cuộn khung đó (thử thật 27/11: chỉ có ảnh màn đầu).
      const innerRaw = await page.eval(`(() => { let best = null, area = 0; for (const el of document.querySelectorAll('body *')) { const cs = getComputedStyle(el); if (!/(auto|scroll)/.test(cs.overflowY) || el.scrollHeight <= el.clientHeight + 40) continue; const r = el.getBoundingClientRect(); const a = r.width * r.height; if (r.width >= innerWidth * 0.5 && a > area) { area = a; best = el; } } if (!best) return 0; best.setAttribute('data-uiux-cuon', ''); return best.scrollHeight; })()`).catch(() => 0);
      // khung trong dài hơn phần cuộn của document → cuộn khung trong (document cuộn thêm chỉ là phần thừa, báo riêng)
      const inner = innerRaw && innerRaw > metrics.page.height ? innerRaw : 0;
      const coKinh = await page.eval(`[...document.querySelectorAll('body *')].filter((e) => /blur|url/.test(getComputedStyle(e).backdropFilter || '') && e.offsetWidth >= 24 && e.offsetHeight >= 24).length`).catch(() => 0);
      const docThua = innerRaw ? Math.round(metrics.page.height - h) : 0;
      const screens = Math.min(maxScreens, Math.max(0, Math.ceil((inner || metrics.page.height) / h) - 1));
      for (let i = 1; i <= screens; i++) {
        await page.eval(inner ? `document.querySelector('[data-uiux-cuon]').scrollTo({ top: ${i * h} * 0.85, behavior: 'instant' })` : `window.scrollTo({ top: ${i * h}, behavior: 'instant' })`).catch(() => {});
        await page.wheel(2);
        await sleep(450);
        frames.push(await page.screenshot({ quality: 78 }));
        frameChecks.push(await page.eval(frame).catch(() => null)); chong.push(await page.eval(chuChong).catch(() => null));
      }
      await page.eval(`window.scrollTo({ top: 0, behavior: 'instant' }); document.querySelector('[data-uiux-cuon]')?.scrollTo({ top: 0, behavior: 'instant' })`).catch(() => {});
      await sleep(250);
      const after = await page.eval(probe).catch(() => metrics);
      const m = after.headings.length >= metrics.headings.length ? after : metrics;
      const lay = await page.eval(layout).catch(() => null);
      const appM = appMode ? await page.eval(app).catch(() => null) : null;
      if (appM) appM.colourShare = await helper.eval(colourShare, 'data:image/jpeg;base64,' + frames[0]).catch(() => null);

      const sheets = [];
      if (frames.length > 1) {
        const cols = w >= 1100 ? 2 : w >= 600 ? 3 : 4;
        const cellW = w >= 1100 ? 800 : w >= 600 ? 512 : 390;
        const cellH = Math.round((cellW * h) / w);
        const perSheet = w >= 1100 ? 4 : w >= 600 ? 6 : 8;
        for (let i = 0; i < frames.length; i += perSheet) {
          const p = join(outDir, `${imageLabel}-page-${String(i / perSheet + 1).padStart(2, '0')}.jpg`);
          await sheet(frames.slice(i, i + perSheet), cols, cellW, cellH, p);
          sheets.push(p);
        }
      }

      let findings = [...judge(m, { width: w, allow })];
      if (lay) findings.push(...judgeLayout(lay, { width: w, allow }));
      if (appMode) {
        findings = findings.filter((f) => !APP_SKIP.has(f.id) && f.id !== 'no-title' && f.id !== 'small-title');
        if (appM) findings.push(...judgeApp(appM, m, { width: w, allow }));
      }
      // khung điện thoại (dung-artifact --may): tiêu đề lớn kiểu iOS 28–34 là đúng chuẩn
      if (await page.eval(`!!document.querySelector('.mh h1') && parseFloat(getComputedStyle(document.querySelector('.mh h1')).fontSize) <= 34`).catch(() => false)) findings = findings.filter((f) => f.id !== 'app-title-size');
      const add = (level, id, message, fix) => { if (!allow.includes(id)) findings.push({ level, id, width: w, message, fix }); };
      // Ảnh không hợp lệ (bước 0 của 11 §4b): bị đẩy về trang đăng nhập / chụp khi chưa tải xong.
      const pathOf = (u) => { try { return new URL(u).pathname.replace(/\/+$/, ''); } catch { return u; } };
      if (pathOf(finalUrl) !== pathOf(url) && /log-?in|sign-?in|dang-nhap|auth/i.test(pathOf(finalUrl))) add('FAIL', 'anh-khong-hop-le', `Trang bị chuyển về ${pathOf(finalUrl)} — ảnh chụp trang đăng nhập, không phải trang cần chấm.`, 'Chạy dang-nhap.mjs lấy phiên mới rồi truyền --phien (→ scripts/README.md).');
      else if (pathOf(finalUrl) !== pathOf(url)) add('WARN', 'chuyen-trang', `Trang chuyển từ ${pathOf(url)} sang ${pathOf(finalUrl)}.`, 'Kiểm ảnh có đúng trang cần chấm không.');
      if (waited === 'het-gio') add('WARN', 'chua-xong-tai', `Sau ${choMs} ms mạng chưa rảnh${choSel ? ' hoặc chưa thấy ' + choSel : ''}${choHet ? ' hoặc còn ' + choHet : ''} — ảnh có thể là khung xương.${page.treo && page.treo.length ? ' Còn treo: ' + page.treo.join(', ') : ''}`,'Mở ảnh kiểm; tăng --cho-ms hoặc chỉnh --cho / --cho-het.');
      const trong = await page.eval(`!document.body.innerText.trim() && ![...document.querySelectorAll('img, canvas, video, svg, iframe')].some((e) => { const r = e.getBoundingClientRect(); return r.width >= 80 && r.height >= 80; })`).catch(() => false);
      if (trong) add('FAIL', 'trang-trong', 'Trang không có chữ hay hình nào đang hiện.', 'Thường do CSS ẩn nhầm cả trang hoặc script lỗi lúc dựng: mở ảnh màn đầu và console. Các phép đo khác của lượt này không có giá trị.');
      if (coKinh) add('WARN', 'co-kinh', `${coKinh} lớp kính (backdrop-filter) nằm trên nội dung.`, 'Nền sau chữ đổi theo vị trí cuộn, lượt chụp này không đo được: chạy scripts/chup-do/do-kinh.mjs với cùng địa chỉ.');
      if (docThua > 40) add('WARN', 'cuon-hai-lop', `Nội dung cuộn trong khung chính nhưng thân trang vẫn cuộn thêm ${docThua}px — cuộn thân trang để lộ khoảng trống dưới khung / thanh tab.`, 'Tìm phần tử tràn khỏi khung (position:absolute, phần tử đo chữ của thư viện biểu đồ…) hoặc đặt overflow:hidden / height:100dvh cho html, body.');
      if (devServer) add('WARN', 'dev-server', 'Trang chạy từ dev server (Vite / webpack / Next dev).', 'Kiểm lần cuối trên bản build: minify / bundle đổi CSS người dùng nhận.');
      if (!doM.loi) {
        // chữ < 11px: luật skill (qđ 15, Chuẩn) — không phải tiêu chí WCAG → WARN; chữ viết tắt avatar không tính (thử thật 27/11)
        if (doM.chuDuoi11) add('WARN', 'chu-nho', `${doM.chuDuoi11} khối chữ < 11px: ${(doM.chuDuoi11Mau || []).join('; ') || doM.chuNhoNhatMau}.`, 'Chữ chức năng >= 11px, chữ thân >= 12px (→ 05 / qđ 15).');
        else if (doM.chuDuoi12) add('WARN', 'chu-nho', `${doM.chuDuoi12} khối chữ 11–12px (nhỏ nhất ${doM.chuNhoNhat}px: "${doM.chuNhoNhatMau}").`, 'Chỉ nhãn phụ / trục biểu đồ được 11px; chữ thân >= 12px (qđ 15).');
        // vùng bấm: < 24 và sát đích khác = trượt WCAG 2.5.8 (AA, Sàn) → FAIL; nhỏ nhưng đủ khoảng cách / 24–43 ở cảm ứng → WARN
        if (doM.bamSatNhau) add('FAIL', 'vung-bam-sat', `${doM.bamSatNhau} đích < 24x24 nằm sát đích khác (trượt WCAG 2.5.8): ${doM.bamSatNhauMau.join('; ')}.`, 'Nới đích tới 24x24 (padding / vùng bấm giả) hoặc giãn khoảng cách để vòng 24px quanh tâm không chạm đích khác.');
        const conLai = doM.bamNho - (doM.bamSatNhau || 0);
        if (conLai > 0) add('WARN', 'vung-bam-nho', `${conLai}/${doM.soDichBam} đích nhỏ hơn ${doM.nguongBam}x${doM.nguongBam}${mobile ? '' : ' nhưng đủ khoảng cách (đạt 2.5.8)'}: ${doM.bamNhoMau.join('; ')}.`, mobile ? 'Cảm ứng: vùng bấm 44x44 (qđ 1, luật skill).' : 'Đạt WCAG nhờ khoảng cách; nút chính / nút đóng lớp phủ vẫn nên 44 (qđ 1).');
        if (doM.tienTat && doM.tienTat.length) add('WARN', 'tien-rut-gon', `Số tiền viết tắt: ${doM.tienTat.map((x) => `"${x}"`).join(', ')}.`, 'Tiền đủ số (12.500.000 ₫) — Sàn theo 05 / qđ 26 nếu là tiền; chỉ nhãn trục biểu đồ được rút gọn. Kiểm ảnh: nếu không phải tiền thì bỏ.');
        if (doM.tranKhung && doM.tranKhung.length) add('FAIL', 'chu-tran-khung', `Tiền / mã / ngày tràn khỏi khung của nó: ${doM.tranKhung.join('; ')}.`, 'min-width: 0 + cho khung xuống 1 cột ở khổ hẹp, hoặc cỡ số theo container (→ 05, qđ 26: không thu nhỏ số để vừa).');
        if (doM.voDong && doM.voDong.length) add('WARN', 'ma-xuong-dong', `Mã / tiền / ngày bị bẻ nhiều dòng: ${doM.voDong.join('; ')}.`, 'white-space: nowrap cho mã, tiền, ngày; cho cột định danh đủ rộng (→ thanh-phan-2 §18).');
        if (doM.catMep) add('FAIL', 'cat-mep', `${doM.catMep} phần tử bấm bị đẩy ra ngoài khung nhìn (bị cắt / phải cuộn ngang ẩn mới thấy): ${doM.catMepMau.join('; ')}${doM.khungCuon && doM.khungCuon.length ? ' · khung cuộn ngang: ' + doM.khungCuon.join(', ') : ''}.`,'Cho hàng công cụ xuống dòng / thu vào menu "⋯" ở khổ hẹp (WCAG 1.4.10, → 03).');
        if (!doM.lang) add('FAIL', 'thieu-lang', 'Thiếu thuộc tính lang trên thẻ <html> (WCAG 3.1.1, Sàn).', 'Đặt <html lang="vi"> (hoặc đúng mã ngôn ngữ trang, → 09 §1).');
        if (doM.viewportLock) add('FAIL', 'viewport-khoa-zoom', `Thẻ viewport khoá phóng to ("${doM.viewportLock}", trượt WCAG 1.4.4).`, 'Bỏ user-scalable=no và maximum-scale < 2 (→ 03 §10, 09 §1).');
        if (theme === 'dark' && (doM.lopToi || doM.colorScheme === 'light') && (doM.colorScheme === 'normal' || doM.colorScheme === 'light')) add('WARN', 'color-scheme-lech', `Theme tối đang bật nhưng computed color-scheme của :root là "${doM.colorScheme}" — thanh cuộn và control gốc sẽ vẫn vẽ sáng.`, 'Khai báo color-scheme: dark trên :root[data-theme="dark"] / .dark (→ 06 §8).');
        if (doM.lcpLazy && doM.lcpLazy.length) add('WARN', 'lcp-lazy', `Ảnh lớn trong màn đầu đang đặt loading="lazy": ${doM.lcpLazy.join('; ')}.`, 'Gỡ loading="lazy" và dùng fetchpriority="high" cho ảnh LCP màn đầu (→ 10 §2).');
      }
      const chongMau = [...new Set(chong.filter(Boolean).flatMap((c) => c.mau))];
      if (chongMau.length) add('FAIL', 'chu-chong', `Chữ đè lên chữ: ${chongMau.slice(0, 4).join('; ')}${chongMau.length > 4 ? '…' : ''}.`, 'Tìm khối có height cố định hoặc lớp trùng tên kéo kiểu lạ vào; dùng min-height và để nội dung đẩy khối cao lên.');
      const coveredText = [...new Map(frameChecks.filter(Boolean).flatMap((f, i) => f.covered.map((c) => [c.text, { ...c, screen: i + 1 }]))).values()];
      if (coveredText.length) add('FAIL', 'covered-text', 'Chữ lớn bị phần tử khác che khi cuộn: ' + coveredText.slice(0, 4).map((c) => `"${c.text}" (màn ${c.screen}, che ${Math.round(c.share * 100)}%)`).join('; '), 'Không để gì đè lên tiêu đề; đổi z-index hoặc bố cục.');
      const clippedText = [...new Map(frameChecks.filter(Boolean).flatMap((f, i) => (f.clipped || []).map((c) => [c.text, { ...c, screen: i + 1 }]))).values()];
      if (clippedText.length) add('FAIL', 'clipped-text', 'Chữ lớn bị khung cắt mép trên: ' + clippedText.slice(0, 3).map((c) => `"${c.text}" (màn ${c.screen})`).join('; '), 'Cho khung đủ line-height / padding (dấu tiếng Việt cần chỗ — qđ 15).');

      for (const f of findings) {
        f.theme = theme;
        if (f.id === 'contrast') f.level = 'FAIL'; // Sàn: WCAG 1.4.3 (qđ 13)
        if (f.id === 'no-title') f.level = 'WARN'; // thiếu h1: nên có (2.4.6), không chặn
        // Thử thật 27/11: FAIL chỉ dành cho Sàn (WCAG A/AA, hỏng hiển thị, bịa dữ liệu, ảnh không hợp lệ). Luật gốc taste
        // (icon-chips, tiny-text, heavy-shadow, edge-text…) là Chuẩn / gu → WARN, để exit 1 nghĩa là "có lỗi Sàn".
        if (f.level === 'FAIL' && !SAN.has(f.id)) { f.level = 'WARN'; f.chuan = true; }
      }
      if (!withGu) findings = findings.filter((f) => !GU.has(f.id));
      report.viewports.push({ theme, width: w, height: h, load: how, waitedMs: waited, finalUrl, screens: frames.length, do: doM, metrics: m, layout: lay, app: appM, consoleErrors: page.consoleErrors.slice(0, 5) });
      report.findings.push(...findings);
      report.images.push({ theme, viewport: label, width: w, fold, pages: sheets });
      await page.close();
    }
  }
  // Giảm chuyển động: không chữ nào được kẹt ở trạng thái ẩn chờ animation (qđ 24).
  if (!trangThai && widths.some((x) => x >= 1100) && !allow.includes('reduced-hidden')) {
    const rp = await openPage({ width: 1440, height: 900, dsf: 1, reducedMotion: true, colorScheme: themes[0] });
    try {
      await rp.goto(url, { timeoutMs: 30000, settleMs: 300 }); await settle(rp); await sleep(900);
      const hiddenReduced = await rp.eval(HIDDEN_JS).catch(() => []);
      // phần tử ẩn cả khi không giảm chuyển động (drawer / menu đang đóng) là chủ ý, không tính
      const np = await openPage({ width: 1440, height: 900, dsf: 1, colorScheme: themes[0] });
      await np.goto(url, { timeoutMs: 30000, settleMs: 300 }); await settle(np); await sleep(900);
      const hiddenNormal = new Set(await np.eval(HIDDEN_JS).catch(() => []));
      await np.close();
      const hidden = hiddenReduced.filter((t) => !hiddenNormal.has(t));
      if (hidden.length >= 2) report.findings.push({ level: 'FAIL', id: 'reduced-hidden', width: 1440, theme: themes[0], message: `Khi bật giảm chuyển động, ${hidden.length} khối chữ ở màn đầu vẫn vô hình: ` + hidden.slice(0, 4).map((t) => `"${t}"`).join(', '), fix: 'Đặt trạng thái ẩn ban đầu trong @media (prefers-reduced-motion: no-preference) (→ 07).' });
    } finally { await rp.close(); }
  }
} finally {
  await browser.close();
  if (server) server.close();
}

// Trang có đổi theo prefers-color-scheme không (qđ 14: mặc định theo hệ thống).
if (themes.includes('light') && themes.includes('dark')) {
  const same = widths.filter((w) => bgSeen[`light@${w}`] && bgSeen[`light@${w}`] === bgSeen[`dark@${w}`]);
  if (same.length === widths.length && !allow.includes('khong-theo-he-thong')) report.findings.push({ level: 'WARN', id: 'khong-theo-he-thong', width: widths[0], theme: 'dark', message: `Nền trang giống hệt ở Sáng và Tối (${bgSeen[`light@${widths[0]}`]}): trang không theo prefers-color-scheme.`, fix: 'Mặc định theo hệ thống + công tắc riêng (qđ 14). Nếu trang dùng lớp .dark / data-theme, ảnh Tối ở đây chưa phản ánh bản tối.' });
}

// gộp phát hiện lặp ở nhiều khổ / theme
const merged = [];
for (const f of report.findings) {
  const same = merged.find((x) => x.id === f.id && x.level === f.level);
  if (same && f.id !== 'overflow') { same.alsoAt = [...(same.alsoAt || []), `${f.width}/${f.theme}`]; continue; }
  merged.push(f);
}
report.findings = merged;
writeFileSync(join(outDir, 'report.json'), JSON.stringify(report, null, 1));
const fails = merged.filter((f) => f.level === 'FAIL'), warns = merged.filter((f) => f.level === 'WARN');
if (asJson) { console.log(JSON.stringify(report, null, 1)); process.exit(fails.length ? 1 : 0); }

const line = (s = '') => console.log(s);
const rel = (p) => { const r = relative(process.cwd(), p); return (r.startsWith('..') ? p : r).split('\\').join('/'); };
line(`UIUX-WEB · CHỤP + ĐO   ${report.url}   nhánh [${nhanh}]${withGu ? ' +gu' : ''}`);
line('');
line('ĐO (theme · khổ: tràn ngang · chữ nhỏ nhất · bấm < ngưỡng · tương phản thấp · nền)');
for (const v of report.viewports) {
  const d = v.do || {};
  line(`  ${(v.theme + ' ' + v.width).padEnd(11)} tràn ${d.tranNgang ?? '?'}px · cắt mép ${d.catMep ?? '?'} · chữ ${d.chuNhoNhat ?? '?'}px · bấm ${d.bamNho ?? '?'}/${d.soDichBam ?? '?'} < ${d.nguongBam ?? '?'} (sát ${d.bamSatNhau ?? '?'}) · tương phản ${v.metrics.color.lowContrast.length} · nền ${d.nenTrang ?? '?'}${d.lopToi ? ' (.dark)' : ''} · chờ ${v.waitedMs}ms`);
}
line('');
if (!fails.length && !warns.length) line('PHÁT HIỆN  không có. Số đo sạch — giờ nhìn ảnh.');
for (const [title, list] of [['FAIL — phải sửa', fails], ['WARN — sửa, hoặc ghi lý do giữ', warns]]) {
  if (!list.length) continue;
  line(title);
  for (const f of list) {
    line(`  [${f.id}] @${f.width}/${f.theme}${f.alsoAt ? ' (+' + f.alsoAt.join(', ') + ')' : ''}  ${f.message}`);
    line(`      -> ${f.fix}`);
  }
  line('');
}
line('ẢNH — mở từng ảnh (Read) trước khi nhận xét chất lượng:');
for (const im of report.images) { line(`  ${(im.theme + ' ' + im.width + 'px').padEnd(14)} ${rel(im.fold)}`); for (const p of im.pages) line(`  ${''.padEnd(14)} ${rel(p)}`); }
line('');
line(`báo cáo: ${rel(join(outDir, 'report.json'))}`);
line(fails.length ? `KẾT QUẢ: ${fails.length} FAIL, ${warns.length} WARN — chưa xong.` : `KẾT QUẢ: 0 FAIL, ${warns.length} WARN — qua phần đo; vẫn phải chấm ảnh (→ 11 chấm điểm).`);
process.exit(fails.length ? 1 : 0);
