(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var nav = document.querySelector(".masthead");
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle("scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  var targets = document.querySelectorAll(
    ".card, .method-item, .src, .req, .rel > article, .cite, .getbox, .prose h2, .prose h3, .pagehead h1, .pagehead p"
  );
  targets.forEach(function (el) {
    el.classList.add("reveal");
  });

  document.querySelectorAll(".cards, .src-grid, .reqs, .method, .rel").forEach(function (grid) {
    Array.prototype.forEach.call(grid.children, function (child, i) {
      child.style.setProperty("--d", (i % 6) * 70 + "ms");
    });
  });

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  targets.forEach(function (el) {
    io.observe(el);
  });
})();