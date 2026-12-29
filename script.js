// GeekTek AI Technologies - Phase 3.
// 1) Mobile navigation toggle. The nav is fully usable without
//    JavaScript on wide screens (CSS shows it); on small screens this
//    button opens it.
// 2) Sticky header state.
// 3) Scroll reveal, one ruled motion family (see styles.css tokens).
//    Reveal is progressive enhancement only: without JavaScript the
//    page is fully visible, and under prefers-reduced-motion nothing
//    is hidden or animated.
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Reveal setup clears the head-script failsafe timer.
  if (window.__rf) {
    clearTimeout(window.__rf);
  }
  document.documentElement.classList.remove("no-anim");

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll(
    ".hero-copy > *, .hero-art, .facts-grid > p, .section .eyebrow, " +
      ".section h2, .section-lede, .step, .card, .gear, " +
      ".about-grid > *, .contact .wrap > *, .section-action"
  );

  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) {
      el.classList.add("in");
    });
    return;
  }

  // Stagger by position inside the element's parent group, capped.
  var groups = new Map();
  targets.forEach(function (el) {
    var parent = el.parentElement;
    var idx = groups.get(parent) || 0;
    groups.set(parent, idx + 1);
    el.style.setProperty("--rd", Math.min(idx * 70, 350) + "ms");
  });

  var observer = null;
  function markIn(el) {
    if (el.classList.contains("in")) {
      return;
    }
    el.classList.add("in");
    if (observer) {
      observer.unobserve(el);
    }
    // After the reveal lands, clear the stagger delay so hover
    // transitions on cards answer immediately.
    setTimeout(function () {
      el.style.removeProperty("--rd");
    }, 1100);
  }

  observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          markIn(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  targets.forEach(function (el) {
    observer.observe(el);
  });

  // Scroll-position fallback: IntersectionObserver delivery can lag on
  // fast scrolls and in headless rendering, so a plain rect check on
  // scroll keeps the reveal honest everywhere.
  var ticking = false;
  function revealCheck() {
    var limit = window.innerHeight * 0.94;
    targets.forEach(function (el) {
      if (
        !el.classList.contains("in") &&
        el.getBoundingClientRect().top < limit
      ) {
        markIn(el);
      }
    });
  }
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(function () {
          revealCheck();
          ticking = false;
        });
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", revealCheck);
  revealCheck();
  setTimeout(revealCheck, 800);
})();
