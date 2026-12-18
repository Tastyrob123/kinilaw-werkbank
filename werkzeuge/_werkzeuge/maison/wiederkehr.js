(function () {
  'use strict';
  if (window.Wiederkehr) return;
  var RUHIG = matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);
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
    var fQ = [], fPlan = 0;
    function fertig(l) { l.forEach(function (el) { fQ.push(el); }); if (!fPlan) fPlan = requestAnimationFrame(fertigBild); }
    function fertigBild() {
      fPlan = 0; var l = fQ.splice(0, 10).filter(function (el) { if (el.isConnected) return true; stand.delete(el); rein.observe(el); return false; });
      if (!document.getElementById('wk-fertig-stil')) { var st = document.createElement('style'); st.id = 'wk-fertig-stil'; st.textContent = '.wk-fertig,.wk-fertig *,.wk-fertig *::before,.wk-fertig *::after{transition:none!important;animation-duration:0s!important;animation-delay:0s!important}'; document.head.appendChild(st); }
      l.forEach(function (el) { el.classList.add('wk-fertig'); });
      fertigJetzt(l);
      requestAnimationFrame(function () { requestAnimationFrame(function () { l.forEach(function (el) { el.classList.remove('wk-fertig'); }); }); });
      if (fQ.length) fPlan = requestAnimationFrame(fertigBild);
    }
    function fertigJetzt(l) {
      l.forEach(function (el) { el.__wkSofort = 1; try { an(el, 1, 0); } catch (x) {} el.__wkSofort = 0; });
      l.forEach(function (el) { try { el.getAnimations({ subtree: true }).forEach(function (a) { var t = a.effect && a.effect.getComputedTiming && a.effect.getComputedTiming(); if (t && t.iterations === Infinity) return; a.finish(); }); } catch (x) {} });
    }
    var schlange = [], sicht = new WeakMap(), wartet = new WeakSet();
    var TAKT = 110, DAUER = 900;
    function pumpe() {
      var platz = 0;
      while (schlange.length && G.laufend < G.MAX) {
        var x = schlange.shift(), el = x.el; if (!wartet.has(el)) continue; wartet.delete(el);
        if (stand.get(el) === 'an') continue;
        if (!el.isConnected) continue;
        stand.set(el, 'an');
        if (sicht.get(el) === false) { rein.unobserve(el); fertig([el]); continue; }
        G.laufend++; G.bereit.push({ el: el, dir: x.dir, i: platz++, los: los });
      }
      if (G.bereit.length && !G.plan) G.plan = requestAnimationFrame(gStarte);
    }
    function los(x) {
      var el = x.el;
      if (!el.isConnected) { stand.delete(el); G.laufend--; return; }
      rein.unobserve(el);
      if (sicht.get(el) === false) { fertig([el]); G.laufend--; return; }
      el.style.willChange = 'transform, opacity';
      try { an(el, x.dir, x.i); } catch (f) {  }
      setTimeout(function () { el.style.willChange = ''; G.laufend--; gPumpen(); }, x.i * TAKT + DAUER);
    }
    G.pumpen.push(pumpe);
    var quelle = o.wurzel || window, richtung = 1;
    function lage() { return o.wurzel ? o.wurzel.scrollTop : (window.scrollY || document.documentElement.scrollTop); }
    var zuletzt = 0; requestAnimationFrame(function () { zuletzt = lage(); });
    if (RUHIG) return {
      beobachte: function (el) { if (stand.get(el) !== 'an') { stand.set(el, 'an'); an(el, 1, 0); } },
      lass: function () {}
    };
    var rein = new IntersectionObserver(function (es) {
      var neu = [], yy = lage(); if (yy !== zuletzt) { richtung = yy > zuletzt ? 1 : -1; zuletzt = yy; }
      es.forEach(function (e) {
        sicht.set(e.target, e.isIntersecting);
        if (!e.isIntersecting || stand.get(e.target) === 'an' || wartet.has(e.target)) return;
        var rh = e.rootBounds ? e.rootBounds.height : innerHeight;
        if (e.intersectionRatio >= 0.15 || e.intersectionRect.height >= Math.min(rh * 0.25, 30)) neu.push({ el: e.target, top: e.boundingClientRect.top });
      });
      if (!neu.length) return;
      var dir = richtung;
      neu.sort(function (a, b) { return dir === 1 ? a.top - b.top : b.top - a.top; });
      neu.forEach(function (x) { wartet.add(x.el); schlange.push({ el: x.el, dir: dir }); }); pumpe();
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
      weg.forEach(function (el) {  });
      spaeter.forEach(function (el) { nachsehen.set(el, setTimeout(function () { nachsehen.delete(el); if (stand.get(el) === 'an') { raus.unobserve(el); raus.observe(el); } }, 200)); });
    }, { root: o.wurzel || null, rootMargin: '160px 0px 160px 0px', threshold: 0 });
    return {
      beobachte: function (el) { if (el && el.nodeType === 1) rein.observe(el); },
      lass: function (el) { wartet.delete(el); for (var j = G.bereit.length; j--;) if (G.bereit[j].el === el && G.bereit[j].los === los) { G.bereit.splice(j, 1); G.laufend--; } for (j = fQ.length; j--;) if (fQ[j] === el) fQ.splice(j, 1); rein.unobserve(el); raus.unobserve(el); stand.delete(el); clearTimeout(nachsehen.get(el)); nachsehen.delete(el); }
    };
  };
})();
