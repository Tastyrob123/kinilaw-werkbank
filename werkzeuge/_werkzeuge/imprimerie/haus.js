/* Print & feed · Angaben des Hauses an einer Stelle (imprimerie-F55, 09.12.2026). Lädt gleich nach ts-sicher.js (index.html, pruefung.html).
   Name, Ort, Ports und Wege der Werkzeuge stehen im gemeinsamen Kleid (_werkzeuge/oberflaeche/kleid/catgun.js, WO_HAUS); Print & feed liest sie dort.
   Hier steht nur, was das Kleid nicht hat. Für ein anderes Haus: diese Datei und der Ordner haeuser/<schluessel>/. */
(function () {
  var H = window.DS_HAUS = {
    schluessel: 'catgun',                         // Ordner haeuser/<schluessel>/; ?haus=<anderer> wählt einen anderen Ordner
    instagram: '',                                // KINILAW: kein Instagram-Konto belegt (OFFEN-KINILAW.md); der Reiter nennt den Namen des Hauses
    datei: 'kinilaw'                            // Anfang der Dateinamen beim Speichern (PDF der Hausstücke)
  };
  try { H.haus = new URLSearchParams(location.search).get('haus') || H.schluessel; } catch (e) { H.haus = H.schluessel; }
  H.ordner = 'haeuser/' + H.haus + '/';
  /* Angaben aus dem Kleid (erst nach kleid/catgun.js da) */
  H.name = function () { return (window.WO_HAUS && WO_HAUS.name) || ''; };
  H.ports = function () { return (window.WO_HAUS && WO_HAUS.ports) || {}; };
  /* läuft Print & feed auf seinem eigenen lokalen Port (statt über das Tor oder online)? */
  H.eigenerPort = function () { var p = H.ports().druck; return !!window.SCH_DIREKT || (!!p && location.port === String(p)); };
  /* Texte der Seite mit data-haus="name|instagram|…" und <title data-haus-titel="… {name} …"> aus diesen Angaben */
  H.fuellen = function () {
    var n = H.name();
    document.querySelectorAll('[data-haus]').forEach(function (e) { var v = e.dataset.haus === 'name' ? n : H[e.dataset.haus]; if (typeof v === 'string' && v && e.textContent !== v) e.textContent = v; });
    var t = document.querySelector('title[data-haus-titel]'); if (t && n) { var neu = t.getAttribute('data-haus-titel').replace('{name}', n); if (document.title !== neu) document.title = neu; }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', H.fuellen); else H.fuellen();
})();
