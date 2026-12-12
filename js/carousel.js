// Home page carousel: auto-advances, with prev/next buttons and arrow keys.
(function () {
  var carousel = document.querySelector(".carousel");
  if (!carousel) return;

  var slides = carousel.querySelectorAll(".slide");
  var current = 0;
  var DELAY = 5000; // milliseconds each work stays on screen
  var timer = null;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function show(index) {
    slides[current].classList.remove("is-active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("is-active");
  }

  function start() {
    if (reduceMotion || timer) return;
    timer = setInterval(function () { show(current + 1); }, DELAY);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function restart() {
    stop();
    start();
  }

  carousel.querySelector(".carousel-prev").addEventListener("click", function () {
    show(current - 1);
    restart();
  });

  carousel.querySelector(".carousel-next").addEventListener("click", function () {
    show(current + 1);
    restart();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { show(current - 1); restart(); }
    if (e.key === "ArrowRight") { show(current + 1); restart(); }
  });

  // Pause while the visitor is looking closely
  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);
  carousel.addEventListener("focusin", stop);
  carousel.addEventListener("focusout", start);

  start();
})();
