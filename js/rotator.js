/* CTP University — hero rotator.
   Previous/next step one slide at a time, wrap-around at both ends,
   5s auto-rotation that restarts on a manual click.
   Gold accent on dark disc, matching the site theme. */
(function () {
  var rotator = document.getElementById('hero-rotator');
  if (!rotator) return;
  var slides = rotator.querySelectorAll('[data-slide]');
  if (slides.length < 2) return;
  var prev = rotator.querySelector('.hero-prev');
  var next = rotator.querySelector('.hero-next');
  var current = 0;
  var timer = null;
  var DELAY = 5000;

  function show(n) {
    slides[current].classList.remove('is-active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('is-active');
  }

  function restart() {
    if (timer) clearInterval(timer);
    timer = setInterval(function () { show(current + 1); }, DELAY);
  }

  prev.addEventListener('click', function () { show(current - 1); restart(); });
  next.addEventListener('click', function () { show(current + 1); restart(); });
  restart();
})();
