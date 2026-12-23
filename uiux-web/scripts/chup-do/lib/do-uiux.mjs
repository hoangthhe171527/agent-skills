// uiux-web: chỉ số đo trên trang thật (chạy trong trang qua page.eval, nên mọi hàm phụ nằm bên trong).
// tràn ngang (qđ 17) · bị cắt mép không tới được (WCAG 1.4.10) · cỡ chữ nhỏ nhất (qđ 15) ·
// vùng bấm nhỏ (qđ 1: 24 chuột / 44 cảm ứng; ngoại lệ khoảng cách WCAG 2.5.8) · trạng thái theme.
// Hiệu chỉnh 27/11 sau thử thật omni-flow: bỏ link "Bỏ qua điều hướng" 1x1 (ẩn tới khi focus), chữ viết tắt trong avatar
// (≤ 3 ký tự hoa cạnh tên đầy đủ) tách riêng, vùng bấm nhỏ chia "sát nhau" (trượt 2.5.8) / "đủ khoảng cách" (đạt 2.5.8).

/** Chữ đè lên chữ trong khung nhìn (chạy ở từng màn cuộn). Thử thật 23/12: khối cao cố định 32px, ba danh sách đè nhau mà mọi phép đo khác vẫn sạch.
 *  Bỏ qua: chữ bị cắt bởi overflow, sr-only, SVG, và chữ nằm dưới lớp có nền đặc (menu, thanh dính). */
export function chuChong() {
  const doc = document.documentElement, o = [], mau = []; let so = 0;
  const dac = (el) => { const c = getComputedStyle(el), m = c.backgroundColor.match(/[\d.]+/g) || []; return c.backgroundImage !== 'none' || (c.backgroundColor !== 'transparent' && (m.length < 4 || +m[3] >= 0.9)); };
  // uiux-web 23/12: chữ trôi dưới thanh kính (backdrop-filter) là chủ ý; đọc được hay không do do-kinh.mjs đo
  const kinh = (el) => { const f = getComputedStyle(el); return /blur|url/.test(f.backdropFilter || f.webkitBackdropFilter || ''); };
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), rg = document.createRange();
  for (let n = tw.nextNode(); n && o.length < 1500; n = tw.nextNode()) {
    const t = n.nodeValue.trim().replace(/\s+/g, ' '), el = n.parentElement;
    if (t.length < 2 || !el || el.closest('svg, script, style, noscript, template, option, .sr-only')) continue;
    let cat = { l: 0, t: 0, r: innerWidth, b: innerHeight }, an = getComputedStyle(el).visibility !== 'visible';
    for (let p = el; p && p !== doc && !an; p = p.parentElement) {
      const c = getComputedStyle(p);
      if (+c.opacity === 0 || c.clipPath === 'inset(50%)' || /rect\(0/.test(c.clip)) an = true;
      if (p !== document.body && c.display !== 'inline' && (c.overflowX !== 'visible' || c.overflowY !== 'visible')) { const r = p.getBoundingClientRect(); cat = { l: Math.max(cat.l, r.left), t: Math.max(cat.t, r.top), r: Math.min(cat.r, r.right), b: Math.min(cat.b, r.bottom) }; }
    }
    if (an) continue;
    rg.selectNodeContents(n);
    for (const r of rg.getClientRects()) { // bỏ 20% trên dưới: phần thừa của chiều cao dòng
      const h = r.height * 0.2, x = { el, t, l: Math.max(r.left, cat.l), t0: Math.max(r.top + h, cat.t), r: Math.min(r.right, cat.r), b: Math.min(r.bottom - h, cat.b) };
      if (x.r - x.l >= 6 && x.b - x.t0 >= 3) o.push(x);
    }
  }
  // mép mờ trên của khung điện thoại không nhận chuột nên elementsFromPoint không thấy: phần đặc (70%) coi như che
  const mep = [...document.querySelectorAll('.mh > .mep.tren')].filter((e) => +getComputedStyle(e).opacity > 0.5).map((e) => e.getBoundingClientRect());
  const da = new Set();
  for (let i = 0; i < o.length; i++) for (let j = i + 1; j < o.length; j++) {
    const a = o[i], b = o[j], l = Math.max(a.l, b.l), r = Math.min(a.r, b.r), t = Math.max(a.t0, b.t0), d = Math.min(a.b, b.b);
    if (r - l < 6 || d - t < 0.3 * Math.min(a.b - a.t0, b.b - b.t0) || (a.el === b.el && a.t === b.t)) continue;
    if (!!a.el.closest('.cuon') !== !!b.el.closest('.cuon') && mep.some((m) => (t + d) / 2 < m.top + m.height * 0.7 && (l + r) / 2 > m.left && (l + r) / 2 < m.right)) continue;
    const k = `"${a.t.slice(0, 28)}" đè "${b.t.slice(0, 28)}"`; if (da.has(k)) continue;
    const chong = document.elementsFromPoint((l + r) / 2, (t + d) / 2), ia = chong.indexOf(a.el), ib = chong.indexOf(b.el);
    if (ia < 0 || ib < 0) continue;
    const duoi = Math.max(ia, ib);
    if (chong.slice(0, duoi).some((x) => !x.contains(chong[duoi]) && (dac(x) || kinh(x)))) continue;
    da.add(k); so++; if (mau.length < 4) mau.push(k);
  }
  return { so, mau };
}

