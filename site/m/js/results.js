// Opens the season and race dropdowns on the results pages.
(function () {
  var buttons = document.querySelectorAll('button[aria-controls]');
  function lockScroll(on) {
    document.documentElement.style.overflowX = on ? 'hidden' : '';
    document.body.style.overflowX = on ? 'hidden' : '';
  }
  function closeAll(except) {
    document.querySelectorAll('dialog[open]').forEach(function (d) {
      if (d !== except) d.removeAttribute('open');
    });
    document.querySelectorAll('button[aria-expanded="true"]').forEach(function (b) {
      if (!except || b.getAttribute('aria-controls') !== except.id) b.setAttribute('aria-expanded', 'false');
    });
    if (!except) lockScroll(false);
  }
  buttons.forEach(function (btn) {
    var id = btn.getAttribute('aria-controls');
    var dlg = document.getElementById(id);
    if (!dlg || dlg.tagName !== 'DIALOG') {
      var host = btn.closest('div');
      dlg = host ? host.querySelector('dialog') : null;
    }
    if (!dlg) return;
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var wasOpen = dlg.hasAttribute('open');
      closeAll(dlg);
      if (wasOpen) {
        dlg.removeAttribute('open');
        btn.setAttribute('aria-expanded', 'false');
        lockScroll(false);
      } else {
        dlg.setAttribute('open', '');
        btn.setAttribute('aria-expanded', 'true');
        lockScroll(true);
      }
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('dialog')) closeAll(null);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll(null);
  });
})();
