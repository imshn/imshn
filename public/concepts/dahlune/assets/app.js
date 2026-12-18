/* Dahlune concept store: all interaction in one small vanilla script. */
(function () {
  'use strict';
  var D = window.DAHLUNE || { base: '', rates: {}, products: {} };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('dahlune:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('dahlune:' + k, JSON.stringify(v)); } catch (e) {} }
  };
  var aed = function (n) { return 'AED ' + Math.round(n).toLocaleString('en-US'); };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Analytics: GA4 plus a per-prospect code from ?r= ---------- */
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  var params = new URLSearchParams(location.search);
  var ref = (params.get('r') || '').replace(/[^a-z0-9_-]/gi, '').slice(0, 40);
  var firstHit = false;
  try {
    if (ref) { if (sessionStorage.getItem('dahlune:ref') !== ref) firstHit = true; sessionStorage.setItem('dahlune:ref', ref); }
    else ref = sessionStorage.getItem('dahlune:ref') || '';
  } catch (e) {}
  window.gtag('js', new Date());
  window.gtag('config', 'G-D4YX727XVQ', {
    page_title: document.title,
    content_group: 'dahlune_demo',
    prospect: ref || undefined
  });
  function track(name, extra) {
    var p = { demo: 'dahlune', page_path: location.pathname };
    if (ref) p.prospect = ref;
    for (var k in extra || {}) p[k] = extra[k];
    window.gtag('event', name, p);
  }
  if (ref) track(firstHit ? 'prospect_open' : 'prospect_page', { prospect_page: location.pathname });
  // Depth: how far a visitor scrolls, once per step.
  var depthSent = {};
  window.addEventListener('scroll', function () {
    var h = document.documentElement;
    var pct = (h.scrollTop + innerHeight) / h.scrollHeight;
    [50, 90].forEach(function (s) { if (pct * 100 >= s && !depthSent[s]) { depthSent[s] = 1; track('demo_scroll', { percent: s }); } });
  }, { passive: true });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-track]');
    if (t) track('demo_' + t.getAttribute('data-track'));
  });
  // Keep the prospect code on links inside the demo so every page view carries it.
  if (ref) $$('a[href^="' + D.base + '"]').forEach(function (a) {
    var u = new URL(a.href, location.href); u.searchParams.set('r', ref); a.href = u.pathname + u.search + u.hash;
  });

  /* ---------- Notice ---------- */
  var notice = $('#notice');
  if (notice) {
    if (store.get('notice-hidden', false)) notice.hidden = true;
    var dismiss = $('[data-dismiss]', notice);
    if (dismiss) dismiss.addEventListener('click', function () { notice.hidden = true; store.set('notice-hidden', true); });
  }

  /* ---------- Nav shadow ---------- */
  var nav = $('#nav');
  var onScroll = function () { if (nav) nav.classList.toggle('is-scrolled', scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Panels: menu, bag, filters ---------- */
  var scrim = $('[data-scrim]');
  var openPanel = null, lastFocus = null;
  function open(id) {
    var p = document.getElementById(id); if (!p) return;
    close(true);
    lastFocus = document.activeElement;
    p.classList.add('is-open'); p.setAttribute('aria-hidden', 'false');
    scrim && scrim.classList.add('is-on');
    document.body.style.overflow = 'hidden';
    $$('[data-open="' + id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    openPanel = p;
    setTimeout(function () { var f = $('button, a, input', p); f && f.focus(); }, 60);
  }
  function close(silent) {
    if (!openPanel) return;
    openPanel.classList.remove('is-open'); openPanel.setAttribute('aria-hidden', 'true');
    $$('[data-open="' + openPanel.id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    scrim && scrim.classList.remove('is-on');
    document.body.style.overflow = '';
    openPanel = null;
    if (!silent && lastFocus) lastFocus.focus();
  }
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); open(o.getAttribute('data-open')); return; }
    if (e.target.closest('[data-close]') || e.target === scrim) close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); closeZoom(); } });

  /* ---------- Bag ---------- */
  var bag = store.get('bag', []);
  function bagCount() { return bag.reduce(function (n, l) { return n + l.qty; }, 0); }
  function renderBag() {
    var c = $('[data-bag-count]'); var n = bagCount();
    if (c) { c.textContent = n; c.classList.toggle('is-on', n > 0); }
    var lines = $('[data-bag-lines]'), foot = $('[data-bag-foot]');
    if (!lines) return;
    if (!bag.length) {
      lines.innerHTML = '<div class="bag-empty"><p>Your bag is empty.</p><a class="btn btn--quiet" href="' + D.base + '/collection.html">Shop the collection</a></div>';
      foot.hidden = true; return;
    }
    var total = 0;
    lines.innerHTML = bag.map(function (l, i) {
      var p = D.products[l.id]; if (!p) return '';
      var unit = l.price || p.price; total += unit * l.qty;
      var meta = [l.metal ? l.metal.charAt(0).toUpperCase() + l.metal.slice(1) + ' gold' : p.karat, l.size ? 'Size ' + l.size : ''].filter(Boolean).join(', ');
      return '<div class="bag-line"><img src="' + p.img + '" alt="" width="88" height="110">' +
        '<div><h3>' + p.name + '</h3><p>' + meta + '</p>' +
        '<div class="qty"><button type="button" data-q="' + i + '" data-d="-1" aria-label="One less">−</button><span>' + l.qty + '</span><button type="button" data-q="' + i + '" data-d="1" aria-label="One more">+</button></div>' +
        '<button class="remove" type="button" data-rm="' + i + '">Remove</button></div>' +
        '<span class="price num">' + aed(unit * l.qty) + '</span></div>';
    }).join('');
    foot.hidden = false;
    $('[data-bag-total]').textContent = aed(total);
  }
  function addToBag(id, opts) {
    opts = opts || {};
    var found = bag.filter(function (l) { return l.id === id && l.metal === opts.metal && l.size === opts.size; })[0];
    if (found) found.qty += 1; else bag.push({ id: id, qty: 1, metal: opts.metal || '', size: opts.size || '', price: opts.price || 0 });
    store.set('bag', bag); renderBag();
    var added = $('[data-added]');
    if (added) {
      $('[data-added-text]', added).textContent = D.products[id].name + ' is in your bag';
      added.classList.add('is-on'); playSparkle($('[data-lottie]', added));
    }
    open('bag');
    track('demo_add_to_bag', { item_id: id });
  }
  document.addEventListener('click', function (e) {
    var q = e.target.closest('[data-q]');
    if (q) { var l = bag[+q.dataset.q]; l.qty += +q.dataset.d; if (l.qty < 1) bag.splice(+q.dataset.q, 1); store.set('bag', bag); renderBag(); }
    var rm = e.target.closest('[data-rm]');
    if (rm) { bag.splice(+rm.dataset.rm, 1); store.set('bag', bag); renderBag(); }
    if (e.target.closest('[data-checkout]')) { $('[data-checkout-note]').hidden = false; track('demo_checkout'); }
  });
  renderBag();

  /* ---------- Wishlist ---------- */
  var wish = store.get('wish', []);
  function renderWish() {
    $$('[data-wish]').forEach(function (b) { b.setAttribute('aria-pressed', wish.indexOf(b.dataset.wish) > -1 ? 'true' : 'false'); });
    var c = $('[data-wish-count]'); if (c) { c.textContent = wish.length; c.classList.toggle('is-on', wish.length > 0); }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-wish]'); if (!b) return;
    e.preventDefault();
    var id = b.dataset.wish, i = wish.indexOf(id);
    if (i > -1) wish.splice(i, 1); else { wish.push(id); track('demo_save', { item_id: id }); }
    store.set('wish', wish); renderWish();
    if (typeof applyFilters === 'function') applyFilters();
  });
  renderWish();

  /* ---------- Lottie sparkle (lottie-web, loaded only when needed) ---------- */
  var lottieReady = null;
  function loadLottie() {
    if (lottieReady) return lottieReady;
    lottieReady = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie_light.min.js';
      s.onload = function () { res(window.lottie); }; s.onerror = rej; document.head.appendChild(s);
    });
    return lottieReady;
  }
  function playSparkle(el) {
    if (!el) return;
    if (reduced) { el.innerHTML = '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10Z" fill="#c8a46a"/></svg>'; return; }
    loadLottie().then(function (lottie) {
      el.innerHTML = '';
      lottie.loadAnimation({ container: el, renderer: 'svg', loop: false, autoplay: true, path: D.base + '/assets/sparkle.json' });
    }).catch(function () {});
  }

  /* ---------- Hero entrance and reveals ---------- */
  var hero = $('[data-hero]');
  if (hero) requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('is-in'); }); });
  var reveals = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el, i) {
      // Siblings arriving together are staggered 70ms apart.
      var sib = el.parentElement ? $$(':scope > [data-reveal]', el.parentElement).indexOf(el) : 0;
      el.style.transitionDelay = Math.min(sib, 3) * 70 + 'ms';
      io.observe(el);
    });
  } else reveals.forEach(function (el) { el.classList.add('is-in'); });

  /* ---------- Held stage: the picture follows the step being read ---------- */
  var stage = $('[data-stage]');
  if (stage && 'IntersectionObserver' in window) {
    var frames = $$('.stage__frame img', stage), bars = $$('.stage__progress i', stage), label = $('[data-stage-label]', stage);
    var stepIO = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        var i = +en.target.dataset.step;
        frames.forEach(function (f, j) { f.classList.toggle('is-on', j === i); });
        bars.forEach(function (b, j) { b.classList.toggle('is-on', j <= i); });
        if (label) label.textContent = (i + 1) + ' of ' + frames.length;
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    $$('[data-step]', stage).forEach(function (s) { stepIO.observe(s); });
  }

  /* ---------- Gold price calculator ---------- */
  var calc = $('[data-calc]');
  if (calc) {
    var karat = '21K';
    var w = $('[data-weight]', calc), m = $('[data-making]', calc);
    var upd = function () {
      var gold = +w.value * D.rates[karat], making = +w.value * +m.value, vat = making * 0.05;
      $('[data-weight-out]', calc).textContent = (+w.value).toFixed(1) + ' g';
      $('[data-making-out]', calc).textContent = aed(+m.value);
      $('[data-out-gold]', calc).textContent = aed(gold);
      $('[data-out-making]', calc).textContent = aed(making);
      $('[data-out-vat]', calc).textContent = aed(vat);
      $('[data-out-total]', calc).textContent = aed(gold + making + vat);
    };
    $$('[data-karat]', calc).forEach(function (b) {
      b.addEventListener('click', function () {
        karat = b.dataset.karat;
        $$('[data-karat]', calc).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        upd(); track('demo_calculator');
      });
    });
    w.addEventListener('input', upd); m.addEventListener('input', upd); upd();
  }

  /* ---------- Collection filters ---------- */
  var grid = $('[data-grid]');
  var applyFilters;
  if (grid) {
    var cards = $$('[data-product]', grid);
    var sortSel = $('[data-sort]');
    var allBoxes = function () { return $$('[data-filters] input'); };
    var sync = function (src) { allBoxes().forEach(function (b) { if (b !== src && b.name === src.name && b.value === src.value) b.checked = src.checked; }); };
    applyFilters = function () {
      var sel = {};
      $$('.filters[data-filters]')[0] && $$('input:checked', $$('[data-filters]')[0]).forEach(function (b) { (sel[b.name] = sel[b.name] || []).push(b.value); });
      var shown = 0;
      cards.forEach(function (c) {
        var ok = true;
        if (sel.cat && sel.cat.indexOf(c.dataset.cat) < 0) ok = false;
        if (sel.metal && !sel.metal.some(function (mm) { return c.dataset.metals.split(' ').indexOf(mm) > -1; })) ok = false;
        if (sel.price && !sel.price.some(function (r) { var a = r.split('-'); return +c.dataset.price >= +a[0] && +c.dataset.price < +a[1]; })) ok = false;
        if (sel.saved && wish.indexOf(c.dataset.product) < 0) ok = false;
        c.hidden = !ok; if (ok) shown++;
      });
      $('[data-result-count]').textContent = shown;
      $('[data-empty]').hidden = shown > 0;
      var order = cards.slice();
      var v = sortSel.value;
      if (v === 'low') order.sort(function (a, b) { return a.dataset.price - b.dataset.price; });
      if (v === 'high') order.sort(function (a, b) { return b.dataset.price - a.dataset.price; });
      if (v === 'weight') order.sort(function (a, b) { return D.products[b.dataset.product].weight - D.products[a.dataset.product].weight; });
      order.forEach(function (c) { grid.insertBefore(c, $('[data-empty]')); });
    };
    document.addEventListener('change', function (e) {
      if (e.target.closest('[data-filters]')) { sync(e.target); applyFilters(); track('demo_filter'); }
    });
    sortSel.addEventListener('change', applyFilters);
    $('[data-clear]').addEventListener('click', function () { allBoxes().forEach(function (b) { b.checked = false; }); applyFilters(); });
    var fromHash = function () {
      var preset = location.hash.replace('#', '');
      if (!preset) return;
      allBoxes().forEach(function (b) { b.checked = (b.name === 'cat' && b.value === preset) || (b.name === 'saved' && preset === 'saved'); });
    };
    fromHash(); applyFilters();
    window.addEventListener('hashchange', function () { fromHash(); applyFilters(); });
  }

  /* ---------- Product page ---------- */
  var pdp = $('[data-pdp]');
  if (pdp) {
    var id = pdp.dataset.pdp, P = D.products[id], metal = P.metals[0], size = '';
    var metalName = $('[data-metal-name]');
    // White and rose gold are alloyed with a little more work: a small making surcharge.
    var priceFor = function () { return P.price + (metal === 'yellow' ? 0 : Math.round(P.weight * 6 / 5) * 5); };
    var showPrice = function () { $$('[data-price-out]').forEach(function (el) { el.textContent = aed(priceFor()); }); };
    $$('[data-metal]', pdp).forEach(function (b) {
      b.addEventListener('click', function () {
        metal = b.dataset.metal;
        $$('[data-metal]', pdp).forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
        if (metalName) metalName.textContent = metal.charAt(0).toUpperCase() + metal.slice(1) + ' gold';
        showPrice();
      });
    });
    $$('[data-size]', pdp).forEach(function (b) {
      b.addEventListener('click', function () {
        size = b.dataset.size;
        $$('[data-size]', pdp).forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
        var err = $('[data-size-err]'); if (err) err.hidden = true;
      });
    });
    $$('[data-add]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (P.size && !size) {
          var err = $('[data-size-err]'); if (err) err.hidden = false;
          var first = $('[data-size]:not(:disabled)', pdp);
          if (first) { first.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); setTimeout(function () { first.focus(); }, 300); }
          return;
        }
        addToBag(id, { metal: metal, size: size, price: priceFor() });
      });
    });
    showPrice();
    // Sticky buy bar on phones once the main button scrolls away.
    var bar = $('[data-buy-bar]'), mainBtn = $('.buy [data-add]');
    if (bar && mainBtn && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { bar.classList.toggle('is-on', !en[0].isIntersecting && en[0].boundingClientRect.top < 0); }).observe(mainBtn);
    }
    track('demo_view_item', { item_id: id });
  } else {
    // Quick add buttons elsewhere are not used; product cards link to their page.
  }

  /* ---------- Zoom ---------- */
  var zoomView = $('[data-zoom-view]');
  function closeZoom() { if (zoomView) zoomView.classList.remove('is-on'); }
  if (zoomView) {
    $$('[data-zoom]').forEach(function (f) {
      f.setAttribute('tabindex', '0'); f.setAttribute('role', 'button'); f.setAttribute('aria-label', 'Zoom photograph');
      var go = function () { var i = $('img', f); $('img', zoomView).src = i.currentSrc.replace(/w=\d+/, 'w=2000').replace(/&h=\d+/, ''); zoomView.classList.add('is-on'); };
      f.addEventListener('click', go);
      f.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    zoomView.addEventListener('click', closeZoom);
  }

  /* ---------- Booking form ---------- */
  var form = $('[data-book]');
  if (form) {
    var slot = '';
    var date = $('#f-date');
    var today = new Date(); date.min = today.toISOString().slice(0, 10);
    $$('[data-slot]', form).forEach(function (b) {
      b.addEventListener('click', function () {
        slot = b.dataset.slot;
        $$('[data-slot]', form).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $('[data-slot-err]').hidden = true;
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, firstBad = null;
      $$('[required]', form).forEach(function (inp) {
        var f = inp.closest('.field'), bad = !inp.value.trim() || (inp.type === 'tel' && inp.value.replace(/\D/g, '').length < 7);
        f.classList.toggle('is-bad', bad); $('.err', f).hidden = !bad;
        if (bad) { ok = false; firstBad = firstBad || inp; }
      });
      if (!slot) { $('[data-slot-err]').hidden = false; ok = false; firstBad = firstBad || $('[data-slot]', form); }
      if (!ok) { firstBad.focus(); return; }
      var d = new Date(date.value + 'T00:00');
      var nice = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
      form.hidden = true;
      var done = $('[data-done]'); done.classList.add('is-on');
      $('[data-done-text]').textContent = $('#f-for').value + ' viewing on ' + nice + ' at ' + slot + '. In a live store the boutique would confirm this on WhatsApp.';
      playSparkle($('[data-lottie]', done));
      done.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
      track('demo_booking');
    });
  }

  /* ---------- Newsletter ---------- */
  var news = $('[data-news]');
  if (news) news.addEventListener('submit', function (e) { e.preventDefault(); news.hidden = true; $('[data-news-done]').hidden = false; track('demo_newsletter'); });

  /* ---------- Open now, in Dubai time (UTC+4) ---------- */
  $$('[data-open-now]').forEach(function (el) {
    var now = new Date(Date.now() + (new Date().getTimezoneOffset() + 240) * 60000);
    var day = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
    var openAt = day === 5 ? 16 * 60 : 10 * 60, closeAt = 22 * 60;
    var isOpen = mins >= openAt && mins < closeAt;
    el.classList.toggle('is-closed', !isOpen);
    $('span', el).textContent = isOpen ? 'Open now, until 22:00 Dubai time' : 'Closed now, opens at ' + (mins >= closeAt ? (day === 4 ? '16:00' : '10:00') + ' tomorrow' : (day === 5 ? '16:00' : '10:00'));
  });

  /* ---------- English and Arabic ---------- */
  var AR = {
    notice_by: 'تصميم وتنفيذ محمد شاهنواز.', notice_link: 'شاهد كيف صُنع',
    nav_collection: 'المجموعة', nav_bridal: 'العرائس', nav_atelier: 'المشغل', nav_visit: 'زيارة المتجر',
    cta_book: 'احجزي موعداً خاصاً', cta_shop: 'تسوّقي المجموعة', cta_wa: 'راسلينا على واتساب', cta_bridal: 'احجزي موعد العروس',
    hero_h1: 'مجوهرات راقية من دبي', hero_lead: 'أطقم عرائس، ذهب عيار ٢١ و٢٢، وألماس معتمد، بسعر الوزن حسب سعر الذهب اليوم.',
    hero_terms: 'توصيل مجاني داخل الإمارات والكويت. تعديل المقاس مجاناً خلال ٣٠ يوماً.',
    cats_h2: 'ابدئي بما تبحثين عنه', best_h2: 'الأكثر طلباً هذا الموسم', bridal_h2: 'أطقم عرائس على مقاسك',
    process_h2: 'من الرسم إلى القطعة التي ترتدينها', price_h2: 'السعر بالوزن، بكل وضوح', atelier_h2: 'موزونة ومدموغة وموقّعة',
    services_h2: 'بعد الشراء', visit_h2: 'زوري المتجر', close_h2: 'شاهدي القطع بنفسك قبل أن تقرّري',
    coll_h1: 'المجموعة', bag_title: 'حقيبتك'
  };
  var EN = {};
  $$('[data-i18n]').forEach(function (el) { if (!EN[el.dataset.i18n]) EN[el.dataset.i18n] = el.textContent; });
  function setLang(l) {
    var ar = l === 'ar';
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(function (el) { var k = el.dataset.i18n; var v = ar ? AR[k] : EN[k]; if (v) el.textContent = v; });
    $$('[data-lang]').forEach(function (b) { b.textContent = ar ? 'English' : 'عربي'; b.setAttribute('aria-label', ar ? 'Switch to English' : 'Switch to Arabic'); });
    store.set('lang', l);
  }
  $$('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { var next = document.documentElement.lang === 'ar' ? 'en' : 'ar'; setLang(next); track('demo_language', { lang: next }); });
  });
  if (store.get('lang', 'en') === 'ar') setLang('ar');
})();
