/* wiederkehr.js · Auftritte kommen bei jedem Scrollen wieder, nach unten und nach oben (Robert 06.12.2026: «Ich will, dass es in beide
   Richtungen immer wieder passiert. Egal wie oft ich hoch oder runter scrolle. auf allen seiten.»)
   Gemeinsame Vorlage für alle neun KINILAW-Werkzeuge. Das Werkzeug behält seine eigenen Auftritte (Klassen, Keyframes, Werte nach TEMPO.md);
   dieses Stück sagt ihm nur, WANN ein Stück spielt und WANN es auf den Anfang zurückgeht, und aus welcher Richtung es kommt.

   Gebrauch:
     var wk = Wiederkehr({
       wurzel: null,                         // null = Fenster; sonst der scrollende Kasten des Werkzeugs (z. B. document.querySelector('main'))
       an:  function (el, dir, i) { ... },   // spielen: dir 1 = kommt von unten (Scrollen nach unten), -1 = kommt von oben (Scrollen nach oben);
                                             // i = Platz in der Staffel (0..7), für animation-delay: i * 110 ms (TEMPO.md)
       aus: function (el) { ... }            // auf den Anfang: unsichtbar, Startlage, ohne Übergang (das Stück ist dann ganz aus dem Bild)
     });
     wk.beobachte(el);   // jedes Stück mit Auftritt, auch später nachgeladene
     wk.lass(el);        // nicht mehr beobachten (Stück entfernt oder Ansicht zu)

   Ohne eigene Funktionen (an/aus weggelassen) setzt es: Klasse «wk-da» zum Spielen, CSS-Variable --wk-dir (1 / -1), --wk-i (0..7).
   Regeln: spielt, sobald 15 % sichtbar sind (sehr hohe Stücke: ein Viertel der Fensterhöhe). Geht erst zurück, wenn das Stück ganz aus dem Bild ist,
   mit 160 px Abstand zum Rand (kein Flackern am Rand). Nur Klassen und Variablen, kein Messen von Layout im Scrollen; das scroll-Ereignis merkt sich nur die Richtung. Platz bleibt reserviert.
   «Bewegung reduzieren»: alles steht, an() wird sofort mit i = 0 gerufen und aus() nie. */
