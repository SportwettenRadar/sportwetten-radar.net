/* =====================================================================
   TRACKRECORD-DATEN  —  wird von tools/auto_ergebnisse.py aus daten/ergebnisse.json
   (und daten/signale.json für die Ø-Quote) geschrieben. Nicht von Hand ändern.

   Anzeige-Regeln (Daniel, 06.11.2026):
   - Tage, Wochen, Monate: Wetten, Treffer (mit Prozent) und Ø-Quote. KEINE Einsätze, KEINE Rendite.
   - Einsätze und Rendite stehen nirgends (seit 14.12.2026 auch nicht im Mitgliederkanal); Jahr zusätzlich mit Break-even = 1 ÷ Ø-Quote.
   - Jahreskurve: kumulierte Trefferquote je Tag, erst ab 100 Live-Wetten im Jahr, Beginn ab 20 Wetten (Entscheidung 09.11.2026).
   - Ø-Quote = Durchschnitt der Quoten aller gesetzten Live-Wetten des Zeitraums.
   - Einzelspiele (Daniel, 14.11.2026): eigene Kurve der kumulierten Trefferquote (ohne Quote), gleiche Schwellen (Beginn ab 20, Veröffentlichung ab 100 Tipps im Jahr).
   ===================================================================== */

window.TRACKRECORD = [

  {
    monat: "2026-12",
    live: {
      wetten: 181,
      treffer: 118,
      quote: 1.45,
      verlustserie: 4
    },
    teile: [
      {
        q: "mitschrift",
        von: "2026-12-01",
        bis: "2026-12-27",
        wetten: 170,
        treffer: 111,
        quote: 1.44
      },
      {
        q: "live",
        von: "2026-12-28",
        bis: "2026-12-30",
        wetten: 11,
        treffer: 7,
        quote: 1.48
      }
    ],
    einzelspiele: {
      tipps: 133,
      treffer: 104
    },
    moneyrace: {
      basis: "betriebstag",
      tipps: 351,
      treffer: 261,
      quote: 1.28,
      verlustserie: 3,
      abgebrochen: 1,
      serien: {
        gestartet: 91,
        "beendet_step1": 24,
        "beendet_step2": 22,
        "beendet_step3_4": 19,
        "beendet_ab5": 25,
        "erreicht5": 21,
        "erreicht10": 4,
        "erreicht15": 1,
        "erreicht20": 1
      }
    }
  },

  {
    monat: "2026-11",
    rueckrechnung: true,
    live: {
      wetten: 206,
      treffer: 135,
      quote: 1.45,
      verlustserie: 5
    },
    teile: [
      {
        q: "nachtraeglich",
        von: "2026-11-01",
        bis: "2026-11-10",
        wetten: 64,
        treffer: 42,
        quote: 1.45
      },
      {
        q: "mitschrift",
        von: "2026-11-12",
        bis: "2026-11-30",
        wetten: 142,
        treffer: 93,
        quote: 1.45
      }
    ],
    einzelspiele: {
      tipps: 112,
      treffer: 78
    },
    moneyrace: {
      basis: "betriebstag",
      tipps: 203,
      treffer: 153,
      quote: 1.29,
      verlustserie: 3,
      abgebrochen: 0,
      serien: {
        gestartet: 50,
        "beendet_step1": 12,
        "beendet_step2": 9,
        "beendet_step3_4": 12,
        "beendet_ab5": 17,
        "erreicht5": 12,
        "erreicht10": 3,
        "erreicht15": 1,
        "erreicht20": 0
      },
      ab: "2026-11-20"
    }
  },

  {
    monat: "2026-10",
    rueckrechnung: true,
    live: {
      wetten: 169,
      treffer: 126,
      quote: 1.47,
      verlustserie: 3
    },
    teile: [
      {
        q: "nachtraeglich",
        von: "2026-10-01",
        bis: "2026-10-31",
        wetten: 169,
        treffer: 126,
        quote: 1.47
      }
    ],
    einzelspiele: {
      tipps: 141,
      treffer: 111
    }
  },

  {
    monat: "2026-09",
    rueckrechnung: true,
    live: {
      wetten: 29,
      treffer: 22,
      quote: 1.49,
      verlustserie: 2
    },
    teile: [
      {
        q: "nachtraeglich",
        von: "2026-09-18",
        bis: "2026-09-29",
        wetten: 29,
        treffer: 22,
        quote: 1.49
      }
    ],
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
      wetten: 0,
      treffer: 0
    },
    teile: [],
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
      wetten: 0,
      treffer: 0
    },
    teile: [],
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
      wetten: 16,
      treffer: 13,
      quote: 1.47,
      verlustserie: 1
    },
    teile: [
      {
        q: "nachtraeglich",
        von: "2026-09-18",
        bis: "2026-09-20",
        wetten: 16,
        treffer: 13,
        quote: 1.47
      }
    ],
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
      wetten: 7,
      treffer: 4,
      quote: 1.51,
      verlustserie: 2
    },
    teile: [
      {
        q: "nachtraeglich",
        von: "2026-09-23",
        bis: "2026-09-26",
        wetten: 7,
        treffer: 4,
        quote: 1.51
      }
    ],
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
      wetten: 14,
      treffer: 11,
      quote: 1.5,
      verlustserie: 1
    },
    teile: [
      {
        q: "nachtraeglich",
        von: "2026-09-28",
        bis: "2026-10-04",
        wetten: 14,
        treffer: 11,
        quote: 1.5
      }
    ],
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
      wetten: 31,
      treffer: 19,
      quote: 1.5,
      verlustserie: 3
    },
    teile: [
      {
        q: "nachtraeglich",
        von: "2026-10-05",
        bis: "2026-10-11",
        wetten: 31,
        treffer: 19,
        quote: 1.5
      }
    ],
    einzelspiele: {
      tipps: 27,
      treffer: 22
    }
  },
  {
    monat: "2026-10",
    von: "2026-10-12",
    bis: "2026-10-18",
    rueckrechnung: true,
    live: {
      wetten: 47,
      treffer: 38,
      quote: 1.47,
      verlustserie: 3
    },
    teile: [
      {
        q: "nachtraeglich",
        von: "2026-10-12",
        bis: "2026-10-18",
        wetten: 47,
        treffer: 38,
        quote: 1.47
      }
    ],
    einzelspiele: {
      tipps: 34,
      treffer: 27
    }
  },
  {
    monat: "2026-10",
    von: "2026-10-19",
    bis: "2026-10-25",
    rueckrechnung: true,
    live: {
      wetten: 46,
      treffer: 34,
      quote: 1.45,
      verlustserie: 3
    },
    teile: [
      {
        q: "nachtraeglich",
        von: "2026-10-19",
        bis: "2026-10-25",
        wetten: 46,
        treffer: 34,
        quote: 1.45
      }
    ],
    einzelspiele: {
      tipps: 34,
      treffer: 27
    }
  },
  {
    monat: "2026-10",
    von: "2026-10-26",
    bis: "2026-11-01",
    rueckrechnung: true,
    live: {
      wetten: 50,
      treffer: 37,
      quote: 1.48,
      verlustserie: 3
    },
    teile: [
      {
        q: "nachtraeglich",
        von: "2026-10-26",
        bis: "2026-11-01",
        wetten: 50,
        treffer: 37,
        quote: 1.48
      }
    ],
    einzelspiele: {
      tipps: 35,
      treffer: 26
    }
  },
  {
    monat: "2026-11",
    von: "2026-11-02",
    bis: "2026-11-08",
    rueckrechnung: true,
    live: {
      wetten: 49,
      treffer: 33,
      quote: 1.44,
      verlustserie: 4
    },
    teile: [
      {
        q: "nachtraeglich",
        von: "2026-11-02",
        bis: "2026-11-08",
        wetten: 49,
        treffer: 33,
        quote: 1.44
      }
    ],
    einzelspiele: {
      tipps: 35,
      treffer: 26
    }
  },
  {
    monat: "2026-11",
    von: "2026-11-09",
    bis: "2026-11-15",
    rueckrechnung: true,
    live: {
      wetten: 16,
      treffer: 10,
      quote: 1.48,
      verlustserie: 2
    },
    teile: [
      {
        q: "nachtraeglich",
        von: "2026-11-09",
        bis: "2026-11-10",
        wetten: 2,
        treffer: 1,
        quote: 1.48
      },
      {
        q: "mitschrift",
        von: "2026-11-12",
        bis: "2026-11-15",
        wetten: 14,
        treffer: 9,
        quote: 1.48
      }
    ],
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
      wetten: 54,
      treffer: 39,
      quote: 1.44,
      verlustserie: 3
    },
    teile: [
      {
        q: "mitschrift",
        von: "2026-11-16",
        bis: "2026-11-22",
        wetten: 54,
        treffer: 39,
        quote: 1.44
      }
    ],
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
      wetten: 69,
      treffer: 43,
      quote: 1.44,
      verlustserie: 5
    },
    teile: [
      {
        q: "mitschrift",
        von: "2026-11-23",
        bis: "2026-11-29",
        wetten: 69,
        treffer: 43,
        quote: 1.44
      }
    ],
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
  },
  {
    monat: "2026-12",
    von: "2026-11-30",
    bis: "2026-12-06",
    live: {
      wetten: 53,
      treffer: 32,
      quote: 1.44,
      verlustserie: 3
    },
    teile: [
      {
        q: "mitschrift",
        von: "2026-11-30",
        bis: "2026-12-06",
        wetten: 53,
        treffer: 32,
        quote: 1.44
      }
    ],
    einzelspiele: {
      tipps: 34,
      treffer: 28
    },
    moneyrace: {
      basis: "betriebstag",
      tipps: 115,
      treffer: 86,
      quote: 1.3,
      verlustserie: 3,
      abgebrochen: 1,
      serien: {
        gestartet: 30,
        "beendet_step1": 7,
        "beendet_step2": 8,
        "beendet_step3_4": 7,
        "beendet_ab5": 7,
        "erreicht5": 6,
        "erreicht10": 1,
        "erreicht15": 1,
        "erreicht20": 1
      }
    }
  },
  {
    monat: "2026-12",
    von: "2026-12-07",
    bis: "2026-12-13",
    live: {
      wetten: 63,
      treffer: 39,
      quote: 1.44,
      verlustserie: 4
    },
    teile: [
      {
        q: "mitschrift",
        von: "2026-12-07",
        bis: "2026-12-13",
        wetten: 63,
        treffer: 39,
        quote: 1.44
      }
    ],
    einzelspiele: {
      tipps: 35,
      treffer: 26
    },
    moneyrace: {
      basis: "betriebstag",
      tipps: 104,
      treffer: 73,
      quote: 1.29,
      verlustserie: 3,
      abgebrochen: 0,
      serien: {
        gestartet: 31,
        "beendet_step1": 7,
        "beendet_step2": 11,
        "beendet_step3_4": 7,
        "beendet_ab5": 6,
        "erreicht5": 4,
        "erreicht10": 1,
        "erreicht15": 0,
        "erreicht20": 0
      }
    }
  },
  {
    monat: "2026-12",
    von: "2026-12-14",
    bis: "2026-12-20",
    live: {
      wetten: 39,
      treffer: 27,
      quote: 1.44,
      verlustserie: 3
    },
    teile: [
      {
        q: "mitschrift",
        von: "2026-12-14",
        bis: "2026-12-20",
        wetten: 39,
        treffer: 27,
        quote: 1.44
      }
    ],
    einzelspiele: {
      tipps: 35,
      treffer: 28
    },
    moneyrace: {
      basis: "betriebstag",
      tipps: 63,
      treffer: 51,
      quote: 1.25,
      verlustserie: 3,
      abgebrochen: 0,
      serien: {
        gestartet: 12,
        "beendet_step1": 3,
        "beendet_step2": 1,
        "beendet_step3_4": 2,
        "beendet_ab5": 6,
        "erreicht5": 5,
        "erreicht10": 2,
        "erreicht15": 0,
        "erreicht20": 0
      }
    }
  },
  {
    monat: "2026-12",
    von: "2026-12-21",
    bis: "2026-12-27",
    live: {
      wetten: 20,
      treffer: 15,
      quote: 1.47,
      verlustserie: 1
    },
    teile: [
      {
        q: "mitschrift",
        von: "2026-12-21",
        bis: "2026-12-27",
        wetten: 20,
        treffer: 15,
        quote: 1.47
      }
    ],
    einzelspiele: {
      tipps: 21,
      treffer: 14
    },
    moneyrace: {
      basis: "betriebstag",
      tipps: 45,
      treffer: 32,
      quote: 1.29,
      verlustserie: 2,
      abgebrochen: 0,
      serien: {
        gestartet: 13,
        "beendet_step1": 4,
        "beendet_step2": 3,
        "beendet_step3_4": 3,
        "beendet_ab5": 3,
        "erreicht5": 4,
        "erreicht10": 0,
        "erreicht15": 0,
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
  {"d": "2026-09-25", "q": 76.2, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-09-26", "q": 73.9, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-09-27", "q": 73.9, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-09-28", "q": 75.0, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-09-29", "q": 75.9, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-09-30", "q": 75.9, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-01", "q": 73.3, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-02", "q": 73.3, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-03", "q": 75.8, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-04", "q": 75.7, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-05", "q": 75.0, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-06", "q": 73.2, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-07", "q": 71.4, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-08", "q": 71.4, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-09", "q": 72.3, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-10", "q": 67.8, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-11", "q": 69.1, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-12", "q": 68.6, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-13", "q": 70.1, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-14", "q": 69.6, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-15", "q": 71.4, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-16", "q": 73.0, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-17", "q": 75.2, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-18", "q": 73.9, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-19", "q": 74.6, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-20", "q": 73.8, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-21", "q": 73.4, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-22", "q": 73.8, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-23", "q": 74.4, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-24", "q": 73.4, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-25", "q": 73.9, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-26", "q": 73.9, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-27", "q": 74.3, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-28", "q": 74.9, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-29", "q": 75.0, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-30", "q": 75.0, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-10-31", "q": 74.7, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-11-01", "q": 73.9, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-11-02", "q": 74.0, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-11-03", "q": 73.6, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-11-04", "q": 72.9, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-11-05", "q": 72.6, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-11-06", "q": 71.9, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-11-07", "q": 72.0, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-11-08", "q": 72.7, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-11-09", "q": 72.4, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-11-10", "q": 72.5, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-11-11", "q": 72.5, "rr": true, "s": "nachtraeglich"},
  {"d": "2026-11-12", "q": 72.6, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-13", "q": 72.5, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-14", "q": 72.5, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-15", "q": 72.1, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-16", "q": 72.3, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-17", "q": 72.2, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-18", "q": 72.2, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-19", "q": 72.2, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-20", "q": 72.3, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-21", "q": 72.4, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-22", "q": 72.1, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-23", "q": 71.8, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-24", "q": 71.9, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-25", "q": 72.2, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-26", "q": 71.8, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-27", "q": 72.0, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-28", "q": 71.5, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-29", "q": 70.4, "rr": false, "s": "mitschrift"},
  {"d": "2026-11-30", "q": 70.0, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-01", "q": 69.9, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-02", "q": 70.1, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-03", "q": 69.8, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-04", "q": 69.4, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-05", "q": 69.2, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-06", "q": 69.2, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-07", "q": 69.4, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-08", "q": 69.2, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-09", "q": 69.1, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-10", "q": 68.9, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-11", "q": 69.4, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-12", "q": 68.7, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-13", "q": 68.3, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-14", "q": 68.5, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-15", "q": 68.4, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-16", "q": 68.4, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-17", "q": 68.6, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-18", "q": 68.4, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-19", "q": 68.3, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-20", "q": 68.4, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-21", "q": 68.5, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-22", "q": 68.5, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-23", "q": 68.4, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-24", "q": 68.4, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-25", "q": 68.4, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-26", "q": 68.7, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-27", "q": 68.6, "rr": false, "s": "mitschrift"},
  {"d": "2026-12-28", "q": 68.7, "rr": false, "s": "live"},
  {"d": "2026-12-29", "q": 68.6, "rr": false, "s": "live"},
  {"d": "2026-12-30", "q": 68.5, "rr": false, "s": "live"},
  {"d": "2026-12-31", "q": 68.5, "rr": false, "s": "live"}
];

/* Kalenderjahre: Wetten, Treffer, Ø-Quote; keine Einsätze/Rendite. */
window.TRACKRECORD_JAHRE = [
  {"jahr": 2026, "ab": "2026-09-18", "stand": "2026-12-31", "wetten": 585, "treffer": 401, "quote": 1.46, "rueckrechnung": true, "teile": [{"q": "nachtraeglich", "von": "2026-09-18", "bis": "2026-11-10", "wetten": 262, "treffer": 190, "quote": 1.47}, {"q": "mitschrift", "von": "2026-11-12", "bis": "2026-12-27", "wetten": 312, "treffer": 204, "quote": 1.44}, {"q": "live", "von": "2026-12-28", "bis": "2026-12-30", "wetten": 11, "treffer": 7, "quote": 1.48}]},
  {"jahr": 2027, "ab": "2027-01-01", "stand": "2027-01-01", "wetten": 3, "treffer": 3, "quote": 1.43, "rueckrechnung": false, "teile": [{"q": "live", "von": "2027-01-01", "bis": "2027-01-01", "wetten": 3, "treffer": 3, "quote": 1.43}]}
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
  {"d": "2026-11-29", "q": 75.8, "rr": false},
  {"d": "2026-11-30", "q": 75.5, "rr": false},
  {"d": "2026-12-01", "q": 75.2, "rr": false},
  {"d": "2026-12-02", "q": 75.6, "rr": false},
  {"d": "2026-12-03", "q": 75.6, "rr": false},
  {"d": "2026-12-04", "q": 75.7, "rr": false},
  {"d": "2026-12-05", "q": 76.1, "rr": false},
  {"d": "2026-12-06", "q": 76.4, "rr": false},
  {"d": "2026-12-07", "q": 76.8, "rr": false},
  {"d": "2026-12-08", "q": 76.8, "rr": false},
  {"d": "2026-12-09", "q": 76.3, "rr": false},
  {"d": "2026-12-10", "q": 76.4, "rr": false},
  {"d": "2026-12-11", "q": 76.4, "rr": false},
  {"d": "2026-12-12", "q": 76.5, "rr": false},
  {"d": "2026-12-13", "q": 76.2, "rr": false},
  {"d": "2026-12-14", "q": 76.5, "rr": false},
  {"d": "2026-12-15", "q": 76.3, "rr": false},
  {"d": "2026-12-16", "q": 76.1, "rr": false},
  {"d": "2026-12-17", "q": 76.2, "rr": false},
  {"d": "2026-12-18", "q": 76.2, "rr": false},
  {"d": "2026-12-19", "q": 76.3, "rr": false},
  {"d": "2026-12-20", "q": 76.6, "rr": false},
  {"d": "2026-12-21", "q": 76.6, "rr": false},
  {"d": "2026-12-22", "q": 76.7, "rr": false},
  {"d": "2026-12-23", "q": 76.6, "rr": false},
  {"d": "2026-12-24", "q": 76.6, "rr": false},
  {"d": "2026-12-25", "q": 76.5, "rr": false},
  {"d": "2026-12-26", "q": 76.5, "rr": false},
  {"d": "2026-12-27", "q": 76.1, "rr": false},
  {"d": "2026-12-28", "q": 76.1, "rr": false},
  {"d": "2026-12-29", "q": 76.4, "rr": false},
  {"d": "2026-12-30", "q": 76.4, "rr": false},
  {"d": "2026-12-31", "q": 76.3, "rr": false}
];
window.TRACKRECORD_EINZEL_JAHRE = [
  {"jahr": 2026, "ab": "2026-09-15", "stand": "2026-12-31", "tipps": 435, "treffer": 332, "rueckrechnung": true}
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
  {"d": "2026-11-29", "q": 76.1},
  {"d": "2026-11-30", "q": 75.4},
  {"d": "2026-12-01", "q": 75.0},
  {"d": "2026-12-02", "q": 75.8},
  {"d": "2026-12-03", "q": 76.8},
  {"d": "2026-12-04", "q": 76.4},
  {"d": "2026-12-05", "q": 74.9},
  {"d": "2026-12-06", "q": 75.6},
  {"d": "2026-12-07", "q": 76.0},
  {"d": "2026-12-08", "q": 75.5},
  {"d": "2026-12-09", "q": 75.2},
  {"d": "2026-12-10", "q": 75.0},
  {"d": "2026-12-11", "q": 75.6},
  {"d": "2026-12-12", "q": 74.9},
  {"d": "2026-12-13", "q": 74.3},
  {"d": "2026-12-14", "q": 74.3},
  {"d": "2026-12-15", "q": 74.4},
  {"d": "2026-12-16", "q": 74.7},
  {"d": "2026-12-17", "q": 75.0},
  {"d": "2026-12-18", "q": 74.6},
  {"d": "2026-12-19", "q": 74.7},
  {"d": "2026-12-20", "q": 75.2},
  {"d": "2026-12-21", "q": 75.3},
  {"d": "2026-12-22", "q": 75.1},
  {"d": "2026-12-23", "q": 75.1},
  {"d": "2026-12-24", "q": 75.1},
  {"d": "2026-12-25", "q": 75.1},
  {"d": "2026-12-26", "q": 74.6},
  {"d": "2026-12-27", "q": 74.8},
  {"d": "2026-12-28", "q": 74.3},
  {"d": "2026-12-29", "q": 74.2},
  {"d": "2026-12-30", "q": 74.5},
  {"d": "2026-12-31", "q": 74.7}
];
window.TRACKRECORD_MR_JAHRE = [
  {"jahr": 2026, "ab": "2026-11-20", "stand": "2026-12-31", "tipps": 554, "treffer": 414, "quote": 1.29, "verlustserie": 3}
];
