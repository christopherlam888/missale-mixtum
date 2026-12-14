/* Mozarabic Missal — shared behaviour: theme, language pair, nav rendering. */
(function () {
  "use strict";

  var LS_THEME = "mm-theme";
  var LS_LANG = "mm-lang";

  /* ---------- theme ---------- */

  function applyTheme(mode) {
    var dark = mode === "dark" ||
      (mode === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }

  var storedTheme;
  try { storedTheme = localStorage.getItem(LS_THEME) || "auto"; }
  catch (e) { storedTheme = "auto"; }

  applyTheme(storedTheme);

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
    if (getTheme() === "auto") applyTheme("auto");
  });

  function getTheme() {
    try { return localStorage.getItem(LS_THEME) || "auto"; }
    catch (e) { return "auto"; }
  }

  window.mm = {
    cycleTheme: function () {
      var order = ["auto", "dark", "light"];
      var cur = getTheme();
      var next = order[(order.indexOf(cur) + 1) % 3];
      try { localStorage.setItem(LS_THEME, next); } catch (e) {}
      applyTheme(next);
      return next;
    },
    theme: getTheme,
    applyTheme: applyTheme
  };

  /* ---------- language pair ---------- */

  function getPair() {
    try { return localStorage.getItem(LS_LANG) || "en"; }
    catch (e) { return "en"; }
  }

  window.mm.getPair = getPair;
  window.mm.setPair = function (p) {
    try { localStorage.setItem(LS_LANG, p); } catch (e) {}
    window.location.reload();
  };

  /* ---------- nav ---------- */

  window.mm.renderChrome = function () {
    var topbar = document.createElement("header");
    topbar.className = "topbar";
    topbar.innerHTML =
      '<div class="topbar-inner">' +
      '<a class="brand" href="./index.html">' +
      '<span class="brand-mark">Missale Mixtum</span>' +
      '<span class="brand-sub">the Mozarabic rite</span>' +
      '</a>' +
      '<nav class="nav-links" aria-label="Site">' +
      '<a href="./ordinary.html" data-page="ordinary">Ordinary</a>' +
      '<a href="./calendar.html" data-page="calendar">Calendar</a>' +
      '<a href="./chant.html">Chant</a>' +
      '<a href="./about.html">About</a>' +
      '</nav>' +
      '<div class="topbar-actions">' +
      '<button class="icon-btn" id="langToggle" type="button" title="Switch side-by-side language"></button>' +
      '<button class="icon-btn" id="themeToggle" type="button" title="Cycle light / dark / auto theme"></button>' +
      '</div>' +
      '</div>';

    document.body.insertBefore(topbar, document.body.firstChild);

    var themeBtn = topbar.querySelector("#themeToggle");
    themeBtn.innerHTML = themeIcon();
    themeBtn.addEventListener("click", function () {
      var mode = window.mm.cycleTheme();
      themeBtn.innerHTML = themeIcon();
      themeBtn.title = "Theme: " + mode;
    });

    var langBtn = topbar.querySelector("#langToggle");
    function paintLang() {
      var p = window.mm.getPair();
      langBtn.innerHTML = langIcon();
      langBtn.title = "Side-by-side: Latin + " + (p === "en" ? "English" : "Español");
    }
    paintLang();
    langBtn.addEventListener("click", function () {
      window.mm.setPair(getPair() === "en" ? "es" : "en");
    });

    var cur = topbar.querySelector('a[data-page="' + document.body.getAttribute("data-page") + '"]');
    if (cur) cur.setAttribute("aria-current", "page");
  };

  function themeIcon() {
    var t = window.mm.theme();
    if (t === "dark") return moonSvg();
    if (t === "light") return sunSvg();
    return autoSvg();
  }

  function langIcon() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h9M8.5 5c0 5-2 8-5.5 10M6 9.5c1 3 3.5 5.5 6.5 7M13.5 20l3.5-9 3.5 9M15.3 16.6h4.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function sunSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7" stroke-linecap="round"/></svg>';
  }

  function moonSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 13.6A8.4 8.4 0 1 1 10.4 3.8a6.9 6.9 0 0 0 9.8 9.8z" stroke-linejoin="round"/></svg>';
  }

  function autoSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6"/><path d="M12 3.4v17.2" stroke-linecap="round"/><path d="M12 3.4a8.6 8.6 0 0 1 0 17.2" fill="currentColor" fill-opacity="0.5" stroke="none"/></svg>';
  }

  /* ---------- ordinary text parsing ---------- */

  /* Render a raw ordinary block (plain text with short lines) into HTML.
     Lines in CAPS -> .ordtitle; "R/. ..." -> .resp; "V/. ..." -> .versic;
     rubric-looking parenthesised or long prose paragraphs stay plain. */
  window.mm.renderOrdinaryBlock = function (text) {
    var lines = text.split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
    /* rejoin split markers: 'R/.' alone joins the next line; so do 'V/.' */
    var joined = [];
    lines.forEach(function (line) {
      if ((line === "R/." || line === "V/.") && joined.length) {
        joined[joined.length - 1] = joined[joined.length - 1];
        joined.push(line); // keep marker, will merge below
      } else {
        joined.push(line);
      }
    });
    for (var i = 0; i < joined.length - 1; i++) {
      if (joined[i] === "R/." || joined[i] === "V/.") {
        joined[i] = joined[i] + " " + joined[i + 1];
        joined.splice(i + 1, 1);
        i--;
      }
    }
    lines = joined;
    var out = [];
    var buf = [];

    function flush() {
      if (buf.length) {
        out.push("<p>" + esc(buf.join(" ")) + "</p>");
        buf = [];
      }
    }

    lines.forEach(function (line) {
      var clean = line.replace(/^(\d{1,2})\.\s*/, "");
      if (line === clean && /^\d{1,2}\.$/.test(line)) return; // bare number line
      var isTitle = clean.length > 2 && clean === clean.toUpperCase() &&
        /[A-ZÀ-ÝÆŒ]/.test(clean) && !/\.$|\.\.\./.test(clean);
      if (isTitle) {
        flush();
        out.push('<p class="ordtitle">' + esc(clean) + "</p>");
        return;
      }
      if (/^R\/?\.\s*[./]/.test(clean) || /^R\//.test(clean)) {
        flush();
        out.push('<p class="resp">' + esc(clean) + "</p>");
        return;
      }
      if (/^V\/?\./.test(clean)) {
        flush();
        out.push('<p class="versic">' + esc(clean) + "</p>");
        return;
      }
      buf.push(clean);
      if (/[.!?:]$/.test(clean) && clean.split(" ").length > 5) flush();
    });
    flush();
    return out.join("\n");
  };

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  window.mm.esc = esc;
})();