(function () {
  'use strict';
  if (window.Wiederkehr) return;
  var RUHIG = matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);

  /* gemeinsam für alle Beobachter der Seite (18.12.2026): höchstens sechs Auftritte gleichzeitig, je Bild beginnt einer */
  var G = { MAX: 6, laufend: 0, bereit: [], plan: 0, pumpen: [] };
  function gPumpen() { G.pumpen.forEach(function (p) { p(); }); }
  function gStarte() { G.plan = 0; var x = G.bereit.shift(); if (x) x.los(x); if (G.bereit.length) G.plan = requestAnimationFrame(gStarte); else gPumpen(); }
  window.Wiederkehr = function (o) {
    o = o || {};
    var an = o.an || function (el, dir, i) {
      el.style.setProperty('--wk-dir', dir); el.style.setProperty('--wk-i', i); el.classList.add('wk-da');
    };
    var aus = o.aus || function (el) { el.classList.remove('wk-da'); };
    var stand = new WeakMap();
    var gemeldet = new WeakSet();
    /* Stücke ausserhalb des Bildes: Endzustand setzen und jede dabei gestartete Bewegung sofort ans Ende (17.12.2026) */
    /* 18.12.2026: Stücke ausserhalb des Bildes kommen ohne Übergang in den Endzustand (Klasse wk-fertig, alle Übergänge und CSS-Auftritte darin aus), höchstens
       zehn je Bild; vorher liefen beim schnellen Scrollen bis zu 350 Übergänge in einem Bild an und wurden gleich wieder beendet */
    var fQ = [], fPlan = 0;
    function fertig(l) { l.forEach(function (el) { fQ.push(el); }); if (!fPlan) fPlan = requestAnimationFrame(fertigBild); }
    function fertigBild() {
      fPlan = 0; var l = fQ.splice(0, 10).filter(function (el) { if (el.isConnected) return true; stand.delete(el); rein.observe(el); return false; });   /* herausgenommen: beim Wiedereinsetzen neu */
      if (!document.getElementById('wk-fertig-stil')) { var st = document.createElement('style'); st.id = 'wk-fertig-stil'; st.textContent = '.wk-fertig,.wk-fertig *,.wk-fertig *::before,.wk-fertig *::after{transition:none!important;animation-duration:0s!important;animation-delay:0s!important}'; document.head.appendChild(st); }
      l.forEach(function (el) { el.classList.add('wk-fertig'); });
      fertigJetzt(l);
      requestAnimationFrame(function () { requestAnimationFrame(function () { l.forEach(function (el) { el.classList.remove('wk-fertig'); }); }); });
      if (fQ.length) fPlan = requestAnimationFrame(fertigBild);
    }
    function fertigJetzt(l) {
      l.forEach(function (el) { el.__wkSofort = 1; try { an(el, 1, 0); } catch (x) {} el.__wkSofort = 0; });   /* __wkSofort: wer selbst staffelt, zeigt das Stück gleich fertig */
      l.forEach(function (el) { try { el.getAnimations({ subtree: true }).forEach(function (a) { var t = a.effect && a.effect.getComputedTiming && a.effect.getComputedTiming(); if (t && t.iterations === Infinity) return; a.finish(); }); } catch (x) {} });
    }   /* el → 'an' | 'aus' */
    /* Richtung = Richtung des Scrollens (nach unten 1, nach oben -1). Das scroll-Ereignis merkt sich nur die Lage, es misst nichts. */
    /* 18.12.2026 (Oberchat, Robert: «weder flüssig noch vorhandene Animationen»): jedes Stück spielt seinen Auftritt einmal, sobald es wirklich ins Bild
       kommt, auch beim Scrollen. Kommen viele auf einmal (schnelles Rad), laufen höchstens sechs gleichzeitig in Staffel, die übrigen warten in der Schlange;
       ist ein wartendes Stück schon wieder aus dem Bild, steht es ohne Bewegung fertig da. will-change nur während der Bewegung. */
    var schlange = [], sicht = new WeakMap(), wartet = new WeakSet();
    var TAKT = 110, DAUER = 900;   /* Platz frei, sobald das Stück fast angekommen ist (nach 900 ms der 1,3 s sind über 95 % des Wegs gefahren) */
    /* Gegenprüfung 18.12.2026: die Obergrenze von sechs und «je Bild ein Start» gelten für alle Beobachter der Seite zusammen (G); ein Stück bleibt beobachtet,
       bis es wirklich startet, so weiss die Schlange, ob es noch im Bild ist */
    function pumpe() {
      var platz = 0;
      while (schlange.length && G.laufend < G.MAX) {
        var x = schlange.shift(), el = x.el; if (!wartet.has(el)) continue; wartet.delete(el);
        if (stand.get(el) === 'an') continue;
        if (!el.isConnected) continue;   /* herausgenommen: bleibt beobachtet und kommt beim Wiedereinsetzen neu dran */
        stand.set(el, 'an');
        if (sicht.get(el) === false) { rein.unobserve(el); fertig([el]); continue; }
        G.laufend++; G.bereit.push({ el: el, dir: x.dir, i: platz++, los: los });
      }
      if (G.bereit.length && !G.plan) G.plan = requestAnimationFrame(gStarte);
    }
    function los(x) {
      var el = x.el;
      if (!el.isConnected) { stand.delete(el); G.laufend--; return; }   /* herausgenommen: beim Wiedereinsetzen neu */
      rein.unobserve(el);
      if (sicht.get(el) === false) { fertig([el]); G.laufend--; return; }
      el.style.willChange = 'transform, opacity';
      try { an(el, x.dir, x.i); } catch (f) { /* ein Stück hält die anderen nie auf */ }
      setTimeout(function () { el.style.willChange = ''; G.laufend--; gPumpen(); }, x.i * TAKT + DAUER);
    }
    G.pumpen.push(pumpe);
    var quelle = o.wurzel || window, richtung = 1;
    function lage() { return o.wurzel ? o.wurzel.scrollTop : (window.scrollY || document.documentElement.scrollTop); }
    var zuletzt = lage();
    /* Nach dem Halt ist alles im Bild da (Oberchat 07.12.2026, Auftrag Leerbleiben: «Nach jedem Halt ist innerhalb der Auftrittsdauer alles im Bild voll da»):
       Ein Stück, das am Rand nur zu einem kleinen Teil im Bild steht (unter 15 %), spielte nie und blieb dort unsichtbar stehen. 140 ms nach dem letzten
       Scrollen fragt der Beobachter jedes wartende Stück neu; was dann im Bild ist, spielt, auch wenn nur ein Rand davon zu sehen ist. */
    var alle = new Set(), halt = false, haltT = 0;
    function nachHalt() {
      halt = true;
      alle.forEach(function (el) { if (!el.isConnected) { alle.delete(el); return; } if (stand.get(el) !== 'an') { rein.unobserve(el); rein.observe(el); } });
    }
    /* 18.12.2026: kein Scroll-Lauscher mehr (Richtung im Beobachter; was am Rand 30 px herein ragt, spielt) */

    if (RUHIG) return {
      beobachte: function (el) { if (stand.get(el) !== 'an') { stand.set(el, 'an'); an(el, 1, 0); } },
      lass: function () {}, schon: function (el) { stand.set(el, 'an'); }
    };

    /* Zwei Beobachter. «rein» spielt ab 15 % im Bild. «raus» setzt erst zurück, wenn das Stück 160 px jenseits des Rands liegt: ein Beobachter misst
       die verschobene Startlage (48 px, .94) mit; ohne den Abstand würde ein Stück am Rand zwischen Spielen und Zurück hin und her springen. */
    var rein = new IntersectionObserver(function (es) {
      var neu = [], yy = lage(); if (yy !== zuletzt) { richtung = yy > zuletzt ? 1 : -1; zuletzt = yy; }
      es.forEach(function (e) {
        sicht.set(e.target, e.isIntersecting);
        if (!e.isIntersecting || stand.get(e.target) === 'an' || wartet.has(e.target)) return;
        var rh = e.rootBounds ? e.rootBounds.height : innerHeight;
        if (e.intersectionRatio >= 0.15 || e.intersectionRect.height >= Math.min(rh * 0.25, 30)) neu.push({ el: e.target, top: e.boundingClientRect.top });
      });
      if (!neu.length) return;
      /* Staffel in Leserichtung des Scrollens: nach unten von oben nach unten, nach oben von unten nach oben */
      var dir = richtung;
      neu.sort(function (a, b) { return dir === 1 ? a.top - b.top : b.top - a.top; });
      neu.forEach(function (x) { wartet.add(x.el); schlange.push({ el: x.el, dir: dir }); }); pumpe();
    }, { root: o.wurzel || null, threshold: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.35, 0.5] });
    /* Ruhelage (wie Edit website 83ff2f3b, Oberchat 07.12.2026, Auftrag Leerbleiben): Der Beobachter misst die verschobene Lage. Ein Stück, das gerade aus seiner
       Startlage (48 px, .94) einfliegt, kann darum als «draussen» gemeldet werden, obwohl es an seinem Platz im Bild steht; dann ging es zurück und blieb nach einem
       Richtungswechsel unsichtbar stehen. Zurück geht ein Stück darum nur, wenn seine Ruhelage (ohne Verschiebung und Verkleinerung, aus offsetTop und den
       Scrollständen) 160 px jenseits des Rands liegt. Sonst wird nach 200 ms neu gefragt, bis es im Bild gemeldet wird oder wirklich draussen ist. */
    function ruheDraussen(el) {
      if (!el.isConnected || !el.offsetParent) return true;
      var y = 0, x, a;
      for (x = el; x; x = x.offsetParent) y += x.offsetTop;
      for (a = el.parentNode; a && a.nodeType === 1; a = a.parentNode) y -= a.scrollTop;
      var oben = o.wurzel ? o.wurzel.getBoundingClientRect().top : 0;
      var hoehe = o.wurzel ? o.wurzel.clientHeight : innerHeight;
      return y + el.offsetHeight < oben - 160 || y > oben + hoehe + 160;
    }
    var nachsehen = new WeakMap();
    var raus = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var el = e.target;
        clearTimeout(nachsehen.get(el)); nachsehen.delete(el);
        if (e.isIntersecting || stand.get(el) !== 'an') return;
        if (ruheDraussen(el)) { /* einmal, dann steht er (Oberchat 16.12.2026, Robert: «flackert total beim Scrollen … ruckelig und wackelig»): kein Zurücksetzen */ return; }
        nachsehen.set(el, setTimeout(function () { nachsehen.delete(el); if (stand.get(el) === 'an') { raus.unobserve(el); raus.observe(el); } }, 200));
      });
    }, { root: o.wurzel || null, rootMargin: '160px 0px 160px 0px', threshold: 0 });

    return {
      beobachte: function (el) { if (el && el.nodeType === 1) { alle.add(el); rein.observe(el); } },   /* 17.12.2026 (Oberchat, schnelles Scrollen): kein Zurücksetzen, der zweite Beobachter misst nicht mehr */
      lass: function (el) { wartet.delete(el); for (var j = G.bereit.length; j--;) if (G.bereit[j].el === el && G.bereit[j].los === los) { G.bereit.splice(j, 1); G.laufend--; } for (j = fQ.length; j--;) if (fQ[j] === el) fQ.splice(j, 1); alle.delete(el); rein.unobserve(el); raus.unobserve(el); stand.delete(el); clearTimeout(nachsehen.get(el)); nachsehen.delete(el); },
      /* schon gespielt (Print & feed, Oberchat 06.12.2026: «Kein Auftritt darf zweimal starten»): der Auftritt lief beim Wechsel sofort an, der erste Bericht des Beobachters startet ihn nicht noch einmal */
      schon: function (el) { stand.set(el, 'an'); }
    };
  };
})();
