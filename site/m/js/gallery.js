// Rebuilds the photo galleries on driver and team pages: full-size slides,
// working prev/next buttons and a live "1/3" counter.
(function () {
  var root = document.documentElement;

  function setVars() {
    var h = Math.max(220, Math.min(window.innerHeight - 296, Math.min(window.innerWidth, 1600) / 1.7777));
    var w = h * 1.7777;
    document.querySelectorAll('[style*="--f1-carousel-image-height"]').forEach(function (el) {
      el.style.setProperty('--f1-carousel-image-height', Math.round(h) + 'px');
      el.style.setProperty('--f1-carousel-image-width', Math.round(w) + 'px');
    });
  }
  setVars();
  window.addEventListener('resize', setVars);

  function setupGallery(infoBtn) {
    var gallery = infoBtn.parentElement, strip = null;
    for (var up = 0; up < 6 && gallery; up++) {
      strip = gallery.querySelector('[class*="snap-x"]');
      if (strip) break;
      gallery = gallery.parentElement;
    }
    if (!gallery || !strip) return;
    var slides = strip.querySelectorAll('.carousel-child');
    if (!slides.length) return;
    var prev = gallery.querySelector('button[aria-label="Previous image"]');
    var next = gallery.querySelector('button[aria-label="Next image"]');
    var label = infoBtn.querySelector('span > span') || infoBtn.querySelector('span:last-child');
    var index = 0;

    function paint() {
      var text = (index + 1) + '/' + slides.length;
      if (label) label.textContent = text;
      infoBtn.setAttribute('aria-label', 'Show description for image ' + (index + 1) + ' of ' + slides.length);
      slides.forEach(function (s, i) {
        var cap = s.querySelector('figcaption');
        if (cap) {
          cap.classList.toggle('opacity-100', i === index && cap.dataset.open === '1');
          cap.classList.toggle('opacity-0', !(i === index && cap.dataset.open === '1'));
        }
      });
    }

    function go(i) {
      index = Math.max(0, Math.min(slides.length - 1, i));
      var target = slides[index];
      var left = target.offsetLeft - (strip.clientWidth - target.offsetWidth) / 2;
      strip.scrollTo({ left: left, behavior: 'smooth' });
      paint();
    }

    if (prev) prev.addEventListener('click', function (e) { e.preventDefault(); go(index - 1); });
    if (next) next.addEventListener('click', function (e) { e.preventDefault(); go(index + 1); });
    infoBtn.addEventListener('click', function (e) {
      e.preventDefault();
      var cap = slides[index] ? slides[index].querySelector('figcaption') : null;
      if (!cap) return;
      cap.dataset.open = cap.dataset.open === '1' ? '0' : '1';
      infoBtn.setAttribute('aria-expanded', cap.dataset.open === '1' ? 'true' : 'false');
      paint();
    });

    var timer = null;
    strip.addEventListener('scroll', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var mid = strip.scrollLeft + strip.clientWidth / 2;
        var best = 0, bestD = Infinity;
        slides.forEach(function (s, i) {
          var d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid);
          if (d < bestD) { bestD = d; best = i; }
        });
        if (best !== index) { index = best; paint(); }
      }, 80);
    });

    paint();
  }

  document.querySelectorAll('button[aria-label^="Show description for image"]').forEach(setupGallery);
})();
