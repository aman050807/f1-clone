(function () {
  var openBtn = document.getElementById('nav-open');
  var menu = document.getElementById('mnav');
  if (!openBtn || !menu) return;
  var closeBtn = document.getElementById('nav-close');
  function set(open) {
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('f1x-locked', open);
  }
  openBtn.addEventListener('click', function () { set(true); });
  closeBtn.addEventListener('click', function () { set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
})();
