// Small progressive enhancements. The site works fine without this file.
(function () {
  "use strict";

  // Header hairline appears once you scroll past the top.
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Fade sections in as they enter the viewport.
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll(".section, .hero-body, .plates, .cards");

  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    targets.forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });

    // Safety net: never leave content hidden if the observer misfires.
    window.setTimeout(function () {
      document.querySelectorAll(".reveal:not(.is-in)").forEach(function (el) {
        el.classList.add("is-in");
      });
    }, 2500);
  }

  // Footer year.
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
