/* =====================================================================
   TRACKRECORD-DATEN  —  wird von tools/auto_ergebnisse.py aus daten/ergebnisse.json
   (und daten/signale.json für die Ø-Quote) geschrieben. Nicht von Hand ändern.

   Anzeige-Regeln (Daniel, 06.11.2026):
   - Tage, Wochen, Monate: Wetten, Treffer (mit Prozent) und Ø-Quote. KEINE Einsätze, KEINE Rendite.
   - Einsätze und Rendite stehen NICHT auf der Homepage (nur im Mitgliederkanal).
   - Jahreskurve: kumulierte Trefferquote je Tag, erst ab 100 Live-Wetten im Jahr, Beginn ab 20 Wetten (Entscheidung 09.11.2026).
   - Ø-Quote = Durchschnitt der Quoten aller gesetzten Live-Wetten des Zeitraums.
   - Einzelspiele (Daniel, 14.11.2026): eigene Kurve der kumulierten Trefferquote (ohne Quote), gleiche Schwellen (Beginn ab 20, Veröffentlichung ab 100 Tipps im Jahr).
   ===================================================================== */

window.TRACKRECORD = [

  {
    monat: "2026-10",
    rueckrechnung: true,
    live: {
      wetten: 247,
      treffer: 154,
      verlustserie: 5,
      quote: 1.57
    },
    einzelspiele: {
      tipps: 141,
      treffer: 111
    }
  },

  {
    monat: "2026-09",
    rueckrechnung: true,
    live: {
      wetten: 104,
      treffer: 73,
      verlustserie: 3,
      quote: 1.6
    },
    einzelspiele: {
      tipps: 49,
      treffer: 39
    }
  }

];

