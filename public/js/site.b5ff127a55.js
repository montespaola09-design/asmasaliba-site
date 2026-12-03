/* Dr. Asma Saliba — site interactions (no dependencies) */
(function () {
  'use strict';

  /* ►►► Replace with Dr. Asma's real address before going live ◄◄◄ */
  var EMAIL = 'dr.asma@prevention.healthcare';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* Show the configured email everywhere it appears */
  $$('[data-email-text]').forEach(function (el) { el.textContent = EMAIL; });
  $$('a[href^="mailto:"]').forEach(function (a) {
    if (!a.hasAttribute('data-send') && !a.hasAttribute('data-mailto')) a.setAttribute('href', 'mailto:' + EMAIL);
  });

  /* ---------------- Mobile menu ---------------- */
  var nav = $('.nm-nav');
  var toggle = $('[data-menu-toggle]');
  var menu = $('#nm-menu');
  var label = $('[data-menu-label]');
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.classList.toggle('is-open', open);
    if (label) label.textContent = open ? 'Close' : 'Menu';
    var o = $('.nm-ico-open', toggle), c = $('.nm-ico-close', toggle);
    if (o) o.hidden = open;
    if (c) c.hidden = !open;
  }
  if (toggle) toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  if (menu) menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  if (nav) nav.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 1100) setMenu(false); });

  /* ---------------- Current section in the menu ---------------- */
  var spyLinks = $$('[data-spy]');
  if ('IntersectionObserver' in window && spyLinks.length) {
    var seen = {};
    var ids = spyLinks.map(function (a) { return a.getAttribute('data-spy'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { seen[en.target.id] = en.isIntersecting ? en.intersectionRatio : 0; });
      var best = '', score = 0;
      ids.forEach(function (id) { if ((seen[id] || 0) > score) { score = seen[id]; best = id; } });
      spyLinks.forEach(function (a) {
        if (a.getAttribute('data-spy') === best) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-35% 0px -50% 0px', threshold: [0, 0.01, 0.25, 0.5, 1] });
    ids.forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------------- Contact form ---------------- */
  var form = $('[data-form-main]');
  if (!form) return;
  var success = $('[data-form-success]');
  var alertBox = $('[data-form-alert]');
  var nameEl = $('#cf-name'), emailEl = $('#cf-email'), msgEl = $('#cf-msg');
  var nameErr = $('[data-err="name"]'), emailErr = $('[data-err="email"]'), emailMsg = $('[data-email-msg]');
  var sendBtn = $('[data-send]');
  var chips = $$('[data-topic]');
  var topic = 'Programs';
  var touched = { name: false, email: false }, tried = false;

  function pick(t) {
    topic = t;
    chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-topic') === t ? 'true' : 'false'); });
  }
  chips.forEach(function (c) { c.addEventListener('click', function () { pick(c.getAttribute('data-topic')); }); });

  function valid() {
    var n = nameEl.value.trim().length > 0;
    var e = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
    return { name: n, email: e };
  }
  function mailto() {
    var subject = 'Website enquiry — ' + topic;
    var body = 'Name: ' + nameEl.value.trim() + '\nEmail: ' + emailEl.value.trim() + '\nInterested in: ' + topic + '\n\n' + msgEl.value.trim();
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  function render() {
    var v = valid();
    var showName = !v.name && (touched.name || tried);
    var showEmail = !v.email && (touched.email || tried);
    nameErr.hidden = !showName; nameEl.setAttribute('aria-invalid', showName ? 'true' : 'false');
    emailErr.hidden = !showEmail; emailEl.setAttribute('aria-invalid', showEmail ? 'true' : 'false');
    emailMsg.textContent = emailEl.value.trim() ? 'That email looks incomplete. Use a format like name@example.com.' : 'Add your email so I can reply.';
    alertBox.hidden = !(tried && (!v.name || !v.email));
    var href = mailto();
    sendBtn.setAttribute('href', href);
    $$('[data-mailto]').forEach(function (a) { a.setAttribute('href', href); });
  }
  [nameEl, emailEl, msgEl].forEach(function (el) { el.addEventListener('input', render); });
  nameEl.addEventListener('blur', function () { touched.name = true; render(); });
  emailEl.addEventListener('blur', function () { touched.email = true; render(); });

  sendBtn.addEventListener('click', function (e) {
    var v = valid();
    if (!v.name || !v.email) {
      e.preventDefault(); tried = true; render();
      (!v.name ? nameEl : emailEl).focus();
      return;
    }
    render();               /* make sure the link carries the latest text */
    form.hidden = true;     /* the browser follows the mailto: link */
    success.hidden = false;
  });

  $$('[data-reset]').forEach(function (b) {
    b.addEventListener('click', function () {
      nameEl.value = ''; emailEl.value = ''; msgEl.value = '';
      touched = { name: false, email: false }; tried = false; pick('Programs');
      success.hidden = true; form.hidden = false; render(); nameEl.focus();
    });
  });

  /* "Register interest" buttons pre-fill the form */
  $$('[data-prefill-topic]').forEach(function (a) {
    a.addEventListener('click', function () {
      pick(a.getAttribute('data-prefill-topic'));
      msgEl.value = a.getAttribute('data-prefill-msg') || '';
      success.hidden = true; form.hidden = false; render();
      setMenu(false);
    });
  });

  render();
})();


/* Frameworks bar "Prevention Dose": measure icon centres, play only while visible */
(function () {
  var card = document.querySelector('.nm-fw-card');
  if (!card || typeof ResizeObserver === 'undefined') return;
  function measure() {
    var icons = card.querySelectorAll('.nm-fw-ico');
    for (var i = 0; i < icons.length; i++) {
      var ic = icons[i], x = ic.offsetWidth / 2, y = ic.offsetHeight / 2, el = ic;
      while (el && el !== card) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; }
      card.style.setProperty('--fx' + i, x + 'px');
      card.style.setProperty('--fy' + i, y + 'px');
    }
    card.classList.add('fw-ready');
  }
  measure();
  new ResizeObserver(measure).observe(card);
  if (typeof IntersectionObserver !== 'undefined') {
    new IntersectionObserver(function (es) { es.forEach(function (e) { card.classList.toggle('fw-live', e.isIntersecting); }); }, { threshold: 0.1 }).observe(card);
  } else { card.classList.add('fw-live'); }
})();

/* Gallery arrows (Awareness page): scroll the target strip by one card */
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest ? e.target.closest('[data-scroll-btn]') : null;
  if (!b) return;
  var t = document.getElementById(b.getAttribute('data-target'));
  if (!t) return;
  var first = t.firstElementChild;
  var step = first ? first.getBoundingClientRect().width + 16 : t.clientWidth * 0.8;
  t.scrollBy({ left: (b.getAttribute('data-scroll-btn') === 'next' ? 1 : -1) * step, behavior: 'smooth' });
});

/* Motion scenes: each plays once, when 35% visible (final state shows by default) */
(function () {
  if (typeof IntersectionObserver === 'undefined') return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-play'); io.unobserve(e.target); } });
  }, { threshold: 0.35 });
  Array.prototype.forEach.call(document.querySelectorAll('[data-scene]'), function (el) { io.observe(el); });
})();

