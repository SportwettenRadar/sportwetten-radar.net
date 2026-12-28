/* Premium-Schicht (nur Startseite): Kennzahlen-Leiste aus den Trackrecord-Daten, Einblenden beim Scrollen.
   Ohne JavaScript bleibt die Seite vollständig lesbar. Die Zahlen kommen aus window.TRACKRECORD_JAHRE (von der Automatik geschrieben). */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function de(n, k) { return n.toLocaleString("de-DE", { minimumFractionDigits: k, maximumFractionDigits: k }); }

  // Kennzahlen-Leiste: erst ab 100 Live-Wetten im Jahr (wie die Jahreskurve)
  var box = document.querySelector("[data-hero-stats]");
  var jahre = (window.TRACKRECORD_JAHRE || []).slice().sort(function (a, b) { return a.jahr - b.jahr; });
  /* Jahreswechsel: neuestes Jahr mit mindestens 100 Live-Wetten (bis das neue Jahr 100 erreicht, bleibt das Vorjahr stehen) */
  var vollJ = jahre.filter(function (x) { return x.wetten >= 100; });
  var J = vollJ.length ? vollJ[vollJ.length - 1] : (jahre.length ? jahre[jahre.length - 1] : null);
  if (box && J && J.wetten >= 100 && J.quote > 0) {
    var tq = J.treffer / J.wetten * 100, be = 100 / J.quote;
    var ab = J.ab ? J.ab.split("-").reverse().slice(0, 2).join(".") + "." + J.ab.slice(0, 4) : "";
    var cells = [
      ["Live-Wetten" + (ab ? " seit " + ab + "*" : "*"), J.wetten, 0, ""],
      ["Trefferquote", tq, 1, "%"],
      ["Ø-Quote", J.quote, 2, ""],
      ["Break-even", Math.round(1000 / (Math.round(J.quote * 100) / 100)) / 10, 1, "%"]
    ];
    box.innerHTML = cells.map(function (c) {
      return '<div><div class="k">' + c[0] + '</div><div class="v" data-n="' + c[1] + '" data-d="' + c[2] + '">' +
        de(c[1], c[2]) + (c[3] ? "<small>" + c[3] + "</small>" : "") + "</div></div>";
    }).join("");
    box.hidden = false;
    var fn = document.querySelector("[data-hero-fn]");
    if (fn) fn.hidden = false;
    if (!reduce && "IntersectionObserver" in window) {
      var io0 = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          io0.disconnect();
          box.querySelectorAll(".v").forEach(function (el) {
            var to = parseFloat(el.getAttribute("data-n")), d = parseInt(el.getAttribute("data-d"), 10);
            var small = el.querySelector("small"), suffix = small ? small.outerHTML : "", t0 = performance.now();
            (function step(t) {
              var p = Math.min(1, (t - t0) / 1100), v = to * (1 - Math.pow(1 - p, 3));
              el.innerHTML = de(v, d) + suffix;
              if (p < 1) requestAnimationFrame(step); else el.innerHTML = de(to, d) + suffix;
            })(t0);
          });
        });
      }, { threshold: 0.4 });
      io0.observe(box);
    }
  }


  // Szene 4 (3D-Startseite): Jahreszahlen der Live-Wetten, erst ab 100 Wetten
  (function () {
    var el = document.querySelector("[data-sc4]");
    if (!el || !J || J.wetten < 100 || !(J.quote > 0)) return;
    var q2 = Math.round(J.quote * 100) / 100, tq = J.treffer / J.wetten * 100, be = Math.round(1000 / q2) / 10;
    var set = function (sel, v) { var e = el.querySelector(sel); if (e) e.firstChild ? (e.firstChild.nodeValue = v) : (e.textContent = v); return e; };
    var a = set("[data-sc4-tq]", de(tq, 1)); a.setAttribute("data-count", tq.toFixed(3));
    var w = set("[data-sc4-w]", String(J.wetten)); w.setAttribute("data-count", J.wetten);
    set("[data-sc4-t]", String(J.treffer));
    set("[data-sc4-q]", de(q2, 2));
    set("[data-sc4-be]", de(be, 1) + " %");
    if (J.stand) set("[data-sc4-stand]", "Jahr " + J.jahr + ", Stand " + J.stand.split("-").reverse().join(".") + ". ");
    if (J.teile) {
      var qt = { nachtraeglich: "Nachträglich berechnet. Die Regeln wurden auf diesen Daten entwickelt. Diese Wetten wurden so nicht versendet.",
        mitschrift: "In Echtzeit festgehalten, überwiegend nicht als Tipp versendet.", live: "Live versendet." };
      var kurz = function (i) { return i.split("-").reverse().slice(0, 2).join(".") + "."; };
      var fnq = el.querySelector(".sc-fn");
      if (fnq) fnq.textContent = J.teile.map(function (t) { return "* " + kurz(t.von) + "–" + kurz(t.bis) + " (" + t.treffer + " von " + t.wetten + "): " + qt[t.q]; }).join(" ") +
        " Vergangene Ergebnisse sind kein Versprechen für die Zukunft.";
    }
    el.hidden = false;
  })();

  // Einblenden beim Scrollen
  if (!reduce && "IntersectionObserver" in window) {
    var els = document.querySelectorAll(".premium .section-head, .premium .cards .card, .premium .step, .premium .price, .premium .promo, .premium .tr-section .trk, .premium .s-chart, .premium .about .split, .viz-press");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el, i) {
      var r = el.getBoundingClientRect();
      if (r.top > window.innerHeight) { if (!el.classList.contains("viz-press")) el.classList.add("rv"); io.observe(el); }
      else el.classList.add("in");
    });
  } else {
    document.querySelectorAll(".viz-press").forEach(function (el) { el.classList.add("in"); });
  }
})();