/* Wochen (Mo–So). Der Monat ist der Mehrheitsmonat der Woche. */
window.TRACKRECORD_WOCHEN = [
  {
    monat: "2026-09",
    von: "2026-08-31",
    bis: "2026-09-06",
    rueckrechnung: true,
    live: {
      wetten: 23,
      treffer: 15,
      verlustserie: 2,
      quote: 1.6
    },
    einzelspiele: {
      tipps: 0,
      treffer: 0
    }
  },
  {
    monat: "2026-09",
    von: "2026-09-07",
    bis: "2026-09-13",
    rueckrechnung: true,
    live: {
      wetten: 41,
      treffer: 29,
      verlustserie: 3,
      quote: 1.6
    },
    einzelspiele: {
      tipps: 0,
      treffer: 0
    }
  },
  {
    monat: "2026-09",
    von: "2026-09-14",
    bis: "2026-09-20",
    rueckrechnung: true,
    live: {
      wetten: 38,
      treffer: 27,
      verlustserie: 2,
      quote: 1.59
    },
    einzelspiele: {
      tipps: 29,
      treffer: 21
    }
  },
  {
    monat: "2026-09",
    von: "2026-09-21",
    bis: "2026-09-27",
    rueckrechnung: true,
    live: {
      wetten: 2,
      treffer: 2,
      verlustserie: 0,
      quote: 1.64
    },
    einzelspiele: {
      tipps: 15,
      treffer: 14
    }
  },
  {
    monat: "2026-10",
    von: "2026-09-28",
    bis: "2026-10-04",
    rueckrechnung: true,
    live: {
      wetten: 2,
      treffer: 2,
      verlustserie: 0,
      quote: 1.58
    },
    einzelspiele: {
      tipps: 21,
      treffer: 17
    }
  },
  {
    monat: "2026-10",
    von: "2026-10-05",
    bis: "2026-10-11",
    rueckrechnung: true,
    live: {
      wetten: 42,
      treffer: 29,
      verlustserie: 3,
      quote: 1.57
    },
    einzelspiele: {
      tipps: 27,
      treffer: 22
    }
  },
  {
    monat: "2026-10",
    von: "2026-10-12",
    bis: "2026-10-18",
    live: {
      wetten: 75,
      treffer: 42,
      verlustserie: 5,
      quote: 1.58
    },
    einzelspiele: {
      tipps: 34,
      treffer: 27
    }
  },
  {
    monat: "2026-10",
    von: "2026-10-19",
    bis: "2026-10-25",
    live: {
      wetten: 71,
      treffer: 47,
      verlustserie: 4,
      quote: 1.57
    },
    einzelspiele: {
      tipps: 34,
      treffer: 27
    }
  },
  {
    monat: "2026-10",
    von: "2026-10-26",
    bis: "2026-11-01",
    live: {
      wetten: 67,
      treffer: 39,
      verlustserie: 5,
      quote: 1.57
    },
    einzelspiele: {
      tipps: 35,
      treffer: 26
    }
  },
  {
    monat: "2026-11",
    von: "2026-11-02",
    bis: "2026-11-08",
    live: {
      wetten: 58,
      treffer: 37,
      quote: 1.46,
      verlustserie: 2
    },
    einzelspiele: {
      tipps: 35,
      treffer: 26
    }
  },
  {
    monat: "2026-11",
    von: "2026-11-09",
    bis: "2026-11-15",
    live: {
      wetten: 17,
      treffer: 11,
      quote: 1.48,
      verlustserie: 2
    },
    einzelspiele: {
      tipps: 12,
      treffer: 9
    }
  },
  {
    monat: "2026-11",
    von: "2026-11-16",
    bis: "2026-11-22",
    live: {
      wetten: 47,
      treffer: 33,
      quote: 1.44,
      verlustserie: 2
    },
    einzelspiele: {
      tipps: 20,
      treffer: 13
    },
    moneyrace: {
      basis: "betriebstag",
      tipps: 65,
      treffer: 51,
      quote: 1.3,
      verlustserie: 3,
      abgebrochen: 0,
      serien: {
        gestartet: 15,
        "beendet_step1": 4,
        "beendet_step2": 1,
        "beendet_step3_4": 4,
        "beendet_ab5": 5,
        "erreicht5": 4,
        "erreicht10": 2,
        "erreicht15": 0,
        "erreicht20": 0
      },
      ab: "2026-11-20"
    }
  },
  {
    monat: "2026-11",
    von: "2026-11-23",
    bis: "2026-11-29",
    live: {
      wetten: 60,
      treffer: 37,
      quote: 1.44,
      verlustserie: 6
    },
    einzelspiele: {
      tipps: 35,
      treffer: 23
    },
    moneyrace: {
      basis: "betriebstag",
      tipps: 132,
      treffer: 99,
      quote: 1.29,
      verlustserie: 3,
      abgebrochen: 0,
      serien: {
        gestartet: 32,
        "beendet_step1": 7,
        "beendet_step2": 7,
        "beendet_step3_4": 7,
        "beendet_ab5": 12,
        "erreicht5": 8,
        "erreicht10": 1,
        "erreicht15": 1,
        "erreicht20": 0
      }
    }
  }
];

/* Hinweis, wenn für einen Monat keine Wochenwerte angezeigt werden können. */
window.TRACKRECORD_WOCHEN_HINWEIS = "Wochenwerte veröffentlichen wir ab dem 5. Oktober 2026. Frühere Werte stammen aus anderen Bot-Einstellungen und sind nicht vergleichbar. Für frühere Monate zeigen wir den Monatsbericht.";

/* Kurve: kumulierte Trefferquote in % je Tag, je Kalenderjahr neu beginnend (d = Datum, q = Stand am Tagesende, rr = nur Logik für Fußnote/Hinterlegung).
   Ein Jahr erscheint erst ab 100 Live-Wetten. */
