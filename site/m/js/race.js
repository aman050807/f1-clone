(function () {
  var root = document.getElementById('race-root');
  var q = {}; location.search.replace(/[?&]([a-z]+)=([^&]*)/g, function (_, k, v) { q[k] = decodeURIComponent(v); });
  var y = +q.y || 2026, slug = q.r || '';
  var MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  var MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()); }
  function fail(msg) { root.innerHTML = '<h1 class="typography-module_display-2-xl-regular__g7PLZ">Race not found</h1><p>' + msg + '</p><p><a class="f1x-btn" href="schedule.html?y=' + y + '">Back to the ' + y + ' schedule</a></p>'; }
  var s = document.createElement('script');
  s.src = 'm/data/season-' + y + '.js';
  s.onerror = function () { fail('There is no ' + y + ' calendar in this copy.'); };
  s.onload = function () {
    var d = window.F1SEASONS[y];
    var doc = new DOMParser().parseFromString('<body>' + d.grid + '</body>', 'text/html');
    var cards = [].slice.call(doc.querySelectorAll('a.group'));
    var idx = -1;
    cards.forEach(function (a, i) { if ((a.getAttribute('href') || '').indexOf('r=' + slug) > -1 && /[?&]r=([^&]*)/.exec(a.getAttribute('href'))[1] === slug) idx = i; });
    if (idx < 0) return fail('There is no race called "' + slug + '" in ' + y + '.');
    var card = cards[idx], t = card.textContent.replace(/\s+/g, ' ');
    var m = t.match(/(\d{1,2}) ([A-Za-z]{3}) - (\d{1,2}) ([A-Za-z]{3})/), sd, sm, ed, em;
    if (m) { sd = +m[1]; sm = MONTHS[m[2].toLowerCase()]; ed = +m[3]; em = MONTHS[m[4].toLowerCase()]; }
    else { m = t.match(/(\d{1,2}) - (\d{1,2}) ([A-Za-z]{3})/); sd = +m[1]; ed = +m[2]; sm = em = MONTHS[m[3].toLowerCase()]; }
    var nm = t.match(/(FORMULA 1[^]*?\b\d{4})/i); var name = nm ? nm[1] : slug;
    var round = (t.match(/ROUND \d+/) || t.match(/TESTING/) || [''])[0];
    var start = new Date(y, sm, sd), end = new Date(y, em, ed, 23, 59);
    var place = slug.replace(/-/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
    var dateTxt = sd + (sm !== em ? ' ' + MN[sm] : '') + ' - ' + ed + ' ' + MN[em] + ' ' + y;
    document.title = name + ' - F1';
    var status = function () {
      var now = new Date();
      if (now > end) return 'Completed';
      if (now >= start) return 'Race weekend in progress';
      var days = Math.ceil((start - now) / 864e5);
      return 'Starts in ' + days + (days === 1 ? ' day' : ' days');
    };
    var podium = card.querySelector('.grid, .flex.gap-px-2') ? '' : '';
    var pod = '';
    [].forEach.call(card.querySelectorAll('div'), function (dv) { if (!pod && /1\s*st/i.test(dv.textContent) && dv.querySelectorAll('img').length >= 3 && dv.children.length === 3) pod = dv.outerHTML; });
    var flag = card.querySelector('svg, img');
    var prev = cards[idx - 1], next = cards[idx + 1];
    function nav(a, label) { if (!a) return ''; var h = a.getAttribute('href'); var n = a.textContent.replace(/\s+/g, ' ').match(/(FORMULA 1[^]*?\b\d{4})/i); return '<a class="f1x-link" href="' + h + '">' + label + ' ' + (n ? n[1] : '') + '</a>'; }
    var results = (y === 2026 && slug === 'united-arab-emirates') ? '<a class="f1x-btn" href="results.html">Race results</a>' : '';
    root.innerHTML =
      '<a class="f1x-link" href="schedule.html?y=' + y + '">&lsaquo; ' + y + ' schedule</a>' +
      '<div><span class="typography-module_body-2-xs-bold__M03Ei" style="color:#e10600">' + round + '</span></div>' +
      '<h1 class="typography-module_display-2-xl-regular__g7PLZ typography-module_lg_display-3-xl-regular__ySVj4 Text-module_upper__pWFEw">' + name + '</h1>' +
      '<div class="f1x-facts"><div><span>Venue</span><b>' + place + '</b></div><div><span>Dates</span><b>' + dateTxt + '</b></div><div><span>Status</span><b id="f1x-status">' + status() + '</b></div></div>' +
      (pod ? '<h2 class="f1x-h2">Podium</h2><div class="f1x-pod">' + pod + '</div>' : '') +
      '<div class="f1x-actions"><button class="f1x-btn" id="f1x-ics">Add to calendar</button>' + results + '</div>' +
      '<div class="f1x-pn">' + nav(prev, '&lsaquo;') + nav(next, '') + '</div>';
    document.getElementById('f1x-ics').addEventListener('click', function () {
      var e = new Date(y, em, ed + 1);
      var txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//f1-clone//Race//EN', 'BEGIN:VEVENT', 'UID:f1-' + y + '-' + slug + '@f1-clone', 'DTSTAMP:' + ymd(new Date()) + 'T000000Z', 'DTSTART;VALUE=DATE:' + ymd(start), 'DTEND;VALUE=DATE:' + ymd(e), 'SUMMARY:' + name, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' })); a.download = slug + '-' + y + '.ics'; document.body.appendChild(a); a.click(); a.remove();
    });
  };
  document.head.appendChild(s);
})();
