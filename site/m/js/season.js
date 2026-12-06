(function () {
  var td = document.getElementById('tab-drivers');
  var tt = document.getElementById('tab-teams');
  var pd = document.getElementById('panel-drivers');
  var pt = document.getElementById('panel-teams');
  if (!td || !tt || !pd || !pt) return;

  var SEL = ['border-b-medium', 'text-text-5', 'hover:text-text-3', 'hover:border-b-accent-hot-red-20'];
  var UNS = ['border-b-thin', 'text-text-3', 'hover:text-text-5', 'hover:border-b-surface-neutral-6', 'cursor-pointer'];
  var BOLD = 'typography-module_body-m-compact-bold__Y0Jyw';
  var SEMI = 'typography-module_body-m-compact-semibold__vAYUk';
  var ind = document.querySelector('[data-tab-indicator]');

  function select(drivers) {
    var on = drivers ? td : tt, off = drivers ? tt : td;
    on.setAttribute('aria-selected', 'true');
    off.setAttribute('aria-selected', 'false');
    on.classList.remove.apply(on.classList, UNS);
    on.classList.add.apply(on.classList, SEL);
    off.classList.remove.apply(off.classList, SEL);
    off.classList.add.apply(off.classList, UNS);
    on.querySelector('span').className = BOLD;
    off.querySelector('span').className = SEMI;
    pd.classList.toggle('f1x-hidden', !drivers);
    pt.classList.toggle('f1x-hidden', drivers);
    if (ind) { ind.style.width = '50%'; ind.style.left = drivers ? '0' : '50%'; }
  }
  td.addEventListener('click', function () { select(true); });
  tt.addEventListener('click', function () { select(false); });

  document.querySelectorAll('.js-showall').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var tbody = document.querySelector(btn.getAttribute('data-target'));
      if (!tbody) return;
      var willOpen = tbody.querySelector('tr.xrow.f1x-hidden') !== null;
      tbody.querySelectorAll('tr.xrow').forEach(function (tr) {
        tr.classList.toggle('f1x-hidden', !willOpen);
      });
      btn.querySelector('.Button-module_inner__3GJ9Q span').textContent = willOpen ? 'Show less' : 'Show all';
      var svg = btn.querySelector('svg');
      if (svg) svg.style.transform = willOpen ? 'rotate(180deg)' : '';
    });
  });
})();
