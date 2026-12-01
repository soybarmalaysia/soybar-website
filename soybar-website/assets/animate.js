/* Soybar scroll animations: reveal on scroll + count-up numbers. Respects reduced-motion. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var SEL = [
    '.page-head .wrap > *', '.cat-head', '.item', '.sol-feature', '.sol-card', '.why-card',
    '.timeline li', '.story > *', '.mvp-card', '.press-card', '.partner-form', '.contact dl', '.contact .map',
    '.values > div', '.facts-inline .fact', '.sample', '.dp-tiers', '.cards .card', '.steps > *', '.big-extra > div', '.kit-grid figure', '.how-grid figure', '.page-photo', '.home-video'
  ].join(',');
  var els = Array.prototype.slice.call(document.querySelectorAll(SEL));
  var groups = new Map();
  els.forEach(function (el) {
    var p = el.parentElement, i = groups.get(p) || 0;
    groups.set(p, i + 1);
    el.classList.add('rv');
    el.style.transitionDelay = Math.min(i, 5) * 90 + 'ms';
    if (el.matches('.timeline li')) el.classList.add(i % 2 ? 'rv-right' : 'rv-left');
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('rv-in');
      io.unobserve(e.target);
      e.target.addEventListener('transitionend', function () { e.target.style.transitionDelay = ''; }, { once: true });
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el) { io.observe(el); });
  document.documentElement.classList.add('rv-ready');

  /* count-up for number boxes that are not already animated */
  var nums = document.querySelectorAll('.facts .fact strong, .facts-inline .fact strong');
  var co = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      co.unobserve(e.target);
      var el = e.target, orig = el.innerHTML, m = el.textContent.match(/^(\D*)([\d,]+)(.*)$/);
      if (!m || el.querySelector('[data-count]')) return;
      var target = parseInt(m[2].replace(/,/g, ''), 10), comma = m[2].indexOf(',') > -1, t0 = null;
      if (!(target > 9)) return;
      function step(t) {
        if (el.innerHTML !== orig && el._rvStarted && el.textContent.indexOf(m[3]) === -1) return; // language switched mid-count
        if (!t0) t0 = t;
        var k = Math.min((t - t0) / 1600, 1), v = Math.round(target * (1 - Math.pow(1 - k, 3)));
        el._rvStarted = true;
        el.textContent = m[1] + (comma ? v.toLocaleString('en-US') : v) + m[3];
        if (k < 1) requestAnimationFrame(step); else el.innerHTML = orig;
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  Array.prototype.forEach.call(nums, function (n) { co.observe(n); });
})();
