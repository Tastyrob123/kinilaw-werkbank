/* Durch bau.py aus den Hausdaten erzeugt. */
window.SKVorrat = {
 "bereiche": [
  {
   "id": "marke",
   "gruppe": "sticker",
   "name": "Sticker aus dem Markenbuch",
   "format": "rund Ø 96 mm · sieben Sticker",
   "satz": "Das Siegel Hamburg · Siargao mit dem K, Siargao · General Luna und Hamburg mit ihren Koordinaten auf Kokos und in den Standortfarben Kokospalme und Hafenblau, dazu «Fisch nach Fang» auf Calamansi und «Roher Fisch · sofort gegessen» auf Kokos.",
   "wozu": "Gebaut wie das Siegel des Markenbuchs: Grund, Doppelring, Umschrift oben und unten, in der Mitte das K, der Schriftzug oder die Raute.",
   "pdf": "/kinilaw-werkbank/werkzeuge/_werkzeuge/sticker/haus/pdf/kinilaw-sticker-marke.pdf",
   "sticker": [
    {
     "element": "siegel",
     "bild": "haus/vorbild/siegel.webp",
     "namen": {
      "oben": "HAMBURG · 53°33' N",
      "unten": "SIARGAO · 9°47' N",
      "mitte": "Zeichen K"
     }
    },
    {
     "element": "sticker-siargao",
     "bild": "haus/vorbild/sticker-siargao.webp",
     "namen": {
      "oben": "SIARGAO · GENERAL LUNA",
      "unten": "9°47' N · 126°09' E",
      "mitte": "Schriftzug KINILAW"
     }
    },
    {
     "element": "sticker-hamburg",
     "bild": "haus/vorbild/sticker-hamburg.webp",
     "namen": {
      "oben": "HAMBURG",
      "unten": "53°33' N · 10°00' E",
      "mitte": "Schriftzug KINILAW"
     }
    },
    {
     "element": "sticker-siargao-palme",
     "bild": "haus/vorbild/sticker-siargao-palme.webp",
     "namen": {
      "oben": "9°47' N · 126°09' E",
      "unten": "SIARGAO",
      "mitte": "Schriftzug KINILAW"
     }
    },
    {
     "element": "sticker-hamburg-blau",
     "bild": "haus/vorbild/sticker-hamburg-blau.webp",
     "namen": {
      "oben": "53°33' N · 10°00' E",
      "unten": "HAMBURG",
      "mitte": "Schriftzug KINILAW"
     }
    },
    {
     "element": "sticker-fang",
     "bild": "haus/vorbild/sticker-fang.webp",
     "namen": {
      "oben": "FISCH NACH FANG",
      "unten": "HAMBURG · SIARGAO",
      "mitte": "Raute"
     }
    },
    {
     "element": "sticker-roh",
     "bild": "haus/vorbild/sticker-roh.webp",
     "namen": {
      "oben": "ROHER FISCH",
      "unten": "SOFORT GEGESSEN",
      "mitte": "Raute"
     }
    }
   ],
   "quelle": "10-markenbuch/siegel.py (STICKER, siegel()) · fundus/elemente"
  },
  {
   "id": "verpackung",
   "gruppe": "sticker2",
   "name": "Verpackung und Lieferung",
   "format": "rund Ø 216 und 96 mm · Etikett 120 × 60 mm",
   "satz": "Der Bowl-Deckel mit dem Schriftzug und den Koordinaten beider Orte, das Siegel rund mit dem K, das Siegel Hamburg Gänsemarkt und das Verschluss-Etikett «Erst beim Essen angiessen».",
   "wozu": "Aus dem Verpackungsprogramm von KINILAW: Deckel, Siegel und Verschluss für Mitnahme und Lieferung.",
   "pdf": "/kinilaw-werkbank/werkzeuge/_werkzeuge/sticker/haus/pdf/kinilaw-sticker-verpackung.pdf",
   "sticker": [
    {
     "element": "bowl-deckel",
     "bild": "haus/vorbild/bowl-deckel.webp"
    },
    {
     "element": "siegel-rund",
     "bild": "haus/vorbild/siegel-rund.webp"
    },
    {
     "svg": "haus/siegel-gaensemarkt.svg",
     "id": "siegel-gaensemarkt",
     "name": "Siegel Hamburg Gänsemarkt",
     "bild": "haus/vorbild/siegel-gaensemarkt.webp"
    },
    {
     "element": "etikett",
     "bild": "haus/vorbild/etikett.webp"
    }
   ],
   "quelle": "03-marke/programm/liste.json (P01, P04, P05, P06) · fundus/elemente"
  }
 ],
 "fundus": {
  "format": 1,
  "haus": "KINILAW",
  "ort": "Siargao · Hamburg",
  "farben": [
   {
    "id": "tablea",
    "name": "Tablea",
    "wert": "#4d230d",
    "welt": "druck",
    "quelle": "03-marke/programm/ci.py · BR",
    "notiz": "Grund · Schriftzug, Zeichen, Flächen der Verpackung. Tablea heissen die Kakaotafeln der Philippinen.",
    "aus": false
   },
   {
    "id": "kokos",
    "name": "Kokos",
    "wert": "#f9f4ea",
    "welt": "druck",
    "quelle": "03-marke/programm/ci.py · CR",
    "notiz": "Grund · Papier, Flächen, Schrift auf Tablea.",
    "aus": false
   },
   {
    "id": "kokosschale",
    "name": "Kokosschale",
    "wert": "#8a5a3b",
    "welt": "druck",
    "quelle": "03-marke/programm/ci.py · SCH",
    "notiz": "Ergänzung · Zweite Schrift, Linien, Holz.",
    "aus": false
   },
   {
    "id": "reis",
    "name": "Reis",
    "wert": "#ece2cf",
    "welt": "druck",
    "quelle": "03-marke/programm/ci.py · REIS",
    "notiz": "Ergänzung · Kacheln und Hintergründe.",
    "aus": false
   },
   {
    "id": "calamansi",
    "name": "Calamansi",
    "wert": "#c4cd3e",
    "welt": "druck",
    "quelle": "03-marke/programm/ci.py · CAL",
    "notiz": "Akzent · Signal für Neu, Saison, Bonus, an beiden Standorten.",
    "aus": false
   },
   {
    "id": "papier",
    "name": "Papier",
    "wert": "#fffdf8",
    "welt": "druck",
    "quelle": "03-marke/programm/stuecke.py · P12 Briefbogen",
    "notiz": "Papier des Briefbogens und der Visitenkarte",
    "aus": false
   },
   {
    "id": "k-hell",
    "name": "K Ton in Ton hell",
    "wert": "#e6dccb",
    "welt": "druck",
    "quelle": "03-marke/programm/stuecke.py · P08, P20 muster_k",
    "notiz": "Das K als Muster auf Kokos (Serviette, Tapete)",
    "aus": false
   },
   {
    "id": "k-dunkel",
    "name": "K Ton in Ton dunkel",
    "wert": "#5e2e15",
    "welt": "druck",
    "quelle": "03-marke/programm/stuecke.py · P20 muster_k",
    "notiz": "Das K als Muster auf Tablea (Tapete)",
    "aus": false
   },
   {
    "id": "brandung",
    "name": "Brandung",
    "wert": "#7dbfd3",
    "welt": "saft",
    "quelle": "03-marke/programm/ci.py · BRA",
    "notiz": "Akzent Siargao · Kleine Akzente am Standort Siargao.",
    "aus": false
   },
   {
    "id": "elbnebel",
    "name": "Elbnebel",
    "wert": "#c7d3dd",
    "welt": "saft",
    "quelle": "03-marke/programm/ci.py · ELB",
    "notiz": "Akzent Hamburg · Kleine Akzente am Standort Hamburg.",
    "aus": false
   },
   {
    "id": "kokospalme",
    "name": "Kokospalme",
    "wert": "#5d7a3a",
    "welt": "saft",
    "quelle": "03-marke/programm/ci.py · PALM",
    "notiz": "Standort Siargao · Band unter dem Schild, Speisekarte, Tischnummer.",
    "aus": false
   },
   {
    "id": "hafenblau",
    "name": "Hafenblau",
    "wert": "#24405f",
    "welt": "saft",
    "quelle": "03-marke/programm/ci.py · HAFEN",
    "notiz": "Standort Hamburg · Band unter dem Schild, Siegel, Liefertüte.",
    "aus": false
   },
   {
    "id": "web-tablea",
    "name": "Tablea",
    "wert": "#4d230d",
    "welt": "website",
    "quelle": "website/assets/css/kinilaw.css · --tablea",
    "notiz": "Schriftzug, Titel und dunkle Flächen der Website",
    "aus": false
   },
   {
    "id": "web-gold",
    "name": "Gold",
    "wert": "#ece2cf",
    "welt": "website",
    "quelle": "website/assets/css/kinilaw.css · --gold",
    "notiz": "Helle Flächen, gleicher Wert wie Reis im CI-Buch",
    "aus": false
   },
   {
    "id": "web-kokos",
    "name": "Kokos",
    "wert": "#f9f4ea",
    "welt": "website",
    "quelle": "website/assets/css/kinilaw.css · --kokos",
    "notiz": "Grund der Seiten",
    "aus": false
   },
   {
    "id": "web-reis",
    "name": "Reis",
    "wert": "#efe6d5",
    "welt": "website",
    "quelle": "website/assets/css/kinilaw.css · --reis",
    "notiz": "Abschnitte in Reis",
    "aus": false
   },
   {
    "id": "web-dunkel",
    "name": "Dunkel",
    "wert": "#2a1206",
    "welt": "website",
    "quelle": "website/assets/css/kinilaw.css · --dunkel",
    "notiz": "Tiefster Ton, Schatten und Grund am Ende der Seite",
    "aus": false
   },
   {
    "id": "web-papier",
    "name": "Papier",
    "wert": "#fffdf8",
    "welt": "website",
    "quelle": "website/assets/css/kinilaw.css · --papier",
    "notiz": "Papier, gleicher Wert wie der Briefbogen",
    "aus": false
   }
  ],
  "welten": [
   {
    "id": "druck",
    "name": "Marke",
    "satz": "Tablea und Kokos als Kern, Kokosschale und Reis als Ergänzung, Calamansi als Signal an beiden Standorten. Dazu Papier und das K Ton in Ton der Druckvorlagen.",
    "farben": [
     "tablea",
     "kokos",
     "kokosschale",
     "reis",
     "calamansi",
     "papier",
     "k-hell",
     "k-dunkel"
    ],
    "quelle": "03-marke/programm/ci.py, 03-marke/ci/bau.py, 03-marke/programm/stuecke.py",
    "aus": false
   },
   {
    "id": "saft",
    "name": "Standorte",
    "satz": "Brandung und Kokospalme gehören zu Siargao, Elbnebel und Hafenblau zu Hamburg.",
    "farben": [
     "brandung",
     "elbnebel",
     "kokospalme",
     "hafenblau"
    ],
    "quelle": "03-marke/ci/bau.py · Akzent und Standort",
    "aus": false
   },
   {
    "id": "website",
    "name": "Website",
    "satz": "Die Farben der Website: Tablea, Kokos, Reis und Papier.",
    "farben": [
     "web-tablea",
     "web-gold",
     "web-kokos",
     "web-reis",
     "web-dunkel",
     "web-papier"
    ],
    "quelle": "website/assets/css/kinilaw.css",
    "aus": false
   }
  ],
  "schriften": [
   {
    "id": "archivo",
    "name": "Archivo Expanded",
    "datei": "schrift/ArchivoExpanded-100_900.woff2",
    "familie": "Archivo Expanded",
    "schnitte": [
     600,
     700,
     800
    ],
    "erlaubt": [
     600,
     700,
     800
    ],
    "rolle": "titel",
    "probe": "CLOUD 9",
    "wo": "Titel und Gerichtnamen, immer in Versalien",
    "quelle": "website/fonts/Archivo-expanded-latin.woff2",
    "aus": false
   },
   {
    "id": "instrument",
    "name": "Instrument Sans",
    "datei": "schrift/InstrumentSans-400_600.woff2",
    "familie": "Instrument Sans",
    "schnitte": [
     400,
     500,
     600
    ],
    "erlaubt": [
     400,
     500,
     600
    ],
    "rolle": "lauf",
    "probe": "Knoblauchreis · Säure TUBA · Gurke · Grüne Mango",
    "wo": "Lesetext, Zutaten, Hinweise",
    "quelle": "website/fonts/InstrumentSans-normal-400_600.woff2",
    "aus": false
   },
   {
    "id": "dmmono",
    "name": "DM Mono",
    "datei": "schrift/DMMono-400.woff2",
    "familie": "DM Mono",
    "schnitte": [
     400
    ],
    "erlaubt": [
     400
    ],
    "rolle": "zahl",
    "probe": "K01 · S02 · H01",
    "wo": "Codes, Preise, Etiketten",
    "quelle": "website/fonts/DMMono-normal-400.woff2",
    "aus": false
   }
  ],
  "rollen": [
   {
    "id": "titel",
    "name": "Titel",
    "schrift": "archivo"
   },
   {
    "id": "lauf",
    "name": "Lesetext",
    "schrift": "instrument"
   },
   {
    "id": "zahl",
    "name": "Codes und Angaben",
    "schrift": "dmmono"
   },
   {
    "id": "druck",
    "name": "Titel im Druck",
    "schrift": "archivo"
   }
  ],
  "elemente": [
   {
    "id": "wortmarke",
    "name": "Schriftzug gestapelt",
    "art": "zeichen",
    "datei": "elemente/wortmarke.svg",
    "b": 784.0,
    "h": 376.0,
    "einheit": "",
    "satz": "KINI über LAW, linksbündig.",
    "teile": [
     {
      "id": "tablea",
      "name": "Tablea",
      "farbe": "tablea"
     }
    ],
    "quelle": "03-marke/logo-stufen/dateien/2-gestapelt-tablea.svg (Logo-Stufe 2)",
    "aus": false
   },
   {
    "id": "schriftzug",
    "name": "Schriftzug",
    "art": "zeichen",
    "datei": "elemente/schriftzug.svg",
    "b": 1485.0,
    "h": 161.0,
    "einheit": "",
    "satz": "KINILAW in einer Zeile.",
    "teile": [
     {
      "id": "tablea",
      "name": "Tablea",
      "farbe": "tablea"
     }
    ],
    "quelle": "03-marke/logo-stufen/dateien/3-schriftzug-tablea.svg (Logo-Stufe 3)",
    "aus": false
   },
   {
    "id": "zeichen-k",
    "name": "Zeichen K",
    "art": "zeichen",
    "datei": "elemente/zeichen-k.svg",
    "b": 316.1,
    "h": 202.4,
    "einheit": "",
    "satz": "Das K mit dem geschwungenen Schnitt im Bein.",
    "teile": [
     {
      "id": "tablea",
      "name": "Tablea",
      "farbe": "tablea"
     }
    ],
    "quelle": "03-marke/logo-stufen/dateien/5-zeichen-tablea.svg (Logo-Stufe 5)",
    "aus": false
   },
   {
    "id": "app-logo",
    "name": "App-Logo",
    "art": "zeichen",
    "datei": "elemente/app-logo.svg",
    "b": 1024.0,
    "h": 1024.0,
    "einheit": "",
    "satz": "Quadrat, das K in Kokos auf Tablea.",
    "teile": [
     {
      "id": "tablea",
      "name": "Tablea",
      "farbe": "tablea"
     },
     {
      "id": "kokos",
      "name": "Kokos",
      "farbe": "kokos"
     }
    ],
    "quelle": "03-marke/logo-stufen/dateien/app-logo-1024.svg",
    "aus": false
   },
   {
    "id": "siegel",
    "name": "Siegel Hamburg · Siargao",
    "art": "sticker",
    "datei": "elemente/siegel.svg",
    "b": 1000.0,
    "h": 1000.0,
    "einheit": "",
    "satz": "Rund, das K im Kreis, oben Hamburg, unten Siargao mit Koordinaten.",
    "teile": [
     {
      "id": "kokos",
      "name": "Kokos",
      "farbe": "kokos"
     },
     {
      "id": "tablea",
      "name": "Tablea",
      "farbe": "tablea"
     }
    ],
    "quelle": "10-markenbuch/assets/logo/siegel-hamburg-siargao-tablea.svg",
    "aus": false
   },
   {
    "id": "sticker-siargao",
    "name": "Siargao · General Luna",
    "art": "sticker",
    "datei": "elemente/sticker-siargao.svg",
    "b": 1000.0,
    "h": 1000.0,
    "einheit": "",
    "satz": "Rund, mit den Koordinaten von General Luna.",
    "teile": [
     {
      "id": "kokos",
      "name": "Kokos",
      "farbe": "kokos"
     },
     {
      "id": "tablea",
      "name": "Tablea",
      "farbe": "tablea"
     }
    ],
    "quelle": "10-markenbuch/assets/logo/sticker-siargao.svg",
    "aus": false
   },
   {
    "id": "sticker-hamburg",
    "name": "Hamburg",
    "art": "sticker",
    "datei": "elemente/sticker-hamburg.svg",
    "b": 1000.0,
    "h": 1000.0,
    "einheit": "",
    "satz": "Rund, mit den Koordinaten von Hamburg.",
    "teile": [
     {
      "id": "kokos",
      "name": "Kokos",
      "farbe": "kokos"
     },
     {
      "id": "tablea",
      "name": "Tablea",
      "farbe": "tablea"
     }
    ],
    "quelle": "10-markenbuch/assets/logo/sticker-hamburg.svg",
    "aus": false
   },
   {
    "id": "sticker-siargao-palme",
    "name": "Siargao auf Kokospalme",
    "art": "sticker",
    "datei": "elemente/sticker-siargao-palme.svg",
    "b": 1000.0,
    "h": 1000.0,
    "einheit": "",
    "satz": "Rund, in der Standortfarbe von Siargao.",
    "teile": [
     {
      "id": "kokospalme",
      "name": "Kokospalme",
      "farbe": "kokospalme"
     },
     {
      "id": "kokos",
      "name": "Kokos",
      "farbe": "kokos"
     }
    ],
    "quelle": "10-markenbuch/assets/logo/sticker-siargao-palme.svg",
    "aus": false
   },
   {
    "id": "sticker-hamburg-blau",
    "name": "Hamburg auf Hafenblau",
    "art": "sticker",
    "datei": "elemente/sticker-hamburg-blau.svg",
    "b": 1000.0,
    "h": 1000.0,
    "einheit": "",
    "satz": "Rund, in der Standortfarbe von Hamburg.",
    "teile": [
     {
      "id": "hafenblau",
      "name": "Hafenblau",
      "farbe": "hafenblau"
     },
     {
      "id": "kokos",
      "name": "Kokos",
      "farbe": "kokos"
     }
    ],
    "quelle": "10-markenbuch/assets/logo/sticker-hamburg-blau.svg",
    "aus": false
   },
   {
    "id": "sticker-fang",
    "name": "Fisch nach Fang",
    "art": "sticker",
    "datei": "elemente/sticker-fang.svg",
    "b": 1000.0,
    "h": 1000.0,
    "einheit": "",
    "satz": "Rund, in Calamansi.",
    "teile": [
     {
      "id": "calamansi",
      "name": "Calamansi",
      "farbe": "calamansi"
     },
     {
      "id": "tablea",
      "name": "Tablea",
      "farbe": "tablea"
     }
    ],
    "quelle": "10-markenbuch/assets/logo/sticker-fang.svg",
    "aus": false
   },
   {
    "id": "sticker-roh",
    "name": "Roher Fisch · sofort gegessen",
    "art": "sticker",
    "datei": "elemente/sticker-roh.svg",
    "b": 1000.0,
    "h": 1000.0,
    "einheit": "",
    "satz": "Rund, auf Kokos.",
    "teile": [
     {
      "id": "kokos",
      "name": "Kokos",
      "farbe": "kokos"
     },
     {
      "id": "tablea",
      "name": "Tablea",
      "farbe": "tablea"
     }
    ],
    "quelle": "10-markenbuch/assets/logo/sticker-roh.svg",
    "aus": false
   },
   {
    "id": "bowl-deckel",
    "name": "Bowl-Deckel",
    "art": "sticker",
    "datei": "elemente/bowl-deckel.svg",
    "b": 220.0,
    "h": 220.0,
    "einheit": "mm",
    "satz": "Rund, Ø 220 mm, Schriftzug und Koordinaten beider Orte.",
    "teile": [
     {
      "id": "tablea",
      "name": "Tablea",
      "farbe": "tablea"
     },
     {
      "id": "kokos",
      "name": "Kokos",
      "farbe": "kokos"
     },
     {
      "id": "kokosschale",
      "name": "Kokosschale",
      "farbe": "kokosschale"
     }
    ],
    "quelle": "10-markenbuch/assets/programm-buch/P01-bowl-deckel.svg",
    "aus": false
   },
   {
    "id": "siegel-rund",
    "name": "Siegel rund",
    "art": "sticker",
    "datei": "elemente/siegel-rund.svg",
    "b": 100.0,
    "h": 100.0,
    "einheit": "mm",
    "satz": "Rund, Ø 96 mm, das K auf Tablea.",
    "teile": [
     {
      "id": "tablea",
      "name": "Tablea",
      "farbe": "tablea"
     },
     {
      "id": "kokos",
      "name": "Kokos",
      "farbe": "kokos"
     }
    ],
    "quelle": "10-markenbuch/assets/programm-buch/P04-siegel-rund-96-mm.svg",
    "aus": false
   },
   {
    "id": "etikett",
    "name": "Verschluss-Etikett",
    "art": "sticker",
    "datei": "elemente/etikett.svg",
    "b": 120.0,
    "h": 60.0,
    "einheit": "mm",
    "satz": "Streifen, 120 × 60 mm, für die Lieferung.",
    "teile": [
     {
      "id": "kokos",
      "name": "Kokos",
      "farbe": "kokos"
     },
     {
      "id": "tablea",
      "name": "Tablea",
      "farbe": "tablea"
     }
    ],
    "quelle": "03-marke/programm/P05-verschluss-etikett-lieferung-120-60-mm.svg",
    "aus": false
   },
   {
    "id": "muster-k",
    "name": "Muster K und Streifen",
    "art": "sticker",
    "datei": "elemente/muster-k.svg",
    "b": 240.0,
    "h": 240.0,
    "einheit": "mm",
    "satz": "Quadrat, 240 mm, K Ton in Ton und Streifen.",
    "teile": [
     {
      "id": "kokos",
      "name": "Kokos",
      "farbe": "kokos"
     },
     {
      "id": "k-hell",
      "name": "K Ton in Ton hell",
      "farbe": "k-hell"
     },
     {
      "id": "tablea",
      "name": "Tablea",
      "farbe": "tablea"
     },
     {
      "id": "k-dunkel",
      "name": "K Ton in Ton dunkel",
      "farbe": "k-dunkel"
     }
    ],
    "quelle": "03-marke/programm/P20-muster-k-ton-in-ton-und-streifen.svg",
    "aus": false
   }
  ],
  "fotos": [
   {
    "id": "b01",
    "titel": "K01 CLOUD 9: Thunfisch in Tuba auf Knoblauchreis",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b01-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b01-1800.webp",
    "w": 3072,
    "h": 4095,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-17.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b02",
    "titel": "Gäste im Saal, Siargao",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b02-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b02-480.webp",
    "w": 720,
    "h": 934,
    "quelle": "Website KINILAW · 07-website/website/bilder/R3-02.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b03",
    "titel": "Hände am Tisch, drei Schalen mit Kinilaw",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b03-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b03-800.webp",
    "w": 1088,
    "h": 1344,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-73.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b04",
    "titel": "Zutaten auf dem Tresen",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b04-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b04-480.webp",
    "w": 720,
    "h": 922,
    "quelle": "Website KINILAW · 07-website/website/bilder/R4-10.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b05",
    "titel": "Haus mit Nipa-Dach am Strand, Tische unter den Bögen, Palmen",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b05-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b05-480.webp",
    "w": 720,
    "h": 1280,
    "quelle": "Website KINILAW · 07-website/website/bilder/R3-19.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b06",
    "titel": "Fassade auf Siargao: Bögen und Schriftzug KINILAW",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b06-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b06-480.webp",
    "w": 720,
    "h": 1280,
    "quelle": "Website KINILAW · 07-website/website/bilder/R3-20.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b07",
    "titel": "Calamansi in einer Schale aus Steinzeug",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b07-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b07-1200.webp",
    "w": 1215,
    "h": 2160,
    "quelle": "Website KINILAW · 07-website/website/bilder/ZS-01.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b08",
    "titel": "Bögen zum Palmengarten, Gäste am Tisch",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b08-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b08-1800.webp",
    "w": 3072,
    "h": 4096,
    "quelle": "Website KINILAW · 07-website/website/bilder/R2-03.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b09",
    "titel": "Am Pass: ein Koch richtet die Schalen auf dem Teak-Tresen an",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b09-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b09-1200.webp",
    "w": 1216,
    "h": 2160,
    "quelle": "Website KINILAW · 07-website/website/bilder/R4-06.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b10",
    "titel": "Blick vom Teak-Tresen über den Gastraum zum Garten",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b10-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b10-1200.webp",
    "w": 1215,
    "h": 2160,
    "quelle": "Website KINILAW · 07-website/website/bilder/R2-08.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b11",
    "titel": "Kokosessig in einer Schale, daneben eine geöffnete Kokosnuss",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b11-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b11-800.webp",
    "w": 1080,
    "h": 1134,
    "quelle": "Website KINILAW · 07-website/website/bilder/ZS-02.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b12",
    "titel": "Eingang unter dem Bogen, Surfbretter an der Wand, dahinter der Tresen",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b12-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b12-800.webp",
    "w": 828,
    "h": 1472,
    "quelle": "Website KINILAW · 07-website/website/bilder/R3-13.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b13",
    "titel": "K02 mit Reis, daneben ein Glas mit Calamansi",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b13-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b13-800.webp",
    "w": 1080,
    "h": 810,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-72.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b14",
    "titel": "Papiertüte und Schale mit Deckel auf dem Teak-Tresen, bereit zur Abholung",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b14-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b14-1800.webp",
    "w": 3072,
    "h": 4096,
    "quelle": "Website KINILAW · 07-website/website/bilder/R3-30.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b15",
    "titel": "Kinilaw im Molcajete aus Stein",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b15-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b15-800.webp",
    "w": 1080,
    "h": 932,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-28.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b16",
    "titel": "Tisch zum Teilen mit Kinilaw, Pulpo, Garnelen und Reis",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b16-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b16-1800.webp",
    "w": 3072,
    "h": 4096,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-14.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b17",
    "titel": "Tisch voller Schalen mit Kinilaw, von oben",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b17-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b17-800.webp",
    "w": 1080,
    "h": 1350,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-81.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b18",
    "titel": "Gedeckter Tisch vor der Sitzbank in der Nische",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b18-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b18-800.webp",
    "w": 864,
    "h": 1536,
    "quelle": "Website KINILAW · 07-website/website/bilder/R4-04.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b19",
    "titel": "Blick aus dem Garten, Siargao",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b19-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b19-1800.webp",
    "w": 3072,
    "h": 4096,
    "quelle": "Website KINILAW · 07-website/website/bilder/R3-36.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b20",
    "titel": "K01 CLOUD 9 von nah",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b20-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b20-800.webp",
    "w": 1080,
    "h": 1350,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-70.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b21",
    "titel": "Drei Wonton-Schälchen mit Thunfisch und Mango",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b21-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b21-800.webp",
    "w": 1080,
    "h": 883,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-25.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b22",
    "titel": "Kochbanane mit Garnelen",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b22-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b22-1800.webp",
    "w": 3072,
    "h": 4096,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-26.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b23",
    "titel": "Pulpo im orangen Kinilaw-Sud mit Kräuteröl und Blüten",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b23-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b23-1800.webp",
    "w": 3072,
    "h": 4096,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-27.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b24",
    "titel": "Gastraum am Mittag: Tresen aus Naturstein mit Teak, Rattanstühle, Bögen zum Palmengarten",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b24-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b24-1800.webp",
    "w": 2730,
    "h": 1820,
    "quelle": "Website KINILAW · 07-website/website/bilder/R2-01.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b25",
    "titel": "Sitzbank am Rundfenster",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b25-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b25-1800.webp",
    "w": 3447,
    "h": 4096,
    "quelle": "Website KINILAW · 07-website/website/bilder/R3-35.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b26",
    "titel": "Thunfisch wird in Würfel geschnitten",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b26-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b26-1200.webp",
    "w": 1216,
    "h": 2160,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-77.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b27",
    "titel": "Tresen und Küche mit dem Schriftzug KINILAW",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b27-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b27-1800.webp",
    "w": 2730,
    "h": 1820,
    "quelle": "Website KINILAW · 07-website/website/bilder/R2-02.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b28",
    "titel": "Pulpo von oben",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b28-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b28-1800.webp",
    "w": 3072,
    "h": 4096,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-80.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b29",
    "titel": "Saal mit Gästen unter den Bögen, Siargao",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b29-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b29-1800.webp",
    "w": 3072,
    "h": 4096,
    "quelle": "Website KINILAW · 07-website/website/bilder/R3-16.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b30",
    "titel": "Bogenfenster in Hamburg am Abend, ein Fahrrad auf dem nassen Pflaster",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b30-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b30-800.webp",
    "w": 1080,
    "h": 1920,
    "quelle": "Website KINILAW · 07-website/website/bilder/R2-10.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b31",
    "titel": "Lange Tafel am Abend unter den Wellenleuchten, Bögen zum Palmengarten",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b31-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b31-1800.webp",
    "w": 3072,
    "h": 4096,
    "quelle": "Website KINILAW · 07-website/website/bilder/R4-01.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b32",
    "titel": "S02 MAGPUPUNGKO",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b32-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b32-1800.webp",
    "w": 3072,
    "h": 4096,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-24.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b33",
    "titel": "S01 Del Carmen mit Bangus",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b33-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b33-1800.webp",
    "w": 3072,
    "h": 4095,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-23.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b34",
    "titel": "Offene Küche: ganze Fische und Thunfischwürfel auf Eis",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b34-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b34-1800.webp",
    "w": 3072,
    "h": 4096,
    "quelle": "Website KINILAW · 07-website/website/bilder/R3-21.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b35",
    "titel": "Am Küchentresen, Siargao",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b35-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b35-1800.webp",
    "w": 2730,
    "h": 1820,
    "quelle": "Website KINILAW · 07-website/website/bilder/PR-08.jpg",
    "herkunft": "haus",
    "aus": false
   },
   {
    "id": "b36",
    "titel": "Roher Gelbflossen-Thun",
    "klein": "/kinilaw-werkbank/werkzeuge/assets/bild/b36-480.webp",
    "gross": "/kinilaw-werkbank/werkzeuge/assets/bild/b36-1800.webp",
    "w": 3072,
    "h": 4096,
    "quelle": "Website KINILAW · 07-website/website/bilder/ZS-35.jpg",
    "herkunft": "haus",
    "aus": false
   }
  ],
  "texte": [
   {
    "id": "name",
    "titel": "Name",
    "text": "KINILAW",
    "quelle": "03-marke/logo-stufen (Schriftzug)",
    "aus": false
   },
   {
    "id": "ort",
    "titel": "Ort",
    "text": "Siargao · Hamburg",
    "quelle": "10-markenbuch/siegel.py (Siegel HAMBURG · SIARGAO)",
    "aus": false
   },
   {
    "id": "zeiten",
    "titel": "Öffnungszeiten",
    "text": "Siargao 10–21 Uhr · Hamburg 11–22 Uhr",
    "quelle": "Kontrollpanel KINILAW · OFFEN.md (Beispielwerte)",
    "aus": false
   },
   {
    "id": "satz-1",
    "titel": "Haltung",
    "text": "Kinilaw aus Siargao und Hamburg.",
    "quelle": "10-markenbuch/bau.py · Haltung",
    "aus": false
   },
   {
    "id": "satz-2",
    "titel": "Satz des Hauses",
    "text": "Kinilaw ist das rohe Fischgericht der Visayas: Fisch in Essig aus Kokos oder Tuba und Calamansi, sofort gegessen.",
    "quelle": "10-markenbuch/bau.py · Haltung",
    "aus": false
   },
   {
    "id": "satz-3",
    "titel": "Satz des Hauses",
    "text": "Fisch nach Fang",
    "quelle": "10-markenbuch/assets/logo/sticker-fang.svg",
    "aus": false
   },
   {
    "id": "satz-4",
    "titel": "Satz des Hauses",
    "text": "Roher Fisch · sofort gegessen",
    "quelle": "10-markenbuch/assets/logo/sticker-roh.svg",
    "aus": false
   },
   {
    "id": "satz-5",
    "titel": "Satz des Hauses",
    "text": "Erst beim Essen angiessen",
    "quelle": "03-marke/programm/P05 Verschluss-Etikett",
    "aus": false
   },
   {
    "id": "satz-6",
    "titel": "Satz des Hauses",
    "text": "Säure aus dem Becher über den Fisch.",
    "quelle": "03-marke/programm/P05 Verschluss-Etikett",
    "aus": false
   },
   {
    "id": "satz-7",
    "titel": "Satz des Hauses",
    "text": "Roher Fisch · Calamansi · Kokosessig",
    "quelle": "10-markenbuch/assets/programm-buch/P01 Bowl-Deckel",
    "aus": false
   },
   {
    "id": "satz-8",
    "titel": "Satz des Hauses",
    "text": "Roher Fisch in Essig und Calamansi",
    "quelle": "10-markenbuch/assets/programm-buch/P02 Liefertüte",
    "aus": false
   },
   {
    "id": "fotoquelle",
    "titel": "Herkunft der Fotos",
    "text": "Die Fotos stammen von der Website von KINILAW.",
    "quelle": "website/bilder.json (Fotoplätze der Website)",
    "aus": false
   }
  ],
  "kennung": "e2f56cd7e3be",
  "gebaut": "2026-12-11"
 }
};
