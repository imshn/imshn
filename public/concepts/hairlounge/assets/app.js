/* Preview site: language, opening hours, WhatsApp booking, prospect tracking. Plain JS, no libraries. */
(function () {
  'use strict';
  var C = window.PREVIEW;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var params = new URLSearchParams(location.search);

  /* ---------- GA4 with a per-prospect code from ?r= ---------- */
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  var key = 'preview:' + C.slug + ':';
  var ref = (params.get('r') || '').replace(/[^a-z0-9_-]/gi, '').slice(0, 40);
  var firstHit = false;
  try {
    if (ref) { if (sessionStorage.getItem(key + 'ref') !== ref) firstHit = true; sessionStorage.setItem(key + 'ref', ref); }
    else ref = sessionStorage.getItem(key + 'ref') || '';
  } catch (e) {}
  window.gtag('js', new Date());
  window.gtag('config', 'G-D4YX727XVQ', { page_title: document.title, content_group: 'preview_' + C.slug, prospect: ref || undefined });
  function track(name, extra) {
    var p = { demo: C.slug, page_path: location.pathname };
    if (ref) p.prospect = ref;
    for (var k in extra || {}) p[k] = extra[k];
    window.gtag('event', name, p);
  }
  if (ref) track(firstHit ? 'prospect_open' : 'prospect_page', { prospect_page: location.pathname });
  var depthSent = {};
  window.addEventListener('scroll', function () {
    var h = document.documentElement, pct = (h.scrollTop + innerHeight) / h.scrollHeight * 100;
    [50, 90].forEach(function (s) { if (pct >= s && !depthSent[s]) { depthSent[s] = 1; track('demo_scroll', { percent: s }); } });
  }, { passive: true });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-track]');
    if (t) track('demo_' + t.getAttribute('data-track'));
  });

  /* ---------- Language ---------- */
  var lang = 'en';
  try { lang = params.get('lang') === 'ar' ? 'ar' : (localStorage.getItem(key + 'lang') || 'en'); } catch (e) {}
  function t(k) { return (C.t[lang] && C.t[lang][k] != null) ? C.t[lang][k] : C.t.en[k]; }
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('title');
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-label]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-label'))); });
    $$('[data-i18n-title]').forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
    $$('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', C.alt ? C.alt[lang] : ''); });
    $$('[data-wa]').forEach(function (a) { a.href = 'https://wa.me/' + C.phone.replace('+', '') + '?text=' + encodeURIComponent(t('msg_hello')); });
    renderHours(); renderDays(); renderMsg();
  }
  $$('[data-lang-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem(key + 'lang', lang); } catch (e) {}
      track('lang', { lang: lang }); applyLang();
    });
  });

  /* ---------- Time in the business's own time zone ---------- */
  var DAYS = { en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'] };
  var SHORT = { en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], ar: DAYS.ar };
  function nowThere() {
    var f = new Intl.DateTimeFormat('en-US', { timeZone: C.tz, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric' });
    var parts = {}; f.formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    var wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
    return { wd: wd, min: (+parts.hour % 24) * 60 + (+parts.minute), y: +parts.year, m: +parts.month, d: +parts.day };
  }
  function clock(min) {
    var h = Math.floor(min / 60), m = min % 60;
    if (lang === 'ar') { var ar = h < 12 ? 'صباحاً' : (h < 15 ? 'ظهراً' : 'مساءً'); var hh = h % 12 || 12; return hh + (m ? ':' + (m < 10 ? '0' : '') + m : '') + ' ' + ar; }
    var am = h < 12 ? 'am' : 'pm', h12 = h % 12 || 12;
    return h12 + (m ? ':' + (m < 10 ? '0' : '') + m : '') + ' ' + am;
  }
  function slot(wd) { return C.hours[wd]; }
  function statusText() {
    var n = nowThere(), s = slot(n.wd);
    if (Array.isArray(s) && n.min >= s[0] && n.min < s[1]) return { open: true, text: t('open_until').replace('{t}', clock(s[1])) };
    if (Array.isArray(s) && n.min < s[0]) return { open: false, text: t('closed_opens').replace('{t}', clock(s[0])) };
    for (var i = 1; i <= 7; i++) {
      var wd = (n.wd + i) % 7, x = slot(wd);
      if (Array.isArray(x)) {
        var d = i === 1 ? (lang === 'ar' ? 'غداً' : 'tomorrow') : (lang === 'ar' ? 'يوم ' + DAYS.ar[wd] : 'on ' + DAYS.en[wd]);
        return { open: false, text: t('closed_opens_day').replace('{d}', d).replace('{t}', clock(x[0])) };
      }
    }
    return { open: false, text: '' };
  }
  function renderHours() {
    var st = statusText(), n = nowThere();
    $$('[data-status]').forEach(function (el) { el.textContent = st.text; el.classList.toggle('is-open', st.open); });
    $$('[data-today-name]').forEach(function (el) { el.textContent = DAYS[lang][n.wd]; });
    $$('[data-today-hours]').forEach(function (el) {
      var s = slot(n.wd); el.textContent = Array.isArray(s) ? clock(s[0]) + ' – ' + clock(s[1]) : (s === 'oncall' ? t('oncall') : t('closed'));
    });
    var list = $('[data-hours-list]');
    if (!list) return;
    list.innerHTML = '';
    for (var i = 0; i < 7; i++) {
      var wd = (n.wd + i) % 7, s = slot(wd);
      var li = document.createElement('li'); if (i === 0) li.className = 'is-today';
      var a = document.createElement('span'); a.textContent = DAYS[lang][wd];
      var b = document.createElement('span'); b.textContent = Array.isArray(s) ? clock(s[0]) + ' – ' + clock(s[1]) : (s === 'oncall' ? t('oncall') : t('closed'));
      li.appendChild(a); li.appendChild(b); list.appendChild(li);
    }
  }

  /* ---------- Booking: build a WhatsApp message ---------- */
  var form = $('#booking');
  var state = { services: [], day: null, win: null, name: '' };
  function bookableDays() {
    var n = nowThere(), out = [];
    var base = Date.UTC(n.y, n.m - 1, n.d);
    for (var i = 0; out.length < 7 && i < 10; i++) {
      var wd = (n.wd + i) % 7, s = slot(wd);
      if (!Array.isArray(s)) continue;
      if (i === 0 && n.min >= s[1] - 60) continue;
      var dt = new Date(base + i * 864e5);
      out.push({ i: i, wd: wd, date: dt.getUTCDate(), month: dt.getUTCMonth() });
    }
    return out;
  }
  var MONTHS = { en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'] };
  function dayLabel(d, long) {
    var name = d.i === 0 ? t('today') : d.i === 1 ? t('tomorrow') : SHORT[lang][d.wd];
    return long ? name + ', ' + (d.i < 2 ? '' : '') + d.date + ' ' + MONTHS[lang][d.month] : name;
  }
  function renderDays() {
    var box = $('[data-days]'); if (!box) return;
    var days = bookableDays();
    box.innerHTML = '';
    days.forEach(function (d) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip chip--day'; b.setAttribute('aria-pressed', state.day && state.day.i === d.i ? 'true' : 'false');
      var top = document.createElement('span'); top.textContent = dayLabel(d);
      var num = document.createElement('strong'); num.textContent = d.date;
      b.appendChild(num); b.appendChild(top);
      b.addEventListener('click', function () { state.day = d; if (state.win && !winFits(state.win, d)) state.win = null; renderDays(); renderWins(); renderMsg(); });
      box.appendChild(b);
    });
    renderWins();
  }
  function winFits(w, d) { var s = slot(d.wd); return Array.isArray(s) && w[1] < s[1] && w[2] > s[0]; }
  function renderWins() {
    var box = $('[data-wins]'); if (!box) return;
    box.innerHTML = '';
    C.windows.forEach(function (w) {
      var ok = !state.day || winFits(w, state.day);
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.disabled = !ok;
      b.setAttribute('aria-pressed', state.win && state.win[0] === w[0] ? 'true' : 'false');
      var lo = w[1], hi = w[2];
      if (state.day) { var s = slot(state.day.wd); lo = Math.max(lo, s[0]); hi = Math.min(hi, s[1]); }
      var a = document.createElement('span'); a.textContent = t('w_' + w[0]);
      var c = document.createElement('small'); c.textContent = clock(lo) + ' – ' + clock(hi);
      b.appendChild(a); b.appendChild(c);
      b.addEventListener('click', function () { state.win = w; renderWins(); renderMsg(); });
      box.appendChild(b);
    });
  }
  function message() {
    var lines = [t('msg_hello')];
    if (state.services.length) lines.push(t('msg_service') + ': ' + state.services.map(t).join(lang === 'ar' ? '، ' : ', '));
    if (state.day) lines.push(t('msg_day') + ': ' + DAYS[lang][state.day.wd] + ' ' + state.day.date + ' ' + MONTHS[lang][state.day.month]);
    if (state.win) lines.push(t('msg_time') + ': ' + t('w_' + state.win[0]));
    if (state.name) lines.push(t('msg_name') + ': ' + state.name);
    return lines.join('\n');
  }
  function renderMsg() {
    var bubble = $('[data-msg]'); if (!bubble) return;
    bubble.textContent = message();
    $$('[data-svc]').forEach(function (b) { b.setAttribute('aria-pressed', state.services.indexOf(b.getAttribute('data-svc')) > -1 ? 'true' : 'false'); });
  }
  if (form) {
    $$('[data-svc]', form).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-svc'), i = state.services.indexOf(k);
        if (i > -1) state.services.splice(i, 1); else state.services.push(k);
        $('[data-err]').hidden = true; renderMsg();
      });
    });
    var nameIn = $('#bk-name');
    nameIn.addEventListener('input', function () { state.name = nameIn.value.trim().slice(0, 40); renderMsg(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!state.services.length) { var er = $('[data-err]'); er.hidden = false; er.textContent = t('pick_service'); var f = $('[data-svc]', form); if (f) f.focus(); return; }
      track('whatsapp_booking', { services: state.services.length });
      window.open('https://wa.me/' + C.phone.replace('+', '') + '?text=' + encodeURIComponent(message()), '_blank', 'noopener');
    });
  }
  // "Book this" on a service row: preselect it and go to the booking form.
  $$('[data-book]').forEach(function (a) {
    a.addEventListener('click', function () {
      var k = a.getAttribute('data-book');
      if (state.services.indexOf(k) < 0) state.services.push(k);
      renderMsg();
    });
  });
  // Plain WhatsApp buttons carry a short hello.
  $$('[data-wa]').forEach(function (a) { a.href = 'https://wa.me/' + C.phone.replace('+', '') + '?text=' + encodeURIComponent(t('msg_hello')); });
  $$('[data-wa]').forEach(function (a) { a.addEventListener('click', function () { a.href = 'https://wa.me/' + C.phone.replace('+', '') + '?text=' + encodeURIComponent(t('msg_hello')); }); });

  /* ---------- Booking steps light the matching part of the form ---------- */
  var stage = $('[data-stage]');
  if (stage && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) stage.setAttribute('data-step', en.target.getAttribute('data-step-n')); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    $$('[data-step-n]').forEach(function (s) { io.observe(s); });
  }

  /* ---------- Reveals: fade and a short rise, once ---------- */
  if (!reduced && 'IntersectionObserver' in window) {
    var rv = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('[data-reveal]').forEach(function (el) { rv.observe(el); });
  } else $$('[data-reveal]').forEach(function (el) { el.classList.add('in'); });

  // Keep the prospect code on internal links.
  if (ref) $$('a[href^="' + C.base + '"]').forEach(function (a) { var u = new URL(a.href, location.href); u.searchParams.set('r', ref); a.href = u.pathname + u.search + u.hash; });

  applyLang();
  setInterval(renderHours, 60000);
  document.documentElement.classList.add('ready');
})();