/* Pharmacy photo carousel: native swipe + buttons, dots, arrow keys */
(function () {
  var track = document.getElementById('nm-phc-track');
  if (!track) return;
  var dots = Array.prototype.slice.call(document.querySelectorAll('[data-phc-go]'));
  var pips = Array.prototype.slice.call(document.querySelectorAll('[data-phc-pip]'));
  var num = document.querySelector('[data-phc-num]');
  var N = track.querySelectorAll('.nm-phc-slide').length || 1, i = 0;
  function show(k) {
    i = ((k % N) + N) % N;
    dots.forEach(function (d, n) { d.setAttribute('aria-current', n === i ? 'true' : 'false'); });
    pips.forEach(function (d, n) { d.classList.toggle('is-on', n === i); });
    if (num) num.textContent = String(i + 1);
  }
  var lock = false, lt;
  function go(k) {
    var from = i; show(k);
    lock = true; clearTimeout(lt); lt = setTimeout(function () { lock = false; }, 900);
    track.scrollTo({ left: i * track.clientWidth, behavior: Math.abs(i - from) > 1 ? 'auto' : 'smooth' });
  }
  var prev = document.querySelector('[data-phc-prev]'), next = document.querySelector('[data-phc-next]');
  if (prev) prev.addEventListener('click', function () { go(i - 1); });
  if (next) next.addEventListener('click', function () { go(i + 1); });
  dots.forEach(function (d) { d.addEventListener('click', function () { go(+d.getAttribute('data-phc-go')); }); });
  var t;
  track.addEventListener('scroll', function () {
    clearTimeout(t);
    if (lock) return;
    t = setTimeout(function () { var k = Math.round(track.scrollLeft / track.clientWidth); if (k !== i) show(k); }, 60);
  }, { passive: true });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
  });
})();

