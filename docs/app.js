/* ============================================================
   Shulker Barrel — progressive enhancement.
   Page is fully readable without this file.
   ============================================================ */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var html = document.documentElement;
  var lang = html.lang === 'en' ? 'en' : 'ar';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var small = window.matchMedia('(max-width: 640px)');

  /* ---------- 1) language toggle (ar / en) ---------- */
  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'ar';
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-ar]').forEach(function (el) {
      var v = el.getAttribute('data-' + lang);
      if (v == null) return;
      // Some strings carry inline <code>/<span> markup; data-en already
      // contains the markup, so a straight innerHTML swap is correct.
      el.innerHTML = v;
    });
    var lab = $('#lang-label'); if (lab) lab.textContent = lang === 'ar' ? 'EN' : 'ع';
    var th = $('#theme-toggle');
    if (th) th.setAttribute('aria-label', lang === 'ar' ? 'الوضع الليلي' : 'Dark mode');
    var lg = $('#lang-toggle');
    if (lg) lg.setAttribute('aria-label', lang === 'ar' ? 'English' : 'العربية');
    try { localStorage.setItem('sb-lang', lang); } catch (e) {}
    refreshLabels();
    if (window.sbDemoRefresh) window.sbDemoRefresh();
  }
  var langBtn = $('#lang-toggle');
  if (langBtn) langBtn.addEventListener('click', function () { applyLang(lang === 'ar' ? 'en' : 'ar'); });

  /* ---------- 2) dark / light ---------- */
  var themeBtn = $('#theme-toggle');
  function syncTheme() {
    var dark = html.dataset.theme === 'dark';
    if (themeBtn) themeBtn.setAttribute('aria-pressed', String(dark));
  }
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    html.dataset.theme = next;
    try { localStorage.setItem('sb-theme', next); } catch (e) {}
    syncTheme();
  });
  syncTheme();

  /* ---------- 3) scroll story: rotate first, then descend ---------- */
  var hero = $('#hero');
  var ticking = false;
  function update() {
    ticking = false;
    if (!hero) return;
    if (reduce.matches || small.matches) { hero.style.setProperty('--p', '0'); return; }
    var span = hero.offsetHeight - window.innerHeight;
    var p = span > 0 ? Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / span)) : 0;
    hero.style.setProperty('--p', p.toFixed(4));
    window.dispatchEvent(new CustomEvent('hero-progress', { detail: p }));
    var shown = Math.round((p < 0.58 ? p / 0.58 : 1) * 360);
    var angle = $('#angle');
    if (angle) angle.textContent = (shown < 100 ? (shown < 10 ? '00' : '0') : '') + shown + '°';
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  reduce.addEventListener && reduce.addEventListener('change', onScroll);
  small.addEventListener && small.addEventListener('change', onScroll);
  update();

  /* ---------- 4) 27-slot interactive inspector ---------- */
  var grid = $('#grid');
  var count = $('#count');
  var tip = $('#tip');
  var tipList = $('#tip-list');
  var tipMore = $('#tip-more');
  var controls = $('.demo__controls');
  var store = $('#items');
  var palette = store && store.content ? Array.prototype.slice.call(store.content.children) : [];
  var nextIdx = 0;
  var stash = null;

  if (!grid) return;
  if (controls) controls.hidden = false;

  function slots() { return $$('.slot', grid); }
  function filled() { return slots().filter(function (s) { return !!s.dataset.name; }); }
  function itemsFromSlots() {
    return filled().map(function (s) { return { name: s.dataset.name, n: s.dataset.n || '1' }; });
  }
  function label(i, name, n) {
    if (lang === 'en') return 'Slot ' + i + (name ? ': ' + name + ' ×' + n : ' empty');
    return 'خانة ' + i + (name ? ': ' + name + ' ×' + n : ' فارغة');
  }
  function renderTip(items) {
    if (!tipList) return;
    var shown = items.slice(0, 5);
    tipList.innerHTML = shown.map(function (it) {
      return '<li><span>' + it.name + '</span><span dir="ltr">×' + it.n + '</span></li>';
    }).join('');
    if (tipMore) {
      var rest = items.length - shown.length;
      tipMore.hidden = rest <= 0;
      tipMore.textContent = rest > 0 ? '+' + rest + ' more' : '';
    }
  }
  function refresh() {
    if (count) count.textContent = filled().length + ' / 27';
    renderTip(itemsFromSlots());
  }
  function findArt(name) {
    return palette.filter(function (p) { return p.dataset.name === name; })[0];
  }
  function clearSlot(slot) {
    slot.innerHTML = '';
    delete slot.dataset.name; delete slot.dataset.n;
    slot.setAttribute('aria-label', label(slots().indexOf(slot) + 1));
  }
  function putItem(slot, item) {
    var art = findArt(item.dataset.name);
    slot.innerHTML = (art ? art.innerHTML : '') + '<b class="slot__n" dir="ltr">' + (item.dataset.n || '') + '</b>';
    slot.dataset.name = item.dataset.name;
    slot.dataset.n = item.dataset.n || '1';
    slot.setAttribute('aria-label', label(slots().indexOf(slot) + 1, item.dataset.name, item.dataset.n));
  }
  grid.addEventListener('click', function (e) {
    var slot = e.target.closest('.slot');
    if (!slot) return;
    stash = null;
    if (tip) tip.classList.remove('is-active');
    if (slot.dataset.name) clearSlot(slot);
    else if (palette.length) putItem(slot, palette[nextIdx++ % palette.length]);
    refresh();
  });

  var btnBreak = $('#btn-break');
  if (btnBreak) btnBreak.addEventListener('click', function () {
    stash = itemsFromSlots();
    slots().forEach(clearSlot);
    if (count) count.textContent = '0 / 27';
    renderTip(stash);
    if (tip) tip.classList.add('is-active');
    btnBreak.setAttribute('aria-pressed', 'true');
    var bo = $('#btn-open'); if (bo) bo.setAttribute('aria-pressed', 'false');
  });
  var btnOpen = $('#btn-open');
  if (btnOpen) btnOpen.addEventListener('click', function () {
    if (stash) {
      var empty = slots().filter(function (s) { return !s.dataset.name; });
      stash.forEach(function (it, i) {
        if (!empty[i]) return;
        empty[i].innerHTML = '';
        var art = findArt(it.name);
        empty[i].innerHTML = (art ? art.innerHTML : '') + '<b class="slot__n" dir="ltr">' + it.n + '</b>';
        empty[i].dataset.name = it.name; empty[i].dataset.n = it.n;
        empty[i].setAttribute('aria-label', label(slots().indexOf(empty[i]) + 1, it.name, it.n));
      });
      stash = null;
    }
    refresh();
    if (tip) tip.classList.remove('is-active');
    btnBreak.setAttribute('aria-pressed', 'false');
    btnOpen.setAttribute('aria-pressed', 'true');
  });
  var btnClear = $('#btn-clear');
  if (btnClear) btnClear.addEventListener('click', function () {
    stash = null;
    slots().forEach(clearSlot);
    refresh();
    if (tip) tip.classList.remove('is-active');
    btnBreak.setAttribute('aria-pressed', 'false');
    btnOpen.setAttribute('aria-pressed', 'false');
  });

  function refreshLabels() { refresh(); }
  window.sbDemoRefresh = refresh;
  applyLang(lang);
})();
