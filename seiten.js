/* Kopfbild der Unterseiten (14.12.2026): echtes Foto hinter der Überschrift, rein dekorativ */
(function () {
  "use strict";
  var head = document.querySelector(".legal-header");
  if (!head || head.querySelector(".kopf-foto")) return;
  var p = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
  if (/^(agb|impressum|datenschutz|widerrufen|kuendigen)$/.test(p)) return;
  var bild;
  if (/^monatsbericht/.test(p)) bild = "mast";
  else if (/^(risikohinweis|verlustserien|warnsignale-spielsucht|budget-sportwetten-festlegen)$/.test(p)) bild = "nebel";
  else if (p === "sportwetten-telegram") bild = "handy";
  else if (p === "live-wetten-analyse") bild = "mast";
  else if ({"ueber-1-5-tore":1,"live-wetten-ueber-unter":1,"tore-zweite-halbzeit":1}[p]) bild = {"ueber-1-5-tore":"ball","live-wetten-ueber-unter":"tor","tore-zweite-halbzeit":"platz"}[p];
  else if ({"wissen":1,"rendite-erklaert":1,"erwartungswert-sportwetten":1,"quote-1-70-bedeutung":1,"lohnen-sich-live-wetten":1,"einzelwette-oder-kombiwette":1,"seriose-tippgeber-erkennen":1}[p]) bild = {"wissen":"tribuene","rendite-erklaert":"netz","erwartungswert-sportwetten":"flutlicht","quote-1-70-bedeutung":"regen","lohnen-sich-live-wetten":"rasen","einzelwette-oder-kombiwette":"eckfahne","seriose-tippgeber-erkennen":"sitze"}[p];
  else {
    var reihe = ["netz", "rasen", "tribuene", "eckfahne", "flutlicht", "platz", "regen", "tor"], h = 0;
    for (var i = 0; i < p.length; i++) h = (h * 31 + p.charCodeAt(i)) >>> 0;
    bild = reihe[h % reihe.length];
  }
  var mobil = matchMedia("(max-width:760px)").matches;
  var img = document.createElement("img");
  img.className = "kopf-foto"; img.alt = ""; img.decoding = "async";
  img.src = "assets/fotos/" + bild + (mobil ? "-hoch" : "-quer") + ".webp";
  var schleier = document.createElement("span"); schleier.className = "kopf-schleier";
  head.insertBefore(schleier, head.firstChild); head.insertBefore(img, schleier);
})();

/* Sportwetten Radar · Unterseiten: Inhaltsverzeichnis, Lesefortschritt, Link-Listen (Stand 06.12.2026).
   Ohne JavaScript bleibt jede Seite vollständig lesbar. */
(function () {
  "use strict";
  var art = document.querySelector("article.legal-doc");
  if (!art) return;

  // Link-Listen (jeder Eintrag beginnt mit einem Link) als Karten darstellen
  Array.prototype.forEach.call(art.querySelectorAll("ul"), function (ul) {
    var li = ul.children;
    if (!li.length) return;
    for (var i = 0; i < li.length; i++) { var f = li[i].firstElementChild; if (!f || f.tagName !== "A" || li[i].firstChild !== f && li[i].firstChild.nodeType === 3 && li[i].firstChild.nodeValue.trim()) return; }
    ul.classList.add("link-list");
  });

  // Lesefortschritt in der oberen Leiste
  var nav = document.querySelector(".nav");
  if (nav) {
    var bar = document.createElement("span"); bar.className = "read-prog"; nav.appendChild(bar);
    var upd = function () {
      var r = art.getBoundingClientRect(), total = art.offsetHeight - innerHeight * .6;
      bar.style.width = (Math.min(1, Math.max(0, -r.top / Math.max(1, total))) * 100).toFixed(1) + "%";
    };
    addEventListener("scroll", upd, { passive: true }); upd();
  }

  // Inhaltsverzeichnis ab 3 Abschnitten
  var hs = Array.prototype.slice.call(art.querySelectorAll(":scope > h2"));
  if (hs.length < 3) return;
  var slug = function (t) { return t.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48); };
  var items = hs.map(function (h, i) {
    var num = h.querySelector(".num"), n = num ? num.textContent.trim() : String(i + 1).padStart(2, "0");
    var t = h.textContent.replace(num ? num.textContent : "", "").trim();
    if (!h.id) h.id = slug(t) || "abschnitt-" + (i + 1);
    return { h: h, n: n, t: t };
  });
  var link = function (it) { return '<a href="#' + it.h.id + '"><span>' + it.n + "</span>" + it.t.replace(/</g, "&lt;") + "</a>"; };
  var aside = document.createElement("aside");
  aside.className = "doc-toc";
  aside.setAttribute("aria-label", "Inhalt");
  var wissen = art.classList.contains("wissen");
  aside.innerHTML = '<div class="k">Inhalt</div>' + items.map(link).join("") +
    (wissen ? '<div class="help"><b>Hilfe, kostenlos und anonym</b><a href="tel:08001372700">0800 1 37 27 00</a><br><a href="https://www.check-dein-spiel.de" target="_blank" rel="noopener">check-dein-spiel.de</a></div>' : "") +
    '<details><summary><span data-cur>' + items[0].t.replace(/</g, "&lt;") + "</span><em>Inhalt ▾</em></summary><nav>" + items.map(link).join("") + "</nav></details>";
  var wrap = document.createElement("div");
  wrap.className = "doc-layout";
  art.parentNode.insertBefore(wrap, art);
  wrap.appendChild(aside); wrap.appendChild(art);
  var det = aside.querySelector("details"), cur = aside.querySelector("[data-cur]");
  aside.addEventListener("click", function (e) { if (e.target.closest("a") && det) det.open = false; });
  var links = aside.querySelectorAll(":scope > a, details nav a");
  var setOn = function (id) {
    Array.prototype.forEach.call(links, function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + id); });
    items.forEach(function (it) { if (it.h.id === id && cur) cur.textContent = it.t; });
  };
  setOn(items[0].h.id);
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) setOn(e.target.id); }); }, { rootMargin: "-20% 0px -70% 0px" });
    items.forEach(function (it) { io.observe(it.h); });
  }
})();
