/* Bộ kit artifact Viomni: chuyển màn, sáng/tối, co khung máy 410×864 theo cột,
   chip/tab bấm được, đọc #<màn>[-dark|-light] để chụp kiểm. Không phụ thuộc thư viện. */
(function () {
  const root = document.documentElement;
  const POINTS = window.KIT_POINTS || {}; // { man: { o: [...], p: [...] } } — tối đa 3 ý ngắn mỗi bên
  const X = '<svg class="i"><use href="#i-x"/></svg>', V = '<svg class="i"><use href="#i-check"/></svg>';
  const segBtns = document.querySelectorAll('[data-screen]');
  const ulO = document.querySelector('[data-pts="o"]'), ulP = document.querySelector('[data-pts="p"]');
  const screens = [...new Set([...document.querySelectorAll('.scr[data-s]')].map(s => s.dataset.s))];

  function show(s) {
    if (!screens.includes(s)) s = screens[0];
    document.querySelectorAll('.scr[data-s]').forEach(el => { el.hidden = el.dataset.s !== s; });
    segBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.screen === s)));
    const p = POINTS[s];
    if (ulO) ulO.innerHTML = p ? p.o.map(t => '<li>' + X + t + '</li>').join('') : '';
    if (ulP) ulP.innerHTML = p ? p.p.map(t => '<li>' + V + t + '</li>').join('') : '';
  }
  segBtns.forEach(b => b.addEventListener('click', () => show(b.dataset.screen)));

  const thBtns = document.querySelectorAll('[data-th]');
  function syncTh() {
    const cur = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    thBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.th === cur)));
  }
  thBtns.forEach(b => b.addEventListener('click', () => { root.dataset.theme = b.dataset.th; syncTh(); }));
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncTh); } catch (e) {}

  // Màn dưới sheet: <div class="under" data-clone="id-màn"></div> chép lại màn đó.
  document.querySelectorAll('.under[data-clone]').forEach(u => {
    const src = document.getElementById(u.dataset.clone);
    if (src) [...src.children].forEach(c => u.appendChild(c.cloneNode(true)));
  });

  // Chip chọn một (.pm) và thanh tab (.p .tabs) bấm thử được.
  document.querySelectorAll('.p .pm').forEach(g => {
    const bs = g.querySelectorAll('button');
    bs.forEach(b => b.addEventListener('click', () => bs.forEach(x => x.setAttribute('aria-pressed', String(x === b)))));
  });
  // Thanh tab: mục đang chọn icon ĐẶC (#t-…-f) + nhãn mực, mục khác icon NÉT (#t-…).
  function tabIcon(item, on) {
    const u = item.querySelector('svg.tb use');
    if (!u) return;
    const h = (u.getAttribute('href') || '').replace(/-f$/, '');
    u.setAttribute('href', on ? h + '-f' : h);
  }
  document.querySelectorAll('.p .tabs').forEach(t => {
    const items = t.querySelectorAll(':scope > span');
    items.forEach(s => {
      tabIcon(s, s.classList.contains('on'));
      s.addEventListener('click', () => items.forEach(x => { x.classList.toggle('on', x === s); tabIcon(x, x === s); }));
    });
  });

  function fit() {
    document.querySelectorAll('.ph-hold').forEach(h => {
      const s = Math.min(1, h.clientWidth / 410), ph = h.querySelector('.phone');
      ph.style.transform = s < 1 ? 'scale(' + s + ')' : '';
      h.style.height = (864 * s) + 'px';
    });
  }
  try { new ResizeObserver(fit).observe(document.querySelector('.stage')); } catch (e) { addEventListener('resize', fit); }
  fit();

  function fromHash() {
    const raw = (location.hash || '').slice(1), m = raw.match(/^(.*?)-?(dark|light)?$/);
    if (m[2]) root.dataset.theme = m[2];
    show(m[1]); syncTh();
  }
  addEventListener('hashchange', fromHash);
  fromHash();
})();