export function doUiux(coarse) {
  const W = innerWidth, H = innerHeight;
  const doc = document.documentElement;
  const tran = Math.max(doc.scrollWidth, document.body ? document.body.scrollWidth : 0) - W;
  const name = (el) => {
    const t = (el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent || el.value || '').trim().replace(/\s+/g, ' ');
    return `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${t ? ' "' + t.slice(0, 28) + '"' : ''}`;
  };
  const visible = (el, r) => {
    if (r.width < 1 || r.height < 1) return false;
    if (r.bottom < 0 || r.right < 0 || r.left > W) return false;
    for (let p = el; p && p !== doc; p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) return false;
    }
    return true;
  };
  // ẩn cho mắt nhưng còn cho trình đọc (sr-only, skip link chưa focus): 1x1, clip, hoặc nằm ngoài màn
  const srOnly = (el, r) => {
    if (r.width <= 2 && r.height <= 2) return true;
    const cs = getComputedStyle(el);
    return cs.position === 'absolute' && (/rect\(0/.test(cs.clip) || cs.clipPath === 'inset(50%)');
  };
  // chữ viết tắt trong avatar: ≤ 3 ký tự hoa / số, trong khung gần vuông ≤ 40px bo tròn
  const isAvatar = (el, t) => {
    if (t.length > 3 || !/^[\p{Lu}\d]+$/u.test(t)) return false;
    for (let p = el, i = 0; p && i < 3; p = p.parentElement, i++) {
      const r = p.getBoundingClientRect(); const cs = getComputedStyle(p);
      if (r.width <= 40 && Math.abs(r.width - r.height) <= 4 && (parseFloat(cs.borderTopLeftRadius) >= r.width / 2 - 1 || cs.borderTopLeftRadius.endsWith('%'))) return true;
    }
    return false;
  };

  // cỡ chữ nhỏ nhất của chữ đang hiện
  let minFont = null, minMau = '', duoi12 = 0, duoi11 = 0, soChu = 0, avatar = 0;
  const mauDuoi11 = [];
  const seen = new Set();
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    const t = n.nodeValue.trim();
    const el = n.parentElement;
    if (!t || !el || seen.has(el)) continue;
    seen.add(el);
    if (el.closest('script, style, noscript, template, [aria-hidden="true"], .sr-only, .visually-hidden')) continue;
    const r = el.getBoundingClientRect();
    if (!visible(el, r)) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 12 && isAvatar(el, t)) { avatar++; continue; }
    soChu++;
    if (fs < 12) duoi12++;
    if (fs < 11) { duoi11++; if (mauDuoi11.length < 4) mauDuoi11.push(`"${t.slice(0, 24)}" ${fs}px`); }
    if (minFont === null || fs < minFont) { minFont = fs; minMau = t.slice(0, 30); }
  }

  // vùng bấm
  const nguong = coarse ? 44 : 24;
  const SEL = 'a[href], button, input:not([type="hidden"]), select, textarea, summary, [role="button"], [role="link"], [role="tab"], [role="checkbox"], [role="radio"], [role="switch"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="combobox"], [role="slider"], [role="treeitem"], [tabindex]:not([tabindex="-1"])';
  const all = [];
  for (const el of document.querySelectorAll(SEL)) {
    const r = el.getBoundingClientRect();
    if (!visible(el, r) || srOnly(el, r)) continue;
    const cs = getComputedStyle(el);
    // ngoại lệ 2.5.8: link nằm trong câu văn
    if (el.tagName === 'A' && cs.display === 'inline') {
      const p = el.parentElement;
      if (p && (p.textContent || '').trim().length > (el.textContent || '').trim().length + 10) continue;
    }
    // phần tử con nằm trong phần tử bấm khác (vd svg trong button) đã được đếm ở cha
    if (el.parentElement && el.parentElement.closest(SEL)) continue;
    // kích thước layout (CSS px, bỏ qua transform của khung xem trước / animation); SVG không có offsetWidth
    let box = el.offsetWidth ? { width: el.offsetWidth, height: el.offsetHeight } : r;
    if (el.type === 'checkbox' || el.type === 'radio' || el.getAttribute('role') === 'checkbox') {
      const lab = el.closest('label') || (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`));
      if (lab) { if (lab.offsetWidth * lab.offsetHeight > box.width * box.height) box = { width: lab.offsetWidth, height: lab.offsetHeight }; }
    }
    all.push({ el, r, box, cx: r.left + r.width / 2, cy: r.top + r.height / 2 });
  }
  const small = (t, n) => t.box.width < n - 0.5 || t.box.height < n - 0.5;
  // WCAG 2.5.8 ngoại lệ khoảng cách: vòng tròn đường kính 24 quanh tâm đích nhỏ không chạm đích khác, không chạm vòng của đích nhỏ khác
  const distToRect = (x, y, r) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
  const nho = [], satNhau = [];
  for (const t of all) {
    if (!small(t, nguong)) continue;
    nho.push(t);
    if (!small(t, 24)) continue; // 24–43 ở cảm ứng: chỉ trượt luật 44 của skill, không trượt WCAG
    const hit = all.some((o) => o !== t && !o.el.contains(t.el) && !t.el.contains(o.el) && (small(o, 24) ? Math.hypot(o.cx - t.cx, o.cy - t.cy) < 24 : distToRect(t.cx, t.cy, o.r) < 12));
    if (hit) satNhau.push(t);
  }

  // bị đẩy khỏi khung nhìn: đích bấm vượt mép phải của khung cắt gần nhất (hoặc của màn). Thử thật 27/11: thanh công cụ
  // làm <main> cuộn ngang ẩn (overflow-x:auto, không thanh cuộn) — tràn ngang của document = 0 nên đo cũ bỏ sót.
  // Miễn: nằm trong bảng / lưới / dải tab tự cuộn (mẫu chấp nhận; khung quanh bảng thì không miễn).
  const catMep = [];
  for (const t of all) {
    if (t.r.left >= W) continue;
    let clipR = W;
    for (let p = t.el.parentElement; p && p !== doc; p = p.parentElement) { if (getComputedStyle(p).overflowX !== 'visible') { clipR = Math.min(W, p.getBoundingClientRect().right); break; } }
    if (t.r.right <= clipR + 2) continue;
    if (t.el.closest('table, [role="grid"], [role="treegrid"], [role="tablist"]')) continue;
    catMep.push(`${name(t.el)} (${Math.round(t.r.right - clipR)}px ngoài khung)`);
  }
  // khung lớn (≥ 50% bề ngang) cuộn ngang ẩn
  const khungCuon = [];
  for (const el of document.querySelectorAll('main, main *, [role="main"], #root > *, #root > * > *')) {
    const cs = getComputedStyle(el); if (!/(auto|scroll)/.test(cs.overflowX)) continue;
    const r = el.getBoundingClientRect(); if (r.width < W * 0.5 || el.scrollWidth <= el.clientWidth + 1) continue;
    if (el.querySelector(':scope > table, :scope > [role="grid"]')) continue; // khung bọc riêng bảng
    khungCuon.push(`${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''} ${el.clientWidth}→${el.scrollWidth}px`);
  }

  // Thử thật 27/11 (luật 05 / qđ 26, máy cũ không đo): tiền viết tắt ("5 tr", "18,5 tr", "191 tr") và mã / tiền / ngày
  // bị bẻ thành nhiều dòng trong ô ("DH-" / "2026-" / "0143"). Nhãn trục biểu đồ (chữ trong <svg>) được miễn rút gọn.
  const TIEN_TAT = /(^|[\s(·])\d{1,3}(?:[.,]\d{1,2})?\s?(?:tr|triệu|tỷ|ty|k|K|M|B)(?=$|[\s/)·.,])/;
  const MA = /^[A-Z]{1,5}-[A-Z0-9][\w-]{2,}$/, TIEN = /^\d{1,3}(?:\.\d{3})+\s?[₫đ]$/, NGAY = /^\d{2}\/\d{2}\/\d{4}$/;
  const tienTat = [], voDong = [], tranKhung = [];
  const tw2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const rg = document.createRange();
  for (let n = tw2.nextNode(); n; n = tw2.nextNode()) {
    const t = n.nodeValue.trim(); const el = n.parentElement;
    // KHÔNG bỏ aria-hidden: số gọn hiện cho mắt + số đủ ở sr-only (omni-flow order-paid-cell) vẫn là tiền viết tắt nhìn thấy
    if (!t || !el || el.closest('svg, script, style, .sr-only')) continue;
    const r = el.getBoundingClientRect(); if (!visible(el, r)) continue;
    const mt = (' ' + t).match(TIEN_TAT);
    if (mt) { const v = mt[0].replace(/^[\s(·]+/, ''); if (tienTat.length < 6 && !tienTat.includes(v)) tienTat.push(v); }
    if ((MA.test(t) || TIEN.test(t) || NGAY.test(t)) && t.length <= 24) {
      rg.selectNodeContents(n); const lines = new Set([...rg.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top)));
      if (lines.size > 1 && voDong.length < 6) voDong.push(`"${t}" ${lines.size} dòng`);
      // chữ thiết yếu tràn khỏi khung có viền / nền của nó (thử thật 27/11: "16.900.000 ₫" đè sang thẻ bên ở 768 — cả máy
      // lẫn engine đều sót, chỉ lượt mắt thấy)
      const tr = rg.getBoundingClientRect();
      if (!el.closest('table, [role="grid"]')) for (let p = el, i = 0; p && p !== document.body && i < 6; p = p.parentElement, i++) {
        const pc = getComputedStyle(p);
        if (parseFloat(pc.borderLeftWidth) > 0 || (pc.backgroundColor !== 'rgba(0, 0, 0, 0)' && pc.backgroundColor !== 'transparent')) {
          const pr = p.getBoundingClientRect(), pad = parseFloat(pc.borderRightWidth) || 0;
          if (tr.right > pr.right - pad + 1 || tr.left < pr.left - 1) { if (tranKhung.length < 6) tranKhung.push(`"${t}" (${Math.round(Math.max(tr.right - pr.right, pr.left - tr.left))}px)`); }
          break;
        }
      }
    }
  }

  // ngôn ngữ, viewport khoá zoom, ảnh màn đầu đặt loading="lazy" (WCAG 3.1.1 / 1.4.4, 10 §2)
  const lang = (doc.getAttribute('lang') || '').trim();
  const vpMeta = document.querySelector('meta[name="viewport"]')?.getAttribute('content') || '';
  const maxScaleM = vpMeta.match(/maximum-scale\s*=\s*([\d.]+)/i);
  const viewportLock = /user-scalable\s*=\s*(?:no|0)\b/i.test(vpMeta) || (maxScaleM && Number(maxScaleM[1]) < 2) ? vpMeta : '';
  const lcpLazy = [];
  for (const img of document.querySelectorAll('img[loading="lazy"]')) {
    const r = img.getBoundingClientRect();
    if (visible(img, r) && r.top < H && r.bottom > 0 && r.width >= 160 && r.height >= 120) {
      lcpLazy.push(`${(img.getAttribute('alt') || img.getAttribute('src') || 'img').slice(0, 32)} (${Math.round(r.width)}x${Math.round(r.height)})`);
    }
  }

  return {
    tienTat, voDong, tranKhung, lang, viewportLock, lcpLazy: lcpLazy.slice(0, 4),
    tranNgang: tran > 1 ? tran : 0,
    catMep: catMep.length, catMepMau: catMep.slice(0, 4), khungCuon: khungCuon.slice(0, 3),
    chuNhoNhat: minFont, chuNhoNhatMau: minMau, chuDuoi12: duoi12, chuDuoi11: duoi11, chuDuoi11Mau: mauDuoi11, chuAvatar: avatar, soKhoiChu: soChu,
    nguongBam: nguong, soDichBam: all.length, bamNho: nho.length, bamNhoMau: nho.filter((t) => !satNhau.includes(t)).slice(0, 6).map((t) => `${name(t.el)} ${Math.round(t.box.width)}x${Math.round(t.box.height)}`),
    bamSatNhau: satNhau.length, bamSatNhauMau: satNhau.slice(0, 6).map((t) => `${name(t.el)} ${Math.round(t.box.width)}x${Math.round(t.box.height)}`),
    nenTrang: getComputedStyle(document.body).backgroundColor,
    colorScheme: getComputedStyle(doc).colorScheme || 'normal',
    lopToi: doc.classList.contains('dark') || doc.dataset.theme === 'dark',
    cao: H,
  };
}
