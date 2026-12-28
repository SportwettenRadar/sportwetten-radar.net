/* Umschaltung zum Verkaufsstart: ab 08.01.2027, 0:00 Uhr (Berlin) werden die
   Warteliste-Knöpfe zu „Jetzt Mitglied werden“ (Bot-Link, Buchung per /abo).
   Am 08.01.2027 fest in den HTML-Code übernehmen und diese Datei entfernen. */
(function () {
  /* Startangebot: sichtbar 08.01.2027 0:00 bis einschließlich 31.01.2027 (Berlin). Muss beim Festschreiben der Umschaltung erhalten bleiben. */
  var box = document.querySelector("[data-startangebot]");
  if (box) box.hidden = !(Date.now() >= Date.UTC(2027, 0, 7, 23) && Date.now() < Date.UTC(2027, 0, 31, 23));
})();
(function () {
  if (Date.now() < Date.UTC(2027, 0, 7, 23, 0, 0)) return;
  document.documentElement.classList.add("after-start");
  document.querySelectorAll(".cta-start").forEach(function (a) {
    a.href = a.getAttribute("data-after-href");
    a.textContent = a.getAttribute("data-after-text");
  });
  document.querySelectorAll(".cta-hint, .promo-howto").forEach(function (e) {
    e.textContent = e.getAttribute("data-after");
  });
  document.querySelectorAll(".pre-start").forEach(function (e) { e.hidden = true; });
})();
