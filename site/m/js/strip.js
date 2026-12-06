// Hand-written: finale countdown + local/track clocks for the event strip.
(function () {
  var LIGHTS_OUT = Date.UTC(2026, 11, 6, 13, 0, 0); // Abu Dhabi GP, 17:00 local (UTC+4)
  function pad(n) { return String(n).padStart(2, '0'); }
  function tick() {
    var cd = document.getElementById('ev-cd');
    if (cd) {
      var left = LIGHTS_OUT - Date.now();
      if (left <= -(2 * 3600 * 1000)) {
        cd.style.fontFamily = "Formula1, 'Titillium Web', sans-serif";
        cd.style.fontWeight = '900';
        cd.textContent = 'VERSTAPPEN WINS';
      } else if (left <= 0) {
        cd.textContent = 'LIGHTS OUT';
      } else {
        var s = Math.floor(left / 1000);
        var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
        cd.textContent = pad(d) + 'D ' + pad(h) + 'H ' + pad(m) + 'M ' + pad(sec) + 'S';
      }
    }
    var now = new Date();
    var my = document.getElementById('ev-my');
    if (my) my.textContent = pad(now.getHours()) + ':' + pad(now.getMinutes());
    var track = document.getElementById('ev-track');
    if (track) {
      var utc = now.getTime() + now.getTimezoneOffset() * 60000;
      var ad = new Date(utc + 4 * 3600000); // Yas Marina is UTC+4
      track.textContent = pad(ad.getHours()) + ':' + pad(ad.getMinutes());
    }
  }
  tick();
  setInterval(tick, 1000);
})();