window.TRACKRECORD_TAGE = [
  {"d": "2026-09-06", "q": 65.2, "rr": true},
  {"d": "2026-09-07", "q": 73.3, "rr": true},
  {"d": "2026-09-08", "q": 73.3, "rr": true},
  {"d": "2026-09-09", "q": 70.6, "rr": true},
  {"d": "2026-09-10", "q": 70.6, "rr": true},
  {"d": "2026-09-11", "q": 73.2, "rr": true},
  {"d": "2026-09-12", "q": 73.1, "rr": true},
  {"d": "2026-09-13", "q": 68.8, "rr": true},
  {"d": "2026-09-14", "q": 68.8, "rr": true},
  {"d": "2026-09-15", "q": 67.7, "rr": true},
  {"d": "2026-09-16", "q": 68.2, "rr": true},
  {"d": "2026-09-17", "q": 68.2, "rr": true},
  {"d": "2026-09-18", "q": 68.1, "rr": true},
  {"d": "2026-09-19", "q": 68.9, "rr": true},
  {"d": "2026-09-20", "q": 69.6, "rr": true},
  {"d": "2026-09-21", "q": 69.6, "rr": true},
  {"d": "2026-09-22", "q": 69.6, "rr": true},
  {"d": "2026-09-23", "q": 69.6, "rr": true},
  {"d": "2026-09-24", "q": 69.6, "rr": true},
  {"d": "2026-09-25", "q": 69.9, "rr": true},
  {"d": "2026-09-26", "q": 70.2, "rr": true},
  {"d": "2026-09-27", "q": 70.2, "rr": true},
  {"d": "2026-09-28", "q": 70.2, "rr": true},
  {"d": "2026-09-29", "q": 70.2, "rr": true},
  {"d": "2026-09-30", "q": 70.2, "rr": true},
  {"d": "2026-10-01", "q": 70.2, "rr": true},
  {"d": "2026-10-02", "q": 70.2, "rr": true},
  {"d": "2026-10-03", "q": 70.8, "rr": true},
  {"d": "2026-10-04", "q": 70.8, "rr": true},
  {"d": "2026-10-05", "q": 70.8, "rr": true},
  {"d": "2026-10-06", "q": 70.8, "rr": true},
  {"d": "2026-10-07", "q": 70.8, "rr": true},
  {"d": "2026-10-08", "q": 70.8, "rr": true},
  {"d": "2026-10-09", "q": 69.3, "rr": true},
  {"d": "2026-10-10", "q": 69.7, "rr": true},
  {"d": "2026-10-11", "q": 70.3, "rr": false},
  {"d": "2026-10-12", "q": 69.8, "rr": false},
  {"d": "2026-10-13", "q": 70.7, "rr": false},
  {"d": "2026-10-14", "q": 69.8, "rr": false},
  {"d": "2026-10-15", "q": 69.2, "rr": false},
  {"d": "2026-10-16", "q": 69.2, "rr": false},
  {"d": "2026-10-17", "q": 67.3, "rr": false},
  {"d": "2026-10-18", "q": 65.5, "rr": false},
  {"d": "2026-10-19", "q": 65.4, "rr": false},
  {"d": "2026-10-20", "q": 65.5, "rr": false},
  {"d": "2026-10-21", "q": 65.7, "rr": false},
  {"d": "2026-10-22", "q": 66.0, "rr": false},
  {"d": "2026-10-23", "q": 65.7, "rr": false},
  {"d": "2026-10-24", "q": 65.1, "rr": false},
  {"d": "2026-10-25", "q": 65.6, "rr": false},
  {"d": "2026-10-26", "q": 65.8, "rr": false},
  {"d": "2026-10-27", "q": 66.2, "rr": false},
  {"d": "2026-10-28", "q": 66.1, "rr": false},
  {"d": "2026-10-29", "q": 66.3, "rr": false},
  {"d": "2026-10-30", "q": 66.1, "rr": false},
  {"d": "2026-10-31", "q": 64.7, "rr": false},
  {"d": "2026-11-01", "q": 64.3, "rr": false},
  {"d": "2026-11-02", "q": 64.1, "rr": false},
  {"d": "2026-11-03", "q": 64.0, "rr": false},
  {"d": "2026-11-04", "q": 64.1, "rr": false},
  {"d": "2026-11-05", "q": 63.9, "rr": false},
  {"d": "2026-11-06", "q": 63.7, "rr": false},
  {"d": "2026-11-07", "q": 63.4, "rr": false},
  {"d": "2026-11-08", "q": 64.2, "rr": false},
  {"d": "2026-11-09", "q": 64.1, "rr": false},
  {"d": "2026-11-10", "q": 64.2, "rr": false},
  {"d": "2026-11-11", "q": 64.2, "rr": false},
  {"d": "2026-11-12", "q": 64.3, "rr": false},
  {"d": "2026-11-13", "q": 64.2, "rr": false},
  {"d": "2026-11-14", "q": 64.4, "rr": false},
  {"d": "2026-11-15", "q": 64.2, "rr": false},
  {"d": "2026-11-16", "q": 64.4, "rr": false},
  {"d": "2026-11-17", "q": 64.4, "rr": false},
  {"d": "2026-11-18", "q": 64.4, "rr": false},
  {"d": "2026-11-19", "q": 64.4, "rr": false},
  {"d": "2026-11-20", "q": 64.8, "rr": false},
  {"d": "2026-11-21", "q": 64.7, "rr": false},
  {"d": "2026-11-22", "q": 64.8, "rr": false},
  {"d": "2026-11-23", "q": 64.6, "rr": false},
  {"d": "2026-11-24", "q": 64.8, "rr": false},
  {"d": "2026-11-25", "q": 65.0, "rr": false},
  {"d": "2026-11-26", "q": 65.0, "rr": false},
  {"d": "2026-11-27", "q": 65.1, "rr": false},
  {"d": "2026-11-28", "q": 65.1, "rr": false},
  {"d": "2026-11-29", "q": 64.5, "rr": false}
];

