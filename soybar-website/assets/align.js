/* Line up the pack-size labels across each row of product cards. */
(function () {
  function run() {
    document.querySelectorAll('.item-grid').forEach(function (g) {
      var feet = Array.prototype.slice.call(g.querySelectorAll(':scope > .item .item-foot'));
      feet.forEach(function (f) { f.style.minHeight = ''; });
      var rows = {};
      feet.forEach(function (f) {
        var top = Math.round(f.closest('.item').getBoundingClientRect().top + window.scrollY);
        (rows[top] = rows[top] || []).push(f);
      });
      Object.keys(rows).forEach(function (k) {
        var r = rows[k], h = Math.max.apply(null, r.map(function (f) { return f.offsetHeight; }));
        r.forEach(function (f) { f.style.minHeight = h + 'px'; });
      });
    });
  }
  var t; function soon() { clearTimeout(t); t = setTimeout(run, 60); }
  window.addEventListener('load', run);
  window.addEventListener('resize', soon);
  document.addEventListener('DOMContentLoaded', run);
  new MutationObserver(soon).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
})();
