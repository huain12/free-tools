/* Free Tools — shared behaviour: theme toggle, mobile nav, homepage search, copy buttons. */
(function () {
  "use strict";

  /* ----- Theme: light default, persisted in localStorage ----- */
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("ft-theme"); } catch (e) { /* private mode */ }
  if (stored === "dark" || stored === "light") {
    root.setAttribute("data-theme", stored);
  }
  function syncToggleLabel() {
    var btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = root.getAttribute("data-theme") === "dark" ? "☀ Light" : "🌙 Dark";
  }
  syncToggleLabel();
  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("ft-theme", next); } catch (e) { /* ignore */ }
      syncToggleLabel();
    });
  }

  /* ----- Mobile nav ----- */
  var navToggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("main-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
  }

  /* ----- Homepage live search ----- */
  var search = document.getElementById("tool-search");
  if (search) {
    var applySearch = function () {
      var q = search.value.trim().toLowerCase();
      var anyVisible = false;
      document.querySelectorAll(".tool-card").forEach(function (card) {
        var hay = (card.getAttribute("data-name") || "") + " " +
                  (card.getAttribute("data-keywords") || "") + " " +
                  card.textContent;
        var show = !q || hay.toLowerCase().indexOf(q) !== -1;
        card.style.display = show ? "" : "none";
        if (show) anyVisible = true;
      });
      document.querySelectorAll("[data-cat-section]").forEach(function (sec) {
        var visible = sec.querySelectorAll(".tool-card:not([style*='none'])").length > 0;
        sec.style.display = visible ? "" : "none";
      });
      var noRes = document.getElementById("no-results");
      if (noRes) {
        /* Show only for a real query with zero matches; an empty search never shows it. */
        var showNoRes = !!q && !anyVisible;
        noRes.hidden = !showNoRes;
        noRes.style.display = showNoRes ? "block" : "none";
      }
      var pop = document.getElementById("popular-section");
      var lat = document.getElementById("latest-section");
      [pop, lat].forEach(function (s) { if (s) s.style.display = q ? "none" : ""; });
    };
    search.addEventListener("input", applySearch);
    applySearch();
  }

  /* ----- Copy buttons: data-copy="#id" copies that element's text/value ----- */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-copy]");
    if (!btn) return;
    var target = document.querySelector(btn.getAttribute("data-copy"));
    if (!target) return;
    var text = ("value" in target) ? target.value : target.textContent;
    if (!text) return;
    function done() {
      var old = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(function () { btn.textContent = old; }, 1500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else {
      fallbackCopy(text); done();
    }
  });
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  /* ----- Footer year ----- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ----- Go to top button ----- */
  /* The button sits after this script in the HTML, so init after parsing. */
  var initGoTop = function () {
    var goTop = document.getElementById("go-top");
    if (!goTop) return;
    var reduceMotion = false;
    try {
      reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) { /* no matchMedia */ }
    var onScrollTop = function () {
      var y2 = window.scrollY || window.pageYOffset || 0;
      if (y2 > 300) { goTop.classList.add("visible"); }
      else { goTop.classList.remove("visible"); }
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });
    onScrollTop();
    goTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGoTop);
  } else {
    initGoTop();
  }
})();
