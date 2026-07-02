/* ============================================================
   SREE AMMAN BOREWELLS — interactions
   Scroll reveals, counters, parallax, nav, FAQ, form handling.
   All motion respects prefers-reduced-motion.
   ============================================================ */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Treat low-core devices as low-performance: skip parallax there.
  var lowPerf = (navigator.hardwareConcurrency || 8) <= 2;

  /* ---------- Page loader ---------- */
  var loader = document.querySelector(".page-loader");
  function hideLoader() {
    if (loader) loader.classList.add("is-done");
  }
  if (document.readyState === "complete") hideLoader();
  else window.addEventListener("load", hideLoader);
  setTimeout(hideLoader, 2200); // safety: never trap the user behind the loader

  /* ---------- Sticky header ---------- */
  var header = document.getElementById("siteHeader");
  var lastScrolled = false;
  function onScrollHeader() {
    var scrolled = window.scrollY > 40;
    if (scrolled !== lastScrolled && header) {
      header.classList.toggle("is-scrolled", scrolled);
      lastScrolled = scrolled;
    }
  }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
    });
    // On mobile, tapping a parent item with children expands its submenu first.
    nav.querySelectorAll(".nav__item--dropdown > a").forEach(function (link) {
      link.addEventListener("click", function (e) {
        if (window.innerWidth > 1160) return; // must match the CSS nav-collapse breakpoint
        var li = link.parentElement;
        if (!li.classList.contains("is-open")) {
          e.preventDefault();
          nav.querySelectorAll(".nav__item--dropdown.is-open").forEach(function (o) {
            if (o !== li) o.classList.remove("is-open");
          });
          li.classList.add("is-open");
        }
      });
    });
  }

  /* ---------- Scroll reveals ---------- */
  var revealTargets = document.querySelectorAll("[data-reveal], .stagger");
  if ("IntersectionObserver" in window && !reducedMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add("is-visible");
        if (el.classList.contains("stagger")) {
          Array.prototype.forEach.call(el.children, function (child, i) {
            child.style.transitionDelay = Math.min(i * 90, 540) + "ms";
          });
        }
        io.unobserve(el);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll("[data-count]");
  function animateCounter(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1800;
    var start = null;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.round(target * eased);
      el.textContent = val.toLocaleString("en-IN") + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if (counters.length) {
    if ("IntersectionObserver" in window && !reducedMotion) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            cio.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { cio.observe(el); });
    } else {
      counters.forEach(function (el) {
        el.textContent =
          parseFloat(el.getAttribute("data-count")).toLocaleString("en-IN") +
          (el.getAttribute("data-suffix") || "");
      });
    }
  }

  /* ---------- Subtle parallax ---------- */
  var parallaxEls = document.querySelectorAll(".parallax");
  if (parallaxEls.length && !reducedMotion && !lowPerf) {
    var ticking = false;
    function parallaxFrame() {
      parallaxEls.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        var progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
        var depth = parseFloat(el.getAttribute("data-depth") || "24");
        el.style.transform = "translateY(" + (progress * depth).toFixed(1) + "px)";
      });
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) {
        requestAnimationFrame(parallaxFrame);
        ticking = true;
      }
    }, { passive: true });
    parallaxFrame();
  }

  /* ---------- FAQ accordions ---------- */
  document.querySelectorAll(".faq__item").forEach(function (item) {
    var btn = item.querySelector(".faq__q");
    var panel = item.querySelector(".faq__a");
    if (!btn || !panel) return;
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Quote / enquiry forms ----------
     Lead-tracking ready: swap the redirect below for a POST to your
     CRM / Google Sheet / WhatsApp API endpoint when available. */
  document.querySelectorAll("form[data-lead-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var required = form.querySelectorAll("[required]");
      var valid = true;
      required.forEach(function (field) {
        field.style.borderColor = "";
        if (!field.value.trim()) {
          field.style.borderColor = "#b3392e";
          valid = false;
        }
      });
      if (!valid) return;

      // Build a WhatsApp message from the form so leads arrive instantly
      // even before a backend is connected.
      var data = new FormData(form);
      var lines = ["New enquiry from website:"];
      data.forEach(function (value, key) {
        if (value && typeof value === "string" && value.trim()) {
          lines.push(key.replace(/_/g, " ") + ": " + value.trim());
        }
      });
      var waNumber = form.getAttribute("data-wa") || "";
      if (waNumber) {
        window.open(
          "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(lines.join("\n")),
          "_blank",
          "noopener"
        );
      }
      window.location.href = "/thank-you/";
    });
  });

  /* ---------- File upload label ---------- */
  document.querySelectorAll(".form-upload input[type=file]").forEach(function (input) {
    input.addEventListener("change", function () {
      var label = input.closest(".form-upload").querySelector("span");
      if (label && input.files.length) label.textContent = input.files[0].name;
    });
  });
})();
