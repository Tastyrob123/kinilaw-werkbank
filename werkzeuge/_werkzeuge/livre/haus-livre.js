/* Brand book · Hausdatei von KINILAW (livre-F64, livre-F65, 09.12.2026; KINILAW 11.12.2026). Alles, was nur zu diesem Haus gehört und weder in der gemeinsamen
   Hausdatei (_werkzeuge/_haus/haus.json), im Kleid (kleid/catgun.js, WO_HAUS) noch im Markenfundus steht. Für ein zweites Haus wird diese Datei
   geändert, nicht livre.js. Name und Ort kommen aus WO_HAUS, Öffnungszeit und Telefon aus der Website (Website bearbeiten), Farben und Zeichen aus dem Fundus. */
window.LI_HAUS = {
  datei: 'kinilaw',   // Vorsilbe der Dateinamen beim Herunterladen
  guides: { adresse: '', zahl: '' },   // KINILAW: keine Schulungsseite belegt (OFFEN-KINILAW.md)
  fotos: {
    buehne: { start: 'b13', bilder: 'b36', farben: 'b14', dateien: 'b35', pruefung: 'b16' }, buehneSonst: 'b24',   // Kopffoto je Ansicht
    held: ['b13', 'b24', 'b09', 'b26', 'b25', 'b22'],                                  // Collage im Kopf der Übersicht
    vier: ['b14', 'b23', 'b19', 'b36'],                                                // vier kleine Bilder der Kachel Fotos
    pruefung: 'b20',                                                                   // Kachel Farbprüfung
    mosaik: [['b29', 1], ['b01'], ['b35'], ['b04', 1], ['b18'], ['b33'], ['b16'], ['b06', 1], ['b07'], ['b08'], ['b32'], ['b34'], ['b28'], ['b31'], ['b27']]
  },
  suche: ['Thunfisch', 'Pulpo', 'Calamansi'],                                          // Suchvorschläge bei den Fotos (Wörter aus den Fotobeschreibungen des Fundus)
  // Zeichen des Fundus: Dateiname, Block der Vorlage; «klein» = das Zeichen für wenig Platz (bei The Cat & Gun das Ampersand, bei KINILAW das K)
  zeichen: { en: { wortmarke: 'schriftzug-gestapelt', schriftzug: 'schriftzug', 'zeichen-k': 'zeichen-k', 'app-logo': 'app-logo', schwarz: 'tablea', weiss: 'kokos', dunkel: 'dunkel', hell: 'hell' },   // Fehlerjagd 13.12.2026: Dateinamen deutsch wie die Oberfläche (Namen aus dem Fundus)
             block: { wortmarke: 'logo', 'zeichen-k': 'wortmarke' }, klein: 'zeichen-k' },
  farben: { schwarz: 'tablea', weiss: 'kokos' },                                        // dunkle und helle Fassung der Zeichen (FERTIG-KINILAW.txt: dunkel = Tablea, hell = Kokos)
  trenn: { 'Markenbuch': 'Marken\u00adbuch' },                                          // weiche Trennstelle für die grossen Titel (deutsch)
  tapete: { dunkel: '#4d230d', hell: '#f9f4ea' }                                        // Grund des Musters K beim Herunterladen (Tablea, Kokos)
};
