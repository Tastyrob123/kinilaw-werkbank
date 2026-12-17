/* stil-einmal.js, kommt als stil/einmal.js nach kinilaw.js in den Style guide (stil_bau.py 5f). Fenster und Farbkarten aus der Cat & Gun-Vorlage
   (livre/stil/catgun.js, Robert 16.12.2026), seit 16.12.2026 einmal: was einmal aufgestiegen oder gefüllt ist, bleibt so (Oberchat, Robert:
   «flackert total beim Scrollen … ruckelig und wackelig»). Hier statt in stil/kinilaw.js, weil stil/ bei jeder Änderung der Quelle neu gebaut wird. */
/* Robert 16.12.2026 («Warum laden die Farben … nicht? Warum rollen die Texte in den Fenstern nicht so hoch?»): beide Abschnitte wörtlich aus
   der Cat & Gun-Vorlage (livre/stil/catgun.js), die nach dem Kopieren für KINILAW dazukamen. */
/* ---------- Fenster: die Zeilen steigen erst auf, wenn das Fenster den Satz freigibt (Robert 07.12.2026: «die schriften da rollen nicht hoch») ----------
   Vorher lief der Aufstieg (marke.js, .da) schon, als das Fenster noch unter dem Bildschirmrand lag; wenn das Bild den Satz in der Mitte
   freigab, waren die Zeilen längst oben. Jetzt steuert .hoch die Zeilen: an, sobald die Fensterfläche den Satz überdeckt (von oben und von
   unten), weg ohne Übergang, sobald der ganze Textblock wieder verdeckt ist. .luft gibt den Schatten frei, wenn die Zeilen oben sind. */
(function () {
  'use strict';
  var fe = [].slice.call(document.querySelectorAll('.fenster')).map(function (f) {
    return { f: f, t: f.querySelector('.fenster__t'), s: f.querySelector('.fenster__s'), z: 0 };
  }).filter(function (o) { return o.t && o.s; });
  if (!fe.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { fe.forEach(function (o) { o.t.classList.add('hoch', 'luft'); }); return; }
  var css = document.createElement('style');
  css.textContent = '.fenster__t.still .z>span{transition:none!important}';
  document.head.appendChild(css);
  var lauf = function () {
    fe = fe.filter(function (o) { return !o.t.classList.contains('hoch'); });   /* 17.12.2026: was oben ist, wird nicht mehr gemessen */
    fe.forEach(function (o) {
      var w = o.f.getBoundingClientRect(), s = o.s.getBoundingClientRect(), t = o.t.getBoundingClientRect();
      var hoch = o.t.classList.contains('hoch');
      if (!hoch && w.top < s.bottom && w.bottom > s.top) {   /* Fenster gibt den Satz frei: Zeilen steigen auf */
        o.t.classList.add('hoch');
        clearTimeout(o.z); o.z = setTimeout(function () { if (o.t.classList.contains('hoch')) o.t.classList.add('luft'); }, 1900);
      } else if (false) {   /* 16.12.2026 (Oberchat, Robert: «flackert total beim Scrollen»): die Zeilen bleiben oben, einmal und fertig */
        clearTimeout(o.z);
        o.t.classList.add('still');
        o.t.classList.remove('hoch', 'luft');
        void o.t.offsetWidth;
        o.t.classList.remove('still');
      }
    });
  };
  /* 17.12.2026 (Oberchat, schnelles Scrollen): Fenster unterhalb des ersten Bildes stehen beim Laden schon oben, ohne Aufstieg */
  var fertig = function (x) { try { x.getAnimations({ subtree: true }).forEach(function (a) { var t = a.effect && a.effect.getComputedTiming && a.effect.getComputedTiming(); if (!t || t.iterations !== Infinity) a.finish(); }); } catch (e) {} };
  fe.forEach(function (o) { var w = o.f.getBoundingClientRect(); if (w.top >= innerHeight || w.bottom <= 0) { o.t.classList.add('still', 'hoch', 'luft'); fertig(o.t); } });
  requestAnimationFrame(function () { requestAnimationFrame(function () { fe.forEach(function (o) { o.t.classList.remove('still'); }); }); });
  var bald = 0;
  var tick = function () { if (bald) return; bald = requestAnimationFrame(function () { bald = 0; lauf(); }); };
  addEventListener('scroll', tick, { passive: true });
  addEventListener('resize', tick);
  addEventListener('load', tick);
  lauf();
})();

/* ---------- Farbkarten füllen sich einzeln (Robert 07.12.2026: «die farben füllen sich aber nicht auf !») ----------
   .voll an jeder Karte, sobald sie selbst ins Bild kommt (von unten: Oberkante über 92 % der Höhe, von oben: Unterkante unter 14 %); ohne Übergang zurück, wenn sie 200 px ausserhalb liegt, damit
   das Füllen bei jedem Hereinkommen wieder läuft, nach unten und nach oben. --i zählt innerhalb der Reihe, so beginnt jede Reihe vorn. */
(function () {
  'use strict';
  var karten = [].slice.call(document.querySelectorAll('.gr .fl .fz[data-r]'));
  if (!karten.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { karten.forEach(function (k) { k.classList.add('voll'); }); return; }
  var reihen = function () {
    [].forEach.call(document.querySelectorAll('.gr .fl'), function (fl) {
      var oben = null, j = 0;
      [].forEach.call(fl.querySelectorAll('.fz[data-r]'), function (k) {
        if (k.offsetTop !== oben) { oben = k.offsetTop; j = 0; }
        k.style.setProperty('--i', j++);
      });
    });
  };
  var RAND = 200;
  var lauf = function () {
    var H = innerHeight;
    karten = karten.filter(function (k) { return !k.classList.contains('voll'); });   /* 17.12.2026: was voll ist, wird nicht mehr gemessen */
    karten.forEach(function (k) {
      var r = k.getBoundingClientRect();
      if (!r.height) return;
      var voll = k.classList.contains('voll');
      if (!voll && r.top < H * .92 && r.bottom > H * .14) k.classList.add('voll');   /* von oben: erst unter der Leiste «To the top» */
      else if (false) {   /* 16.12.2026: die Farbkarte bleibt voll */
        k.classList.add('still'); k.classList.remove('voll'); void k.offsetWidth; k.classList.remove('still');
      }
    });
  };
  var bald = 0;
  var tick = function () { if (bald) return; bald = requestAnimationFrame(function () { bald = 0; lauf(); }); };
  addEventListener('scroll', tick, { passive: true });
  addEventListener('resize', function () { reihen(); tick(); });
  addEventListener('load', function () { reihen(); tick(); });
  /* 17.12.2026 (Oberchat, schnelles Scrollen): Farbkarten unterhalb des ersten Bildes sind beim Laden schon voll */
  var fertig = function (x) { try { x.getAnimations({ subtree: true }).forEach(function (a) { var t = a.effect && a.effect.getComputedTiming && a.effect.getComputedTiming(); if (!t || t.iterations !== Infinity) a.finish(); }); } catch (e) {} };
  karten.forEach(function (k) { var r = k.getBoundingClientRect(); if (r.height && (r.top >= innerHeight || r.bottom <= 0)) { k.classList.add('still', 'voll'); fertig(k); } });
  requestAnimationFrame(function () { requestAnimationFrame(function () { karten.forEach(function (k) { k.classList.remove('still'); }); }); });
  reihen(); lauf();
})();
