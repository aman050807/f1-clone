/* Schedule page behaviour: year picker, season switching, calendar download, race links. */
(function () {
  var YEARS = [2027, 2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018];
  var MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var grid = $('div.grid.justify-items-stretch');
  var h1 = $('h1');
  if (!grid || !h1) return;
  var pickerWrap = [].slice.call(document.querySelectorAll('.f1rd-dropdown-menu')).filter(function (e) { return /^\d{4}$/.test(e.textContent.trim()); })[0];
  var pickerBtn = pickerWrap && pickerWrap.querySelector('button');
  var calBtn = $('.ecal-sync-widget-button');
  var current = 2026;

  function loadSeason(y, cb) {
    window.F1SEASONS = window.F1SEASONS || {};
    if (window.F1SEASONS[y]) return cb(window.F1SEASONS[y]);
    var s = document.createElement('script');
    s.src = 'm/data/season-' + y + '.js';
    s.onload = function () { cb(window.F1SEASONS[y]); };
    s.onerror = function () { cb(null); };
    document.head.appendChild(s);
  }

  function footerLinks(y) {
    var anchors = [].slice.call(document.querySelectorAll('a[data-f1rd-a7s-click="season_calender_navigation_click"]'));
    anchors.forEach(function (a) {
      var fwd = /forward/.test(atob(a.getAttribute('data-f1rd-a7s-context') || ''));
      var t = fwd ? y + 1 : y - 1;
      var span = a.querySelector('span > span');
      var ok = YEARS.indexOf(t) > -1;
      a.parentNode.style.visibility = ok ? '' : 'hidden';
      a.setAttribute('href', 'schedule.html?y=' + t);
      var labels = a.querySelectorAll('span span');
      [].forEach.call(labels, function (l) { if (/^\d{4}$/.test(l.textContent.trim())) l.textContent = t; });
    });
  }

  function show(y, push) {
    loadSeason(y, function (d) {
      if (!d) return;
      current = y;
      grid.innerHTML = new DOMParser().parseFromString('<body>' + d.grid + '</body>', 'text/html').body.firstChild.innerHTML;
      h1.textContent = d.title;
      document.title = 'F1 Schedule ' + y + ' - Official Calendar of Grand Prix Races';
      if (pickerBtn) { var l = pickerBtn.querySelector('span > span'); if (l) l.textContent = y; }
      footerLinks(y);
      closeMenu();
      if (push) history.pushState({ y: y }, '', 'schedule.html?y=' + y);
      window.scrollTo(0, 0);
    });
  }

  /* Year picker */
  var menu;
  function closeMenu() { if (menu) { menu.remove(); menu = null; if (pickerBtn) pickerBtn.setAttribute('aria-expanded', 'false'); } }
  function openMenu() {
    closeMenu();
    menu = document.createElement('ul');
    menu.className = 'f1x-years'; menu.setAttribute('role', 'listbox');
    YEARS.forEach(function (y) {
      var li = document.createElement('li'); li.setAttribute('role', 'option');
      li.textContent = y; if (y === current) { li.className = 'sel'; li.setAttribute('aria-selected', 'true'); }
      li.addEventListener('click', function () { show(y, true); });
      menu.appendChild(li);
    });
    pickerWrap.style.position = 'relative'; pickerWrap.appendChild(menu);
    pickerBtn.setAttribute('aria-expanded', 'true');
  }
  if (pickerBtn) pickerBtn.addEventListener('click', function (e) { e.stopPropagation(); menu ? closeMenu() : openMenu(); });
  document.addEventListener('click', function (e) { if (menu && !menu.contains(e.target)) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenu(); closeModal(); } });

  /* Season links at the bottom */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-f1rd-a7s-click="season_calender_navigation_click"]');
    if (!a) return;
    e.preventDefault();
    var y = parseInt((a.getAttribute('href') || '').replace(/\D/g, ''), 10);
    if (y) show(y, true);
  });

  /* Calendar download */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()); }
  function parseCards(y) {
    var out = [];
    [].forEach.call(grid.querySelectorAll('a.group'), function (a) {
      var t = a.textContent.replace(/\s+/g, ' ');
      var m = t.match(/(\d{1,2}) ([A-Za-z]{3}) - (\d{1,2}) ([A-Za-z]{3})/);
      var sm, sd, em, ed;
      if (m) { sd = +m[1]; sm = MONTHS[m[2].toLowerCase()]; ed = +m[3]; em = MONTHS[m[4].toLowerCase()]; }
      else { m = t.match(/(\d{1,2}) - (\d{1,2}) ([A-Za-z]{3})/); if (!m) return; sd = +m[1]; ed = +m[2]; sm = em = MONTHS[m[3].toLowerCase()]; }
      var nm = t.match(/(FORMULA 1[^]*?\b\d{4})/i);
      var href = a.getAttribute('href') || '';
      out.push({ name: nm ? nm[1] : 'Formula 1 ' + y, start: new Date(y, sm, sd), end: new Date(y, em, ed + 1), href: href });
    });
    return out;
  }
  function ics(y) {
    var ev = parseCards(y);
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//f1-clone//Schedule//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:F1 ' + y];
    ev.forEach(function (e, i) {
      L.push('BEGIN:VEVENT', 'UID:f1-' + y + '-' + i + '@f1-clone', 'DTSTAMP:' + ymd(new Date()) + 'T000000Z',
        'DTSTART;VALUE=DATE:' + ymd(e.start), 'DTEND;VALUE=DATE:' + ymd(e.end), 'SUMMARY:' + e.name.replace(/,/g, '\\,'), 'END:VEVENT');
    });
    L.push('END:VCALENDAR');
    return { text: L.join('\r\n'), n: ev.length };
  }
  var modal;
  function closeModal() { if (modal) { modal.remove(); modal = null; } }
  function openModal() {
    closeModal();
    var y = current, c = ics(y);
    modal = document.createElement('div'); modal.className = 'f1x-modal';
    modal.innerHTML = '<div class="f1x-modal-box" role="dialog" aria-label="Add F1 calendar"><button class="f1x-modal-x" aria-label="Close">&times;</button>' +
      '<h2>Add F1 calendar</h2><p>Get all ' + c.n + ' ' + y + ' events (testing and race weekends) in your own calendar app. Works with Apple Calendar, Google Calendar and Outlook.</p>' +
      '<a class="f1x-btn" id="f1x-dl" download="f1-' + y + '.ics" href="#">Download ' + y + ' calendar (.ics)</a></div>';
    document.body.appendChild(modal);
    var dl = modal.querySelector('#f1x-dl');
    dl.href = URL.createObjectURL(new Blob([c.text], { type: 'text/calendar' }));
    modal.addEventListener('click', function (e) { if (e.target === modal || e.target.className === 'f1x-modal-x') closeModal(); });
  }
  if (calBtn) calBtn.addEventListener('click', openModal);

  window.addEventListener('popstate', function () { show(yearFromUrl(), false); });
  function yearFromUrl() { var m = location.search.match(/[?&]y=(\d{4})/); var y = m ? +m[1] : 2026; return YEARS.indexOf(y) > -1 ? y : 2026; }
  footerLinks(2026);
  var y0 = yearFromUrl(); if (y0 !== 2026) show(y0, false);
  window.f1Schedule = { show: show, parseCards: parseCards, ics: ics };
})();