/* Close the phone menu when tapping outside it */
(function () {
  document.addEventListener('click', function (e) {
    var menu = document.getElementById('nm-menu');
    var btn = document.querySelector('[data-menu-toggle]');
    if (!menu || !btn || !menu.classList.contains('is-open')) return;
    if (menu.contains(e.target) || btn.contains(e.target)) return;
    btn.click();
  });
})();

/* ---------------- Scroll reveals (GSAP + ScrollTrigger, every browser) ----------------
   - Runs only when GSAP loaded and the visitor has not asked for reduced motion.
   - If anything fails, content simply stays visible (nothing is hidden by CSS).    */
function initReveals() {
  'use strict';
  if (!window.gsap || !window.ScrollTrigger) return;
  var gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);
  var mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', function () {
    var root = document.documentElement;
    root.classList.add('gsap-on');
    var sel = '.nm-rv,.nm-rv-l,.nm-rv-r,.nm-rv-s,.nm-journey > .nm-prog,.nm-steps > li,.nm-found-list > li';
    var all = gsap.utils.toArray(sel).filter(function (el) {
      if (el.classList.contains('nm-journey')) return false;   /* its cards reveal individually */
      if (el.closest('.nm-hero-full')) return false;            /* banner has its own intro */
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return false;  /* already on screen: never hide it */
      var p = el.parentElement;
      while (p) { if (p.matches && p.matches(sel) && !p.classList.contains('nm-journey')) return false; p = p.parentElement; }
      return true;
    });
    all.forEach(function (el) {
      var from = { autoAlpha: 0, y: 12 };
      if (el.classList.contains('nm-rv-l')) from = { autoAlpha: 0, x: -16 };
      if (el.classList.contains('nm-rv-r')) from = { autoAlpha: 0, x: 16 };
      if (el.classList.contains('nm-rv-s')) from = { autoAlpha: 0, scale: 0.97 };
      gsap.set(el, from);
    });
    window.ScrollTrigger.batch(all, {
      start: 'top 90%',
      once: true,
      onEnter: function (batch) {
        gsap.to(batch, {
          autoAlpha: 1, x: 0, y: 0, scale: 1,
          duration: 0.5, ease: 'power3.out', stagger: 0.04, overwrite: true,
          clearProps: 'transform,opacity,visibility'           /* hand control back to CSS hovers */
        });
      }
    });
    /* the highlight under "part of care" draws when it enters */
    gsap.utils.toArray('.nm-mark').forEach(function (m) {
      if (m.getBoundingClientRect().top < window.innerHeight * 0.85) return;   /* already visible */
      gsap.fromTo(m, { backgroundSize: '0% 100%' }, { backgroundSize: '100% 100%', duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: m, start: 'top 85%', once: true } });
    });
    return function () { root.classList.remove('gsap-on'); };
  });
}

/* Load GSAP only where the reveals run: tablets/desktops without reduced motion.
   Phones get content immediately and skip ~46 KB of script. */
(function () {
  var q = '(min-width: 641px) and (prefers-reduced-motion: no-preference)';
  if (!window.matchMedia || !window.matchMedia(q).matches) return;
  function load(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = src; s.async = false;
      s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
  }
  var started = false;
  function start() {
    if (started) return; started = true;
    window.removeEventListener('scroll', start);
    load('/js/vendor/gsap-3.12.5.min.js')
      .then(function () { return load('/js/vendor/ScrollTrigger-3.12.5.min.js'); })
      .then(initReveals)
      .catch(function () { /* content stays visible */ });
  }
  /* Not needed for the first screen: start when the browser is idle after load,
     or at the first scroll, whichever comes first. */
  window.addEventListener('scroll', start, { passive: true, once: true });
  function whenIdle() { (window.requestIdleCallback || function (f) { setTimeout(f, 200); })(start, { timeout: 2500 }); }
  if (document.readyState === 'complete') whenIdle(); else window.addEventListener('load', whenIdle, { once: true });
})();
