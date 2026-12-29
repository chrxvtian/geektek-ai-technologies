document.documentElement.classList.add("js");
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) { document.documentElement.setAttribute("data-motion", "reduced"); }
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function closeNav(returnFocus) {
    if (!nav) return;
    nav.classList.remove("open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      if (returnFocus) toggle.focus();
    }
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var first = nav.querySelector("a");
        if (first) first.focus();
      }
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) closeNav(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) closeNav(true); });
    document.addEventListener("mousedown", function (e) {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) closeNav(false);
    });
    document.addEventListener("focusin", function (e) {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) closeNav(false);
    });
  }
  var chip = document.getElementById("contact-chip");
  if (chip) {
    chip.hidden = false;
    if ("IntersectionObserver" in window) {
      var chipBlocked = new Set();
      var stripBlocked = new Set();
      var chipKb = false;
      var chipUpdate = function () {
        /* Hard blockers (hero, contact section, footer) always stand the
           chip down. The strip stand-down yields to keyboard users: once
           Tab navigation starts, or while focus is inside the chip, the
           chip stays shown so it can always be reached and never hides
           out from under its own focus. */
        var stripClear = stripBlocked.size === 0 || chipKb || chip.contains(document.activeElement);
        chip.classList.toggle("show", chipBlocked.size === 0 && stripClear);
      };
      document.addEventListener("focusin", chipUpdate);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Tab" && !chipKb) { chipKb = true; chipUpdate(); }
      });
      var chipIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { chipBlocked.add(entry.target); }
          else { chipBlocked.delete(entry.target); }
        });
        chipUpdate();
      }, { threshold: 0 });
      [".hero", "#contact", ".site-footer"].forEach(function (sel) {
        var el = document.querySelector(sel);
        if (el) chipIO.observe(el);
      });
      /* The chip also stands down whenever any other interactive element
         or heading sits in the bottom strip of the viewport where the
         chip floats, so it never covers a link, button, or heading. */
      var stripIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { stripBlocked.add(entry.target); }
          else { stripBlocked.delete(entry.target); }
        });
        chipUpdate();
      }, { rootMargin: "-" + Math.max(window.innerHeight - 84, 0) + "px 0px 0px 0px", threshold: 0 });
      document.querySelectorAll("main a, main button, main summary, main h2, main h3").forEach(function (el) {
        if (!chip.contains(el)) stripIO.observe(el);
      });
    } else {
      chip.classList.add("show");
    }
  }
  var items = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var gate = window.innerHeight * 0.92;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach(function (el) {
    if (el.getBoundingClientRect().top < gate) { el.classList.add("in"); }
    else { io.observe(el); }
  });
})();
