(function () {
  var CHEV = 'm18 9.4-6 6-6-6L7.4 8l4.6 4.6L16.6 8z';
  function btn(label, rotate) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'f1x-car-btn';
    b.setAttribute('aria-label', label);
    b.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 24 24" role="presentation" style="transform:rotate(' + rotate + 'deg)"><path fill="currentColor" d="' + CHEV + '"></path></svg>';
    return b;
  }
  document.querySelectorAll('.CarouselRow-module_indicators-container__YSCta').forEach(function (ic) {
    var scroller = ic.querySelector('.CarouselRow-module_carouselrow__o9d6Q');
    var header = ic.previousElementSibling;
    var slot = header && header.querySelector('div.flex.gap-px-16.items-center');
    if (!scroller || !slot) return;
    var prev = btn('Scroll back', 90);
    var next = btn('Scroll forward', -90);
    var wrap = document.createElement('span');
    wrap.className = 'f1x-car-arrows';
    wrap.appendChild(prev);
    wrap.appendChild(next);
    slot.appendChild(wrap);
    function update() {
      var max = scroller.scrollWidth - scroller.clientWidth - 4;
      prev.disabled = scroller.scrollLeft <= 4;
      next.disabled = scroller.scrollLeft >= max;
    }
    prev.addEventListener('click', function () { scroller.scrollBy({ left: -scroller.clientWidth * 0.8, behavior: 'smooth' }); });
    next.addEventListener('click', function () { scroller.scrollBy({ left: scroller.clientWidth * 0.8, behavior: 'smooth' }); });
    scroller.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });
})();
