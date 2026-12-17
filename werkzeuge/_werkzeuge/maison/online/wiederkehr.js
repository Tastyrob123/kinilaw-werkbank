window.__stillBeimScrollen = 1;   /* Oberchat 17.12.2026 (schnelles Scrollen, Regel 55): absichtlich keine Auftritte beim Hereinscrollen; Kennzeichen für oberflaeche_pruefen Punkt 11 */
(function () {
  'use strict';
  if (window.Wiederkehr) return;
  var RUHIG = matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);
  window.Wiederkehr = function (o) {
    o = o || {};
    var an = o.an || function (el, dir, i) {
      el.style.setProperty('--wk-dir', dir); el.style.setProperty('--wk-i', i); el.classList.add('wk-da');
    };
    var aus = o.aus || function (el) { el.classList.remove('wk-da'); };
    var stand = new WeakMap();
    var gemeldet = new WeakSet();
    /* Stücke ausserhalb des Bildes: Endzustand setzen und jede dabei gestartete Bewegung sofort ans Ende (17.12.2026) */
    function fertig(l) {
      l.forEach(function (el) { el.__wkSofort = 1; try { an(el, 1, 0); } catch (x) {} el.__wkSofort = 0; });   /* __wkSofort: wer selbst staffelt, zeigt das Stück gleich fertig */
      l.forEach(function (el) { try { el.getAnimations({ subtree: true }).forEach(function (a) { var t = a.effect && a.effect.getComputedTiming && a.effect.getComputedTiming(); if (t && t.iterations === Infinity) return; a.finish(); }); } catch (x) {} });
    }
    var quelle = o.wurzel || window, richtung = 1;
    function lage() { return o.wurzel ? o.wurzel.scrollTop : (window.scrollY || document.documentElement.scrollTop); }
    var zuletzt = 0; requestAnimationFrame(function () { zuletzt = lage(); });
    quelle.addEventListener('scroll', function () { var y = lage(); if (y !== zuletzt) { richtung = y > zuletzt ? 1 : -1; zuletzt = y; } }, { passive: true });
    if (RUHIG) return {
      beobachte: function (el) { if (stand.get(el) !== 'an') { stand.set(el, 'an'); an(el, 1, 0); } },
      lass: function () {}
    };
    var rein = new IntersectionObserver(function (es) {
      var neu = [], sofort = [];
      es.forEach(function (e) {
        /* Oberchat 17.12.2026 (Robert: «wenn ein Mensch … schneller scrollt», hakelt und wackelt es): was bei der ersten Meldung nicht im Bild ist, steht sofort
           fertig da, ohne Bewegung. Nur das erste Bild spielt seinen Auftritt; beim Scrollen startet nichts mehr. */
        if (!gemeldet.has(e.target)) { gemeldet.add(e.target); if (!e.isIntersecting && stand.get(e.target) !== 'an') { stand.set(e.target, 'an'); sofort.push(e.target); return; } }
        if (!e.isIntersecting || stand.get(e.target) === 'an') return;
        var rh = e.rootBounds ? e.rootBounds.height : innerHeight;
        if (e.intersectionRatio >= 0.15 || e.intersectionRect.height >= rh * 0.25) neu.push({ el: e.target, top: e.boundingClientRect.top });
      });
      if (sofort.length) { fertig(sofort); sofort.forEach(function (el) { rein.unobserve(el); }); }   /* 17.12.2026: fertig, nicht mehr messen */
      if (!neu.length) return;
      var dir = richtung;
      neu.sort(function (a, b) { return dir === 1 ? a.top - b.top : b.top - a.top; });
      neu.forEach(function (x, k) { stand.set(x.el, 'an'); rein.unobserve(x.el); an(x.el, dir, Math.min(k, 7)); });
    }, { root: o.wurzel || null, threshold: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.35, 0.5] });
    function ruheDraussen(el) {
      if (!el.isConnected || !el.offsetParent) return true;
      var y = 0, x, a;
      for (x = el; x; x = x.offsetParent) y += x.offsetTop;
      for (a = el.parentNode; a && a.nodeType === 1 && a !== document.body && a !== document.documentElement; a = a.parentNode) y -= a.scrollTop;
      y -= (window.scrollY || document.documentElement.scrollTop);
      var oben = o.wurzel ? o.wurzel.getBoundingClientRect().top : 0;
      var hoehe = o.wurzel ? o.wurzel.clientHeight : innerHeight;
      return y + el.offsetHeight < oben - 160 || y > oben + hoehe + 160;
    }
    var nachsehen = new WeakMap();
    var raus = new IntersectionObserver(function (es) {
      var weg = [], spaeter = [];
      es.forEach(function (e) {
        var el = e.target;
        clearTimeout(nachsehen.get(el)); nachsehen.delete(el);
        if (e.isIntersecting || stand.get(el) !== 'an') return;
        if (ruheDraussen(el)) weg.push(el); else spaeter.push(el);
      });
      weg.forEach(function (el) { /* einmal, dann steht er (Oberchat 16.12.2026, Robert: «flackert total beim Scrollen … ruckelig und wackelig»): kein Zurücksetzen */ });
      spaeter.forEach(function (el) { nachsehen.set(el, setTimeout(function () { nachsehen.delete(el); if (stand.get(el) === 'an') { raus.unobserve(el); raus.observe(el); } }, 200)); });
    }, { root: o.wurzel || null, rootMargin: '160px 0px 160px 0px', threshold: 0 });
    return {
      beobachte: function (el) { if (el && el.nodeType === 1) rein.observe(el); },   /* 17.12.2026 (Oberchat, schnelles Scrollen): kein Zurücksetzen, der zweite Beobachter misst nicht mehr */
      lass: function (el) { rein.unobserve(el); raus.unobserve(el); stand.delete(el); clearTimeout(nachsehen.get(el)); nachsehen.delete(el); }
    };
  };
})();
