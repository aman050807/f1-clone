/* Results pages: year picker (2026, 2025, 2024) and year-aware tab/nav links. */
(function () {
  var Y = window.F1_RES_YEAR || 2026, TAB = window.F1_RES_TAB || 'races';
  var YEARS = [2026, 2025, 2024];
  function page(tab, y) { return 'results-' + tab + (y === 2026 ? '' : '-' + y) + '.html'; }
  var map = { 'results-races.html': 'races', 'results-drivers.html': 'drivers', 'results-teams.html': 'teams' };
  [].forEach.call(document.querySelectorAll('a[href]'), function (a) {
    var h = a.getAttribute('href');
    if (map[h] && !a.closest('header')) a.setAttribute('href', page(map[h], Y));
  });
  [].forEach.call(document.querySelectorAll('a[href]'), function (a) {
    var m = /^\/en\/results\/(\d{4})\/(races|drivers|team)$/.exec(a.getAttribute('href'));
    if (m && !a.closest('header')) a.setAttribute('href', page(m[2] === 'team' ? 'teams' : m[2], +m[1] === 2026 || YEARS.indexOf(+m[1]) < 0 ? 2026 : +m[1]));
  });
  var NAV = { 'Schedule': 'schedule.html', 'Results': 'results-races.html', 'Standings': 'results-drivers.html', 'Drivers': 'index.html#drivers', 'Teams': 'index.html#teams', 'F1 Unlocked': 'https://www.formula1.com/en/page/unlocked' };
  [].forEach.call(document.querySelectorAll('header a[href], #mnav a[href]'), function (a) {
    var t = a.textContent.replace(/\s+/g, ' ').trim();
    if (NAV[t] && /^\/en\//.test(a.getAttribute('href'))) a.setAttribute('href', NAV[t]);
  });
  var btn = document.getElementById('seasons-dropdown');
  if (!btn) return;
  var wrap = btn.closest('.relative') || btn.parentNode, menu;
  [].forEach.call(wrap.querySelectorAll('ul'), function (u) { u.style.display = 'none'; });
  function close() { if (menu) { menu.remove(); menu = null; } }
  btn.addEventListener('click', function (e) {
    e.stopPropagation(); e.preventDefault();
    if (menu) return close();
    menu = document.createElement('ul'); menu.className = 'f1x-years'; menu.setAttribute('role', 'listbox');
    YEARS.forEach(function (y) {
      var li = document.createElement('li'); li.textContent = y; if (y === Y) li.className = 'sel';
      li.addEventListener('click', function () { location.href = page(TAB, y); });
      menu.appendChild(li);
    });
    wrap.style.position = 'relative'; wrap.appendChild(menu);
  });
  document.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