/* Kalenderjahre: Wetten, Treffer, Ø-Quote; keine Einsätze/Rendite. */
window.TRACKRECORD_JAHRE = [
  {"jahr": 2026, "ab": "2026-09-01", "stand": "2026-11-29", "wetten": 543, "treffer": 350, "quote": 1.54, "rueckrechnung": true}
];

/* Einzelspiele zum Kombinieren: kumulierte Trefferquote je Tag (ohne Quote) und Kalenderjahre (Tipps, Treffer). Ein Jahr erscheint erst ab 100 Tipps. */
window.TRACKRECORD_EINZEL_TAGE = [
  {"d": "2026-09-19", "q": 79.2, "rr": true},
  {"d": "2026-09-20", "q": 72.4, "rr": true},
  {"d": "2026-09-21", "q": 75.0, "rr": true},
  {"d": "2026-09-22", "q": 75.0, "rr": true},
  {"d": "2026-09-23", "q": 75.0, "rr": true},
  {"d": "2026-09-24", "q": 75.0, "rr": true},
  {"d": "2026-09-25", "q": 76.5, "rr": true},
  {"d": "2026-09-26", "q": 76.9, "rr": true},
  {"d": "2026-09-27", "q": 79.5, "rr": true},
  {"d": "2026-09-28", "q": 80.9, "rr": true},
  {"d": "2026-09-29", "q": 80.9, "rr": true},
  {"d": "2026-09-30", "q": 79.6, "rr": true},
  {"d": "2026-10-01", "q": 80.4, "rr": true},
  {"d": "2026-10-02", "q": 78.2, "rr": true},
  {"d": "2026-10-03", "q": 78.3, "rr": true},
  {"d": "2026-10-04", "q": 80.0, "rr": true},
  {"d": "2026-10-05", "q": 80.0, "rr": true},
  {"d": "2026-10-06", "q": 79.1, "rr": true},
  {"d": "2026-10-07", "q": 80.6, "rr": true},
  {"d": "2026-10-08", "q": 80.5, "rr": true},
  {"d": "2026-10-09", "q": 80.5, "rr": true},
  {"d": "2026-10-10", "q": 80.5, "rr": true},
  {"d": "2026-10-11", "q": 80.4, "rr": false},
  {"d": "2026-10-12", "q": 81.4, "rr": false},
  {"d": "2026-10-13", "q": 78.4, "rr": false},
  {"d": "2026-10-14", "q": 78.5, "rr": false},
  {"d": "2026-10-15", "q": 79.5, "rr": false},
  {"d": "2026-10-16", "q": 79.3, "rr": false},
  {"d": "2026-10-17", "q": 80.2, "rr": false},
  {"d": "2026-10-18", "q": 80.2, "rr": false},
  {"d": "2026-10-19", "q": 80.8, "rr": false},
  {"d": "2026-10-20", "q": 81.5, "rr": false},
  {"d": "2026-10-21", "q": 81.4, "rr": false},
  {"d": "2026-10-22", "q": 82.1, "rr": false},
  {"d": "2026-10-23", "q": 81.3, "rr": false},
  {"d": "2026-10-24", "q": 80.0, "rr": false},
  {"d": "2026-10-25", "q": 80.0, "rr": false},
  {"d": "2026-10-26", "q": 80.0, "rr": false},
  {"d": "2026-10-27", "q": 79.4, "rr": false},
  {"d": "2026-10-28", "q": 79.4, "rr": false},
  {"d": "2026-10-29", "q": 80.0, "rr": false},
  {"d": "2026-10-30", "q": 79.5, "rr": false},
  {"d": "2026-10-31", "q": 78.9, "rr": false},
  {"d": "2026-11-01", "q": 79.0, "rr": false},
  {"d": "2026-11-02", "q": 79.0, "rr": false},
  {"d": "2026-11-03", "q": 78.5, "rr": false},
  {"d": "2026-11-04", "q": 78.6, "rr": false},
  {"d": "2026-11-05", "q": 78.6, "rr": false},
  {"d": "2026-11-06", "q": 79.1, "rr": false},
  {"d": "2026-11-07", "q": 78.7, "rr": false},
  {"d": "2026-11-08", "q": 78.3, "rr": false},
  {"d": "2026-11-09", "q": 78.0, "rr": false},
  {"d": "2026-11-10", "q": 78.0, "rr": false},
  {"d": "2026-11-11", "q": 78.0, "rr": false},
  {"d": "2026-11-12", "q": 78.0, "rr": false},
  {"d": "2026-11-13", "q": 78.0, "rr": false},
  {"d": "2026-11-14", "q": 78.1, "rr": false},
  {"d": "2026-11-15", "q": 78.1, "rr": false},
  {"d": "2026-11-16", "q": 77.9, "rr": false},
  {"d": "2026-11-17", "q": 77.9, "rr": false},
  {"d": "2026-11-18", "q": 78.0, "rr": false},
  {"d": "2026-11-19", "q": 77.7, "rr": false},
  {"d": "2026-11-20", "q": 78.2, "rr": false},
  {"d": "2026-11-21", "q": 77.4, "rr": false},
  {"d": "2026-11-22", "q": 77.1, "rr": false},
  {"d": "2026-11-23", "q": 76.4, "rr": false},
  {"d": "2026-11-24", "q": 75.7, "rr": false},
  {"d": "2026-11-25", "q": 75.8, "rr": false},
  {"d": "2026-11-26", "q": 75.9, "rr": false},
  {"d": "2026-11-27", "q": 76.3, "rr": false},
  {"d": "2026-11-28", "q": 75.7, "rr": false},
  {"d": "2026-11-29", "q": 75.8, "rr": false}
];
window.TRACKRECORD_EINZEL_JAHRE = [
  {"jahr": 2026, "ab": "2026-09-15", "stand": "2026-11-29", "tipps": 297, "treffer": 225, "rueckrechnung": true}
];

/* Money Race (Kalendertag): kumulierte Trefferquote je Tag und Kalenderjahre (Tipps, Treffer, Ø-Quote). Ein Jahr erscheint erst ab 100 Tipps. Keine Euro, keine Rendite. */
window.TRACKRECORD_MR_TAGE = [
  {"d": "2026-11-21", "q": 79.1},
  {"d": "2026-11-22", "q": 78.5},
  {"d": "2026-11-23", "q": 79.3},
  {"d": "2026-11-24", "q": 80.0},
  {"d": "2026-11-25", "q": 79.1},
  {"d": "2026-11-26", "q": 79.8},
  {"d": "2026-11-27", "q": 78.8},
  {"d": "2026-11-28", "q": 77.5},
  {"d": "2026-11-29", "q": 76.1}
];
window.TRACKRECORD_MR_JAHRE = [
  {"jahr": 2026, "ab": "2026-11-20", "stand": "2026-11-29", "tipps": 197, "treffer": 150, "quote": 1.29, "verlustserie": 3}
];
