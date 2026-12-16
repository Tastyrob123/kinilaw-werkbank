  /* Visitors (registre): keine Regel im Browser. Seit 06.12.2026 zählt der Worker die Website selbst (src/zaehlung.js) und beantwortet
     GET /kinilaw-werkbank/werkzeuge/api/registre mit den gezählten Besuchen; die frühere Regel (immer 503 EINRICHTUNG) hielt diese Zahlen von Visitors und vom
     Control panel fern (maison-F20, 09.12.2026). Testdaten liest Visitors weiter aus beispiel/<tage>.json, solange _haus/haus.json «beispiel» sagt. */
