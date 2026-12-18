/* stil-einmal.js, kommt als stil/einmal.js nach kinilaw.js in den Style guide (stil_bau.py 5f). Fenster und Farbkarten aus der Cat & Gun-Vorlage
   (livre/stil/catgun.js, Robert 16.12.2026), seit 16.12.2026 einmal: was einmal aufgestiegen oder gefüllt ist, bleibt so (Oberchat, Robert:
   «flackert total beim Scrollen … ruckelig und wackelig»). Hier statt in stil/kinilaw.js, weil stil/ bei jeder Änderung der Quelle neu gebaut wird. */
/* Robert 16.12.2026 («Warum laden die Farben … nicht? Warum rollen die Texte in den Fenstern nicht so hoch?»): beide Abschnitte wörtlich aus
   der Cat & Gun-Vorlage (livre/stil/catgun.js), die nach dem Kopieren für KINILAW dazukamen. */
/* 18.12.2026 (Oberchat, Robert: «weder flüssig noch vorhandene Animationen»): beide Auftritte sind wieder da, auch unter dem ersten Bild, und
   laufen über einen Beobachter statt über das Scrollen: kein Messen beim Scrollen, jedes Stück bewegt sich einmal. */
/* ---------- Fenster: die Zeilen steigen erst auf, wenn das Fenster den Satz freigibt (Robert 07.12.2026: «die schriften da rollen nicht hoch») ----------
   Der Satz steht mitten im Bild (sticky, top 50 %). .hoch kommt, sobald die Fensterfläche die Mitte des Bildes erreicht (von oben und von unten);
   .luft gibt den Schatten frei, wenn die Zeilen oben sind (1,9 s danach). */
(function () {
  'use strict';
  var fe = [].slice.call(document.querySelectorAll('.fenster')).map(function (f) {
    return { f: f, t: f.querySelector('.fenster__t'), s: f.querySelector('.fenster__s') };
  }).filter(function (o) { return o.t && o.s; });
  if (!fe.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { fe.forEach(function (o) { o.t.classList.add('hoch', 'luft'); }); return; }
  var css = document.createElement('style');
  css.textContent = '.fenster__t.still .z>span{transition:none!important}';
  document.head.appendChild(css);
  var zu = new WeakMap();
  fe.forEach(function (o) { zu.set(o.f, o); });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var o = zu.get(e.target); io.unobserve(e.target);
      if (!o || o.t.classList.contains('hoch')) return;
      o.t.classList.add('hoch');
      setTimeout(function () { o.t.classList.add('luft'); }, 1900);
    });
  }, { rootMargin: '-50% 0px -50% 0px' });   /* eine Linie in der Mitte des Bildes, dort steht der Satz */
  fe.forEach(function (o) { io.observe(o.f); });
})();

/* ---------- Farbkarten füllen sich einzeln (Robert 07.12.2026: «die farben füllen sich aber nicht auf !») ----------
   .voll an jeder Karte, sobald sie selbst ins Bild kommt (von unten: Oberkante über 92 % der Höhe, von oben: Unterkante unter 14 %), einmal.
   --i zählt innerhalb der Reihe, so beginnt jede Reihe vorn. */
(function () {
  'use strict';
  var karten = [].slice.call(document.querySelectorAll('.gr .fl .fz[data-r]'));
  if (!karten.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { karten.forEach(function (k) { k.classList.add('voll'); }); return; }
  var reihen = function () {
    [].forEach.call(document.querySelectorAll('.gr .fl'), function (fl) {
      var oben = null, j = 0;
      [].forEach.call(fl.querySelectorAll('.fz[data-r]'), function (k) {
        if (k.offsetTop !== oben) { oben = k.offsetTop; j = 0; }
        k.style.setProperty('--i', j++);
      });
    });
  };
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target); e.target.classList.add('voll');
    });
  }, { rootMargin: '-14% 0px -8% 0px' });
  addEventListener('resize', reihen);
  addEventListener('load', reihen);
  reihen();
  karten.forEach(function (k) { io.observe(k); });
})();
