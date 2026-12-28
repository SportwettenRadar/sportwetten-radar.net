/* Trackrecord — liest window.TRACKRECORD (Monate), window.TRACKRECORD_JAHRE (Kalenderjahre)
   und window.TRACKRECORD_TAGE (kumulierte Trefferquote in % je Tag, je Jahr neu beginnend) aus trackrecord-daten.js.
   Anzeige-Regeln: Monate zeigen Wetten, Treffer (mit Prozent) und Ø-Quote. Eine Rendite gibt es nirgends (jeder rechnet sie mit seinen eigenen Quoten selbst).
   Die Jahreskurve (Trefferquote mit Break-even) erscheint erst ab 100 Live-Wetten im Jahr.
   Startseite und Übersicht: Jahr + Monatstabelle. Monatsseiten: <div data-tr data-tr-monat="JJJJ-MM">.
   Diese Datei muss für neue Monate nicht angefasst werden. */
(function () {
  var root = document.querySelector("[data-tr]");
  if (!root) return;
  var body = root.querySelector("[data-tr-body]") || root;

  var MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli",
    "August", "September", "Oktober", "November", "Dezember"];
  /* Fußnote für nachträglich berechnete Zeiträume. Live-Wetten: 18.09.–30.11.2026.
     Einzelspiele: bis 10.10.2026. Kein Modellbezug, keine Regeln/Daten von Modellen nennen. */
  function fussnote(series) {
    var einz = modus === "einzel", quelle = einz ? einzTage : tage;
    var rr = series.filter(function (x) { return x.rr; });
    /* Komplett nachträglich berechneter Zeitraum (z. B. September): Zeitraum der ganzen Testphase nennen */
    if (rr.length && rr.length === series.length) rr = quelle.filter(function (x) { return x.rr; });
    var bis = einz ? (rr.length ? rr[rr.length - 1].d : "2026-10-10") : "2026-11-30";
    if (einz) return "* " + dm(einzJahre.length ? einzJahre[0].ab : "2026-09-01") + "–" + dm(bis) + ": nachträglich berechnet, nicht live verschickt.";
    return "* " + dm("2026-09-18") + "–" + dm(bis) + ": nachträglich berechnet, nicht live verschickt.";
  }
  var PFLICHT = "Verlustserien gehören dazu.";
  /* Herkunft der Live-Wetten (Daniel, 28.12.2026): steht sichtbar direkt an Zahlen, Kurve, Monats- und Jahreswerten */
  var Q_TEXT = { nachtraeglich: "Nachträglich berechnet. Die Regeln wurden auf diesen Daten entwickelt. Diese Wetten wurden so nicht versendet.",
    mitschrift: "In Echtzeit festgehalten, überwiegend nicht als Tipp versendet.", live: "Live versendet." };
  var Q_KURZ = { nachtraeglich: "nachträglich", mitschrift: "mitgeschrieben", live: "live" };
  function chips(list) { return (list || []).map(function (t) { return '<span class="q-chip q-' + t.q + '">' + Q_KURZ[t.q] + '</span>'; }).join(""); }
  function teileBlock(list) {
    if (!list || !list.length) return "";
    return '<ul class="q-teile">' + list.map(function (t) {
      return '<li class="q-' + t.q + '"><div class="q-kopf"><span class="q-chip q-' + t.q + '">' + Q_KURZ[t.q] + '</span><span>' + dm(t.von) + '–' + dm(t.bis) + '</span></div>' +
        '<div class="q-zahl">' + t.treffer + ' von ' + t.wetten + ' · ' + pz(t.treffer, t.wetten) + (isNum(t.quote) ? ' · Ø-Quote ' + de(t.quote, 2) : '') + '</div>' +
        '<p>' + Q_TEXT[t.q] + '</p></li>';
    }).join("") + '</ul>';
  }
  var QUOTE_DEF = "Ø-Quote: Durchschnitt der Quoten aller gesetzten Live-Wetten im Zeitraum.";
  var BREAKEVEN = "Break-even: Ab dieser Trefferquote (100 ÷ Ø-Quote) gleichen Treffer und Fehlschläge sich aus.";
  var HINWEIS = "Eine Rendite zeigen wir nicht: Die Quote einer Meldung ist die Einstiegsquote, deine Rendite rechnest du mit deinen eigenen Wetten selbst.";

  var data = (window.TRACKRECORD || [])
    .filter(function (m) { return m && /^\d{4}-\d{2}$/.test(m.monat); })
    .sort(function (a, b) { return a.monat < b.monat ? -1 : 1; });
  var tage = (window.TRACKRECORD_TAGE || []).slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; });
  var jahre = (window.TRACKRECORD_JAHRE || []).slice().sort(function (a, b) { return a.jahr - b.jahr; });
  /* Einzelspiele zum Kombinieren: eigene Kurve (kumulierte Trefferquote), ohne Quote */
  var einzTage = (window.TRACKRECORD_EINZEL_TAGE || []).slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; });
  var mrTage = (window.TRACKRECORD_MR_TAGE || []).slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; });
  var mrJahre = (window.TRACKRECORD_MR_JAHRE || []).slice().sort(function (a, b) { return a.jahr - b.jahr; });
  var MR_HINWEIS = "Money Race: immer nur ein Tipp zur selben Zeit. Die Trefferquote gilt je Tipp, abgebrochene oder verschobene Tipps zählen wir getrennt und nicht als Treffer. Ein Tag läuft wie bei den Live-Wetten von 08:00 bis 08:00 Uhr. Verlustserien gehören dazu.";
  var MR_LEER = "Hier erscheinen die Ergebnisse von Money Race, sobald die Auswertung vorliegt. Die Jahreskurve folgt, sobald das Jahr 100 Tipps hat.";
  var einzJahre = (window.TRACKRECORD_EINZEL_JAHRE || []).slice().sort(function (a, b) { return a.jahr - b.jahr; });
  var EINZEL_HINWEIS = "Die Trefferquote gilt je Einzelspiel. Eine Kombi gewinnt nur, wenn alle ihre Tipps treffen. Eine einheitliche Quote gibt es nicht, deshalb zeigen wir hier nur die Trefferquote.";
  var modus = "live";
  if (root.hasAttribute("data-tr-liste")) {
    var hsh = (location.hash || "").replace("#", "");
    if (hsh === "money-race") modus = "mr"; else if (hsh === "einzelspiele") modus = "einzel";
  }
  var MAX_JAHRE = 3; /* aktuelles Jahr und die zwei Vorjahre; ältere Jahre fallen heraus */

  if (!data.length) {
    body.innerHTML = '<p class="trk-empty">Der erste Monatsbericht erscheint am 1. des kommenden Monats.</p>';
    return;
  }

  function de(n, k) { return n.toLocaleString("de-DE", { minimumFractionDigits: k, maximumFractionDigits: k }); }
  function signed(n, k) { return n > 0 ? "+" + de(n, k) : n < 0 ? "−" + de(Math.abs(n), k) : de(0, k); }
  function monthName(key) { var p = key.split("-"); return MONATE[parseInt(p[1], 10) - 1] + " " + p[0]; }
  function dm(iso) { var p = iso.split("-"); return p[2] + "." + p[1] + "."; }
  function dmy(iso) { return dm(iso) + iso.slice(0, 4); }
  /* Trefferquote als Text; bei 0 Wetten/Tipps ein Strich statt 0,0 % */
  function pz(t, n) { return n > 0 ? de(t / n * 100, 1) + " %" : "–"; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function isNum(x) { return typeof x === "number"; }

  /* Kennzahlen klein unter der Kurve: Wetten, Treffer (mit Prozent), Ø-Quote. Eine Rendite gibt es nirgends. */
  function nums(L) {
    return '<dl class="trk-nums">' +
      '<div><dt>Wetten</dt><dd>' + L.wetten + '</dd></div>' +
      '<div><dt>Treffer</dt><dd>' + L.treffer + ' <small>(' + pz(L.treffer, L.wetten) + ')</small></dd></div>' +
      (isNum(L.quote) ? '<div><dt>Ø-Quote</dt><dd>' + de(L.quote, 2) + '</dd></div>' : '') +
    '</dl>';
  }

  /* Skala der Jahreskurve: Trefferquote in %, auf 5-%-Schritte gerundet, */
  function scale(series, be) {
    var vals = series.map(function (s) { return s.q; });
    if (isNum(be)) vals.push(be);
    var lo = Math.floor((Math.min.apply(null, vals) - 2) / 5) * 5, hi = Math.ceil((Math.max.apply(null, vals) + 2) / 5) * 5;
    return { lo: lo, hi: hi };
  }

  /* Die große Kurve (nur Jahr, nur ab 100 Wetten): kumulierte Trefferquote je Tag, Skala am rechten Rand,
     letzter Wert als Punkt mit Beschriftung, Bereich ab Livestart hinterlegt. */
  function chart(series, label, W, be, wetten, treffer) {
    if (series.length < 2) return "";
    var H = W < 520 ? 260 : Math.round(W * 0.42);
    var L = 10, R = 14, T = 42, B = 30, n = series.length;
    var sc = scale(series, be), lo = sc.lo, hi = sc.hi;
    function X(i) { return L + i / (n - 1) * (W - L - R); }
    function Y(v) { return T + (1 - (v - lo) / (hi - lo)) * (H - T - B); }
    var g = "";
    for (var v = lo; v <= hi; v += 5) {
      g += '<line class="trk-grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '"/>' +
           (v === lo && series.some(function (x) { return x.s; }) ? '' : '<text class="trk-ax" x="' + (W - R) + '" y="' + (Y(v) - 5).toFixed(1) + '" text-anchor="end">' + v + ' %</text>');
    }
    var mitQ = series.some(function (s) { return s.s; });
    if (mitQ) {
      var start = 0;
      for (var a = 1; a <= n; a++) {
        if (a < n && series[a].s === series[start].s) continue;
        var x0 = start === 0 ? L : X(start - 0.5), x1 = a === n ? W - R : X(a - 0.5);
        g += '<rect class="q-band q-' + series[start].s + '" x="' + x0.toFixed(1) + '" y="' + (H - B - 6) + '" width="' + Math.max(3, x1 - x0).toFixed(1) + '" height="6"/>';
        if (x1 - x0 > 80) g += '<text class="trk-ax" x="' + ((x0 + x1) / 2).toFixed(1) + '" y="' + (H - B - 12) + '" text-anchor="middle">' + Q_KURZ[series[start].s] + '</text>';
        start = a;
      }
    }
    var li = -1;
    for (var i = 0; !mitQ && i < n; i++) { if (!series[i].rr) { li = i; break; } }
    if (li > 0) {
      g += '<rect class="trk-live" x="' + X(li - 0.5).toFixed(1) + '" y="' + T + '" width="' + (W - R - X(li - 0.5)).toFixed(1) + '" height="' + (H - T - B) + '"/>' +
           '<text class="trk-ax trk-ax--live" x="' + (X(li - 0.5) - 5).toFixed(1) + '" y="' + (H - B - 30) + '" text-anchor="end">live</text>';
    } else if (li === 0) {
      g += '<text class="trk-ax trk-ax--live" x="' + (L + 6) + '" y="' + (H - B - 30) + '">live</text>';
    }
    if (isNum(be)) {
      g += '<line class="trk-zero" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(be).toFixed(1) + '" y2="' + Y(be).toFixed(1) + '"/>' +
           '<text class="trk-ax trk-ax--be" x="' + (L + 2) + '" y="' + (Y(be) - 6).toFixed(1) + '">Break-even ' + de(be, 1) + ' %</text>';
    }
    g += '<polyline class="trk-curve" points="' + series.map(function (s, k) { return X(k).toFixed(1) + "," + Y(s.q).toFixed(1); }).join(" ") + '"/>';
    var last = series[n - 1], lx = X(n - 1), ly = Y(last.q);
    g += '<circle class="trk-dot" cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" r="6"/>' +
         '<text class="trk-end" x="' + (W - R) + '" y="16" text-anchor="end">' + de(last.q, 1) + ' %<tspan class="trk-end-sub"> · ' + treffer + ' von ' + wetten + '</tspan></text>';
    var marks = [0];
    for (var k = 1; k < n - 8; k++) if (series[k].d.slice(8) === "01") marks.push(k);
    marks.push(n - 1);
    /* Datumsmarken nicht übereinanderlegen: Marke weglassen, wenn sie der vorigen oder (bei Mittelmarken) der letzten zu nah kommt */
    marks = marks.filter(function (k, idx) {
      if (idx === 0 || k === n - 1) return true;
      return X(k) - X(marks[0]) >= 64 && (W - R) - X(k) >= 64;
    });
    marks.forEach(function (k, idx) {
      g += '<text class="trk-ax" x="' + (k === n - 1 ? W - R : X(k)).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="' + (idx === 0 ? "start" : k === n - 1 ? "end" : "middle") + '">' + dm(series[k].d) + '</text>';
    });
    g += '<g class="trk-cur" style="display:none"><line class="trk-cursor" y1="' + T + '" y2="' + (H - B) + '"/><circle class="trk-dot" r="4.5"/><text class="trk-tip"></text></g>';
    return '<svg class="trk-svg" viewBox="0 0 ' + W + ' ' + H + '" height="' + H + '" role="img" aria-label="' + esc(label) + '" data-w="' + W + '">' + g + '</svg>';
  }

  /* Tooltip beim Darüberfahren: Datum und Stand */
  function bindCursor(series, be) {
    var svg = body.querySelector(".trk-svg");
    if (!svg) return;
    var W = parseFloat(svg.getAttribute("data-w")), H = parseFloat(svg.getAttribute("height")), n = series.length;
    var L = 10, R = 14, T = 42, B = 30;
    var sc = scale(series, be), lo = sc.lo, hi = sc.hi;
    function X(i) { return L + i / (n - 1) * (W - L - R); }
    function Y(v) { return T + (1 - (v - lo) / (hi - lo)) * (H - T - B); }
    var c = svg.querySelector(".trk-cur"), cl = c.querySelector("line"), cc = c.querySelector("circle"), ct = c.querySelector("text");
    svg.onpointermove = function (ev) {
      var r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * W;
      var k = Math.max(0, Math.min(n - 1, Math.round((x - L) / (W - L - R) * (n - 1))));
      c.style.display = "";
      cl.setAttribute("x1", X(k)); cl.setAttribute("x2", X(k)); cc.setAttribute("cx", X(k)); cc.setAttribute("cy", Y(series[k].q));
      ct.textContent = dm(series[k].d) + "  " + de(series[k].q, 1) + " %";
      var right = k > n * 0.7;
      ct.setAttribute("text-anchor", right ? "end" : "start"); ct.setAttribute("x", X(k) + (right ? -8 : 8)); ct.setAttribute("y", T + 30);
    };
    svg.onpointerleave = function () { c.style.display = "none"; };
  }

  /* Monatstabelle: Wetten, Treffer (mit Prozent), Ø-Quote (nur, wenn mindestens ein Monat sie hat) */
  function table(activeKey, mitVs) {
    var mitQuote = data.some(function (m) { return isNum(m.live.quote); });
    var rows = data.slice().reverse().map(function (m) {
      var L = m.live, q = L.wetten > 0 ? L.treffer / L.wetten * 100 : 0;
      var mn = monthName(m.monat);
      if ((body.clientWidth || 640) < 480) mn = MONATE[parseInt(m.monat.slice(5), 10) - 1].slice(0, 3) + " " + m.monat.slice(2, 4);
      var name = mn + (m.rueckrechnung && !m.teile ? "*" : "");
      var cls = m.monat === activeKey ? ' class="is-active"' : "";
      return '<tr' + cls + '><th scope="row"><a href="monatsbericht-' + m.monat + '.html">' + name + '</a>' + (m.teile ? '<div class="q-chips">' + chips(m.teile) + '</div>' : '') + '</th>' +
        '<td>' + L.wetten + '</td><td>' + L.treffer + ' (' + pz(L.treffer, L.wetten) + ')</td>' +
        (mitQuote ? '<td>' + (isNum(L.quote) ? de(L.quote, 2) : "–") + '</td>' : '') +
        (mitVs ? '<td>' + (isNum(L.verlustserie) ? L.verlustserie : "–") + '</td>' : '') + '</tr>';
    }).join("");
    return '<div class="trk-table-wrap"><table class="trk-table"><thead><tr><th>Monat</th><th>Wetten</th><th>Treffer</th>' +
      (mitQuote ? '<th>Ø-Quote</th>' : '') + (mitVs ? '<th>Verlustserie</th>' : '') + '</tr></thead><tbody>' + rows + '</tbody></table></div>' + legende();
  }

  function legende() {
    var da = {};
    data.forEach(function (m) { (m.teile || []).forEach(function (t) { da[t.q] = 1; }); });
    var k = ["nachtraeglich", "mitschrift", "live"].filter(function (q) { return da[q]; });
    return k.length ? '<ul class="q-legende">' + k.map(function (q) { return '<li><span class="q-chip q-' + q + '">' + Q_KURZ[q] + '</span> ' + Q_TEXT[q] + '</li>'; }).join("") + '</ul>' : '';
  }
  function monatsKurz(m, stern) {
    var mn = monthName(m.monat);
    if ((body.clientWidth || 640) < 480) mn = MONATE[parseInt(m.monat.slice(5), 10) - 1].slice(0, 3) + " " + m.monat.slice(2, 4);
    return '<th scope="row"><a href="monatsbericht-' + m.monat + '.html">' + mn + (stern && m.rueckrechnung ? "*" : "") + '</a></th>';
  }
  /* Archiv Einzelspiele: Tipps und Treffer je Monat (keine Ø-Quote) */
  function tableEinzel() {
    var rows = data.slice().reverse().filter(function (m) { return m.einzelspiele && isNum(m.einzelspiele.tipps); }).map(function (m) {
      var E = m.einzelspiele, q = E.tipps > 0 ? E.treffer / E.tipps * 100 : 0;
      return '<tr>' + monatsKurz(m, true) + '<td>' + E.tipps + '</td><td>' + E.treffer + ' (' + pz(E.treffer, E.tipps) + ')</td></tr>';
    }).join("");
    if (!rows) return '<p class="trk-empty">Der erste Monatsbericht der Einzelspiele erscheint am 1. des kommenden Monats.</p>';
    return '<div class="trk-table-wrap"><table class="trk-table"><thead><tr><th>Monat</th><th>Tipps</th><th>Treffer</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }
  /* Archiv Money Race: Tipps, Treffer, Ø-Quote, längste Verlustserie je Monat (Betriebstag 08:00 bis 08:00, keine Euro, keine Rendite) */
  function tableMR() {
    var rows = data.slice().reverse().filter(function (m) { return m.moneyrace && isNum(m.moneyrace.tipps); }).map(function (m) {
      var M = m.moneyrace, q = M.tipps > 0 ? M.treffer / M.tipps * 100 : 0;
      return '<tr>' + monatsKurz(m, false) + '<td>' + M.tipps + '</td><td>' + M.treffer + ' (' + pz(M.treffer, M.tipps) + ')</td><td>' + (isNum(M.quote) ? de(M.quote, 2) : "–") +
        '</td><td>' + (isNum(M.verlustserie) ? M.verlustserie : "–") + '</td></tr>';
    }).join("");
    if (!rows) return '<p class="trk-empty">Der erste Money-Race-Monatsbericht erscheint am 1. Dezember 2026 (Money Race läuft seit 20.11.2026).</p>';
    return '<div class="trk-table-wrap"><table class="trk-table"><thead><tr><th>Monat</th><th>Tipps</th><th>Treffer</th><th>Ø-Quote</th><th>Verlustserie</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="trk-foot">' + MR_HINWEIS + '</p>';
  }

  function modusSchalter(fixed, liste) {
    if (fixed) return "";
    return '<div class="trk-tabs" role="group" aria-label="Angebot"><div class="trk-tabs-months">' +
      [["live", "Live-Wetten"], ["mr", "Money Race"], ["einzel", "Einzelspiele"]].map(function (m) {
        return '<button type="button" class="trk-tab" data-modus="' + m[0] + '" aria-pressed="' + (modus === m[0] ? "true" : "false") + '">' + m[1] + '</button>';
      }).join("") + '</div></div>';
  }

  /* Einzelspiele: Kennzahlen (Tipps, Treffer mit Prozent), keine Ø-Quote */
  function numsEinzel(J) {
    return '<dl class="trk-nums"><div><dt>Tipps</dt><dd>' + J.tipps + '</dd></div>' +
      '<div><dt>Treffer</dt><dd>' + J.treffer + ' <small>(' + pz(J.treffer, J.tipps) + ')</small></dd></div></dl>';
  }

  var active = null; /* null = neuestes Jahr, sonst Jahreszahl als Text (Reiter auf der Startseite) */

  function letzte(list) { return list.slice(-MAX_JAHRE); }
  function jahrWahl(list) {
    var l = letzte(list);
    var gew = l.filter(function (x) { return String(x.jahr) === active; })[0];
    if (gew) return gew;
    /* Ohne Auswahl: neuestes Jahr mit mindestens 100 Wetten/Tipps (Jahreswechsel: Vorjahr, bis das neue Jahr 100 erreicht) */
    var voll = l.filter(function (x) { return (x.wetten != null ? x.wetten : x.tipps) >= 100; });
    return voll.length ? voll[voll.length - 1] : l[l.length - 1];
  }
  /* Reiter je Angebot: erscheint, sobald es mindestens zwei Jahre gibt; zeigt das aktuelle und die zwei Vorjahre */
  function tabs(fixed, list) {
    var l = letzte(list || []);
    if (fixed || l.length < 2) return "";
    var cur = String(jahrWahl(list).jahr);
    return '<div class="trk-tabs" role="group" aria-label="Zeitraum"><div class="trk-tabs-months">' +
      l.slice().reverse().map(function (j) {
        return '<button type="button" class="trk-tab" data-k="' + j.jahr + '" aria-pressed="' + (cur === String(j.jahr) ? "true" : "false") + '">Jahr ' + j.jahr + '</button>';
      }).join("") + '</div></div>';
  }

  function render() {
    var fixed = root.getAttribute("data-tr-monat");
    var liste = root.hasAttribute("data-tr-liste");
    var W = Math.max(260, Math.min(960, body.clientWidth - 34 || 900));
    var hero, star, notes = "", key = null, fnSeries, einzel = false, mrBe = null;
    if (!fixed && !liste && modus === "mr") {
      einzel = true;
      star = false;
      if (!mrJahre.length) {
        hero = '<section class="trk-hero"><div class="trk-hero-head"><span class="trk-hero-title">Money Race</span></div><p class="trk-foot">' + MR_LEER + '</p><p class="trk-foot">' + MR_HINWEIS + '</p></section>';
        fnSeries = []; notes = [];
      } else {
        var MJ = jahrWahl(mrJahre);
        var mser = mrTage.filter(function (x) { return x.d.slice(0, 4) === String(MJ.jahr); });
        fnSeries = mser; notes = mser;
        var mq = MJ.tipps > 0 ? MJ.treffer / MJ.tipps * 100 : 0;
        var mfrei = mser.length > 1;
        hero = '<section class="trk-hero"><div class="trk-hero-head"><span class="trk-hero-title">Money Race · ab ' + dm(MJ.ab) + ' · Stand ' + dmy(MJ.stand) + '</span>' +
          (mfrei ? '<span class="trk-hero-sub">Trefferquote kumuliert' + (isNum(MJ.quote) ? ' · Ø-Quote ' + de(MJ.quote, 2) : '') + '</span>' : '') + '</div>' +
          (mfrei ? chart(mser, "Kumulierte Trefferquote Money Race je Tag im Jahr " + MJ.jahr + ", Stand " + de(mser[mser.length - 1].q, 1) + " Prozent", W, null, MJ.tipps, MJ.treffer) : '') +
          '<dl class="trk-nums"><div><dt>Tipps</dt><dd>' + MJ.tipps + '</dd></div><div><dt>Treffer</dt><dd>' + MJ.treffer + ' <small>(' + pz(MJ.treffer, MJ.tipps) + ')</small></dd></div>' +
          (isNum(MJ.quote) ? '<div><dt>Ø-Quote</dt><dd>' + de(MJ.quote, 2) + '</dd></div>' : '') +
          (isNum(MJ.verlustserie) ? '<div><dt>Längste Verlustserie</dt><dd>' + MJ.verlustserie + '</dd></div>' : '') + '</dl>' +
          (mfrei ? '' : '<p class="trk-foot">Die Jahreskurve folgt, sobald das Jahr 100 Tipps hat.</p>') +
          '<p class="trk-foot">' + MR_HINWEIS + '</p></section>';
      }
    } else if (!fixed && !liste && modus === "einzel" && einzJahre.length) {
      einzel = true;
      var EJ = jahrWahl(einzJahre);
      var eser = einzTage.filter(function (t) { return t.d.slice(0, 4) === String(EJ.jahr); });
      star = !!EJ.rueckrechnung; fnSeries = eser; notes = eser;
      var eab = EJ.ab.slice(5) === "01-01" ? "" : " · ab " + dm(EJ.ab);
      hero = '<section class="trk-hero"><div class="trk-hero-head"><span class="trk-hero-title">Jahr ' + EJ.jahr + eab + ' · Stand ' + dmy(EJ.stand) +
        (star ? '<sup class="trk-star">*</sup>' : '') + '</span>' +
        (eser.length > 1 ? '<span class="trk-hero-sub">Trefferquote kumuliert</span>' : '') + '</div>' +
        (eser.length > 1 ? chart(eser, "Kumulierte Trefferquote der Einzelspiele je Tag im Jahr " + EJ.jahr + ", Stand " + de(eser[eser.length - 1].q, 1) + " Prozent", W, null, EJ.tipps, EJ.treffer) : '') +
        numsEinzel(EJ) + '<p class="trk-foot">' + EINZEL_HINWEIS + '</p></section>';
    } else if (fixed) {
      var m = data.filter(function (x) { return x.monat === fixed; })[0] || data[data.length - 1];
      key = m.monat; star = !!m.rueckrechnung && !m.teile;
      fnSeries = tage.filter(function (t) { return t.d.slice(0, 7) === key; });
      var teil = function (titel, inner) { return '<section class="trk-hero trk-hero--teil"><div class="trk-hero-head"><span class="trk-hero-title">' + titel + '</span></div>' + inner + '</section>'; };
      hero = '<section class="trk-hero"><div class="trk-hero-head"><span class="trk-hero-title">' + monthName(key) + (star ? '<sup class="trk-star">*</sup>' : '') + '</span></div>' +
        '<p class="trk-teil-titel">Live-Wetten</p>' + nums(m.live) + teileBlock(m.teile) + '</section>';
      if (m.einzelspiele && isNum(m.einzelspiele.tipps)) hero += teil("Einzelspiele", numsEinzel(m.einzelspiele));
      if (m.moneyrace && isNum(m.moneyrace.tipps)) {
        var MM = m.moneyrace, mqq = MM.tipps > 0 ? MM.treffer / MM.tipps * 100 : 0;
        hero += teil("Money Race" + (MM.ab ? " · ab " + dm(MM.ab) : ""),
          '<dl class="trk-nums"><div><dt>Tipps</dt><dd>' + MM.tipps + '</dd></div><div><dt>Treffer</dt><dd>' + MM.treffer + ' <small>(' + pz(MM.treffer, MM.tipps) + ')</small></dd></div>' +
          (isNum(MM.quote) ? '<div><dt>Ø-Quote</dt><dd>' + de(MM.quote, 2) + '</dd></div>' : '') +
          (isNum(MM.verlustserie) ? '<div><dt>Längste Verlustserie</dt><dd>' + MM.verlustserie + '</dd></div>' : '') + '</dl>');
      } else if (key >= "2026-11") {
        hero += teil("Money Race", '<p class="trk-foot">Die Auswertung von Money Race für diesen Monat folgt.</p>');
      }
    } else {
      var J = jahre.length ? jahrWahl(jahre) : null;
      if (!J) {
        hero = "";
        star = data.some(function (x) { return x.rueckrechnung; });
        fnSeries = [];
      } else {
        var series = tage.filter(function (t) { return t.d.slice(0, 4) === String(J.jahr); });
        star = !!J.rueckrechnung && !J.teile;
        fnSeries = series;
        var ab = J.ab.slice(5) === "01-01" ? "" : " · ab " + dm(J.ab);
        var freigabe = series.length > 1;
        var be = isNum(J.quote) && J.quote > 0 ? Math.round(1000 / (Math.round(J.quote * 100) / 100)) / 10 : null; /* wie Bot: 1 ÷ Ø-Quote, 1 Nachkommastelle */
        hero = '<section class="trk-hero"><div class="trk-hero-head"><span class="trk-hero-title">Jahr ' + J.jahr + ab + ' · Stand ' + dmy(J.stand) +
          (star ? '<sup class="trk-star">*</sup>' : '') + '</span>' +
          (freigabe ? '<span class="trk-hero-sub">Trefferquote kumuliert' + (be ? ' · Break-even ' + de(be, 1) + ' % bei Ø-Quote ' + de(J.quote, 2) : '') + '</span>' : '') + '</div>' +
          (freigabe ? chart(series, "Kumulierte Trefferquote je Tag im Jahr " + J.jahr + ", Stand " + de(series[series.length - 1].q, 1) + " Prozent", W, be, J.wetten, J.treffer) : '') +
          nums({ wetten: J.wetten, treffer: J.treffer, quote: J.quote }) + teileBlock(J.teile) +
          (freigabe ? '' : '<p class="trk-foot">Die Jahreskurve folgt, sobald das Jahr 100 Live-Wetten hat.</p>') + '</section>';
        notes = series;
      }
    }
    if (liste) {
      /* Archiv: nur die Monatstabelle (mit längster Verlustserie), ohne Jahreskurve */
      hero = ""; star = data.some(function (x) { return x.rueckrechnung && (modus !== "live" || !x.teile); }); fnSeries = tage;
    }
    body.innerHTML =
      (liste ? modusSchalter(false, false) : modusSchalter(!!fixed, liste) + tabs(!!fixed, modus === "mr" ? mrJahre : modus === "einzel" ? einzJahre : jahre)) + hero +
      (liste ? (modus === "mr" ? tableMR() : modus === "einzel" ? tableEinzel() : table(null, true)) : fixed ? table(key) : '<p class="trk-more"><a class="tr-alle" href="monatsberichte.html' + (modus === "mr" ? "#money-race" : modus === "einzel" ? "#einzelspiele" : "") + '">Alle Monatsberichte ansehen →</a></p>') +
      (!fixed && !liste ? (star ? '<p class="trk-foot trk-foot--start">' + fussnote(fnSeries || []) + '</p>' : '') :
        '<p class="trk-foot trk-foot--kompakt">' + (liste && modus === "mr" ? "" :
          liste && modus === "einzel" ? (star ? fussnote(fnSeries || []) + ' ' : '') + EINZEL_HINWEIS + ' ' :
          (star ? fussnote(fnSeries || []) + ' ' : '') + QUOTE_DEF + ' ' + BREAKEVEN + ' ' + HINWEIS + ' ' + PFLICHT + ' ') + '18+ · Keine Gewinngarantie</p>');
    if (notes && notes.length > 1) bindCursor(notes, (modus === "live" && J && isNum(J.quote) && J.quote > 0) ? 100 / J.quote : null);
    Array.prototype.forEach.call(body.querySelectorAll("[data-modus]"), function (b) {
      b.addEventListener("click", function () { modus = b.getAttribute("data-modus"); active = null; render(); });
    });
    Array.prototype.forEach.call(body.querySelectorAll(".trk-tab[data-k]"), function (b) {
      b.addEventListener("click", function () { active = b.getAttribute("data-k") || null; render(); });
    });
  }
  render();
  var rt, lastW = body.clientWidth;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () { if (Math.abs(body.clientWidth - lastW) > 20) { lastW = body.clientWidth; render(); } }, 150);
  });
})();
