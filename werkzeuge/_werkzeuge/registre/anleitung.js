/* Guide · Visitors · KINILAW (Kopie von anleitung.js der Besucherliste des Culinarium Hannover): Bild gross mit Klick, Esc schliesst; das Zeichen des Hauses (das «&» der Wortmarke, oberflaeche/kleid/catgun-zeichen.svg)
   (eigene Datei: online laufen eingebettete Skripte ohne Prüfsumme nicht). */
(function () {
  var g = document.getElementById('gross'), im = g.querySelector('img'), ausloeser = null;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.bild');
    if (!b || g.open) return;
    var bild = b.querySelector('img');
    ausloeser = b;
    im.src = bild.currentSrc || bild.src;
    im.alt = bild.alt;
    g.hidden = false;
    g.showModal();
  });
  g.addEventListener('click', function () { g.close(); });
  g.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') { e.preventDefault(); g.querySelector('button').focus(); }
  });
  g.addEventListener('close', function () {
    g.hidden = true;
    if (ausloeser) ausloeser.focus({ preventScroll: true });
  });
  fetch('../../_werkzeuge/registre/_ob/kleid/catgun-zeichen.svg').then(function (r) { return r.text(); }).then(function (t) { var m = t.match(/<svg[^>]*>([\s\S]*)<\/svg>/); if (m) document.getElementById('zeichen').innerHTML = m[1].replace(/<!--[\s\S]*?-->/g, '').replace(/\sfill="[^"]*"/g, ''); }).catch(function () {});
})();
