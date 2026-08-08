(() => {
  "use strict";

  const $ = id => document.getElementById(id);

  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });

  document.querySelectorAll("[data-reveal]").forEach((el, i) => {
    el.style.transitionDelay = (Math.min(i, 6) * 55) + "ms";
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.94) el.classList.add("is-in");
    else io.observe(el);
  });

  const lift = (sy, r) => Math.min(sy * r, 150);
  let rafPending = false;

  function onScroll() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      const sy = window.scrollY;

      document.querySelectorAll(".pz-parallax").forEach(el => {
        const rate = parseFloat(el.dataset.rate) || 0;
        el.style.transform = "translate3d(0px," + (-(sy * rate)) + "px,0px)";
      });

      const pizza = $("hero-t-pizza");
      if (pizza) {
        pizza.style.transform = "translate3d(0px," + (-lift(sy, 0.05)) + "px,0px) rotate(" + (sy * 0.025) + "deg)";
      }

      const ingA = $("hero-t-ing-a");
      const ingB = $("hero-t-ing-b");
      const ingC = $("hero-t-ing-c");
      const ingD = $("hero-t-ing-d");
      if (ingA) ingA.style.transform = "translate3d(0px," + (-lift(sy, 0.4)) + "px,0px) rotate(" + (-sy * 0.07) + "deg)";
      if (ingB) ingB.style.transform = "translate3d(0px," + (-lift(sy, 0.28)) + "px,0px) rotate(" + (16 + sy * 0.05) + "deg)";
      if (ingC) ingC.style.transform = "translate3d(0px," + (-lift(sy, 0.18)) + "px,0px)";
      if (ingD) ingD.style.transform = "translate3d(0px," + (-lift(sy, 0.52)) + "px,0px)";

      const header = document.querySelector(".pz-header");
      const dark = document.querySelector("[data-header-dark]");
      if (header && dark) {
        const r = dark.getBoundingClientRect();
        header.classList.toggle("is-on-dark", r.top <= 48 && r.bottom >= 48);
      }
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
