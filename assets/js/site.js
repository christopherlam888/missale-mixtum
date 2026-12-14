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

  /* Rubric openers per language. A paragraph whose first words match one of
     these is an instruction to the celebrant, not a text to be spoken. */
  var RUBRIC_START_EN = [
    "the priest", "the deacon", "the choir", "the people", "the reader", "the cantor",
    "then he", "then the", "then it", "while the", "if the", "when the", "after the",
    "all respond", "all sing", "all stand", "all kneel", "all sit", "he may", "he recites",
    "he says", "he continues", "he sings", "he takes", "he breaks", "he lifts", "he joins",
    "he kisses", "he goes", "he turns", "standing", "with hands", "unless the",
    "unless a", "one of", "instead of", "in place", "in ferial", "at the", "during",
    "the celebrant", "a reader", "the faith", "having said", "having done",
    "the sign", "the fraction", "the blessing", "the dismissal", "they respond",
    "it is", "this is", "these are", "may our", "the faithful", "here follows",
    "the words", "another", "which", "where"
  ];
  var RUBRIC_START_LAT = [
    "sacerdos",
    "diaconus",
    "chorus",
    "populus",
    "omnes",
    "lector",
    "cantor",
    "deinde",
    "dum",
    "si oblationes",
    "si",
    "cum",
    "post",
    "ante",
    "stat",
    "manibus",
    "dicens",
    "dicit",
    "recitat",
    "cantat",
    "proclamat",
    "procedit",
    "prosequitur",
    "osculatur",
    "omit",
    "prælegendum omittitur",
    "prælegendum",
    "ad altare",
    "in feriis",
    "in dominicis",
    "in missis",
    "locum",
    "partes",
    "unus",
    "alter",
    "nomen",
    "fides",
    "amen dicitur",
    "amen",
    "corporátio",
    "natívitas",
    "circumcísio",
    "apparítio",
    "pássio",
    "mors",
    "resurréctio",
    "glória",
    "regnum",
    "canitur",
    "dicitur",
    "legitur",
    "sacrificium laus",
    "pro opportunitate",
    "inter",
    "donec",
    "tunc",
    "versus",
    "hic",
    "hoc",
    "haec"
  ];
  var RUBRIC_START_ES = [
    "el sacerdote", "el diácono", "el coro", "el pueblo", "el lector", "todos",
    "luego", "mientras", "si", "con las", "después", "antes", "de pie", "dice",
    "recita", "canta", "proclama", "se dice", "se canta", "se lee", "se dirige",
    "se acercan", "omite", "uno de", "en su lugar", "si no", "no se",
    "el Señor esté", "otro", "alternativa", "en las ferias", "en los domingos",
    "en las misas", "todos responden", "todos cantan", "todos dicen",
    "el sacerdote y", "el sacerdote dice", "el sacerdote con", "el coro canta"
  ];

  function isRubricStart(line, lang) {
    var words = line.split(/\s+/);
    var head = (words[0] || "").toLowerCase();
    var start2 = (head + " " + (words[1] || "")).toLowerCase();
    var list = lang === "latin" ? RUBRIC_START_LAT :
               lang === "castellano" ? RUBRIC_START_ES : RUBRIC_START_EN;
    for (var i = 0; i < list.length; i++) {
      var phrase = list[i];
      /* match when the line begins with the phrase as whole words */
      if (head === phrase || start2 === phrase) return true;
      if (start2.indexOf(phrase + " ") === 0 && phrase.indexOf(" ") > 0) return true;
    }
    return false;
  }

  /* Render a raw ordinary block (plain text with short lines) into HTML.
     Lines in CAPS -> .ordtitle; "R/. ..." -> .resp; "V/. ..." -> .versic;
     paragraphs that open with a rubric phrase -> .rubric (grey italics). */
  window.mm.renderOrdinaryBlock = function (text, lang) {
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
    var bufIsRubric = false;

    function flush() {
      if (buf.length) {
        out.push('<p' + (bufIsRubric ? ' class="rubric"' : "") + ">" + esc(buf.join(" ")) + "</p>");
        buf = [];
        bufIsRubric = false;
      }
    }

    lines.forEach(function (line) {
      /* short numbered lines (fraction mysteries 1.-9.) stay one per line */
      if (/^\d\.\s+\S/.test(line) && line.split(/\s+/).length <= 4) {
        flush();
        out.push('<p class="mystery">' + esc(line.replace(/\s+/g, " ")) + "</p>");
        return;
      }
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
      /* a line that opens with a rubric phrase starts a new paragraph, so
         instructions never run together with spoken prayer text */
      if (isRubricStart(clean, lang)) {
        flush();
        bufIsRubric = true;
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
