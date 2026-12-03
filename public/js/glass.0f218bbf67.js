/* Liquid Glass: responsive header + pointer-tracked specular light */
(function () {
  var root = document.documentElement, ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { root.classList.toggle('g-scrolled', window.scrollY > 24); ticking = false; });
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || still) return;
  var sel = '.nm-card,.nm-pr-feat,.nm-pr-card,.nm-tile,.nm-ya-feat,.nm-fw-card,.nm-found,.ax-spk,.ax-cta,.ax-facts';
  Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
    if (el.closest('.nm-nav') || el.querySelector(':scope > .g-spec')) return;
    if (el.parentElement && el.parentElement.closest(sel)) return;   /* outermost glass only */
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.classList.add('g-has-spec');
    var s = document.createElement('span'); s.className = 'g-spec'; s.setAttribute('aria-hidden', 'true'); el.appendChild(s);
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--gx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--gy', (e.clientY - r.top) + 'px');
    }, { passive: true });
  });
})();
