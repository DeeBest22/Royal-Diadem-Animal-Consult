(function () {
  var btn = document.querySelector('.menu-toggle');
  var header = document.querySelector('.header');
  if (!btn || !header) return;
  function set(open) {
    header.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  btn.addEventListener('click', function () { set(!header.classList.contains('menu-open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', function (e) { if (!header.contains(e.target)) set(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) set(false); });
})();
