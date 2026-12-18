if (!window.Wiederkehr) { window.MAISON_FEHLER = window.MAISON_FEHLER || 'The file wiederkehr.js could not be loaded.';
  window.Wiederkehr = function (o) { o = o || {}; var an = o.an || function (el) { el.classList.add('wk-da'); }; return { beobachte: function (el) { if (el && el.nodeType === 1) an(el, 1, 0); }, lass: function () {} }; }; }
window.dxZurueck = function (el, klassen) {
  el.classList.add('dx-wk-sofort'); klassen.forEach(function (c) { el.classList.remove(c); });
  requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.remove('dx-wk-sofort'); }); });
};
window.dxSpaeter = (function () { var q = [], an = false; function lauf() { var f = q.shift(); if (f) try { f(); } catch (e) { setTimeout(function () { throw e; }); } if (q.length) setTimeout(lauf, 0); else an = false; } return function (f) { q.push(f); if (!an) { an = true; setTimeout(lauf, 0); } }; })();
(function () {
  'use strict';
  var k = document.querySelector('.dx-kulisse'); if (!k) return;
  var root = document.querySelector('.dx-root'), oben = document.querySelector('.m-oben'), html = document.documentElement;
  var reihe = [].slice.call(k.querySelectorAll('.m-f5__reihe li'));
  var mq = matchMedia('(min-width:861px) and (prefers-reduced-motion:no-preference)');
  var zustand = 'held', sperre = 0, uhr = 0;
  var DAUER = function () { return (Math.max(0, reihe.length - 1) * 70 + 900); };
  reihe.forEach(function (li, i) { li.style.setProperty('--ri', i); });
  var kopf = function () { if (oben) oben.classList.toggle('dx-aus', zustand !== 'held' && scrollY < 140); };
  function zuAnleitungen() {
    if (location.hash !== '#akademie') return;
    var ziel = document.getElementById('akademie');
    if (ziel) ziel.scrollIntoView({ block: 'start' });
  }
  var runter = function () {
    if (zustand !== 'held') return;
    zustand = 'zieht'; sperre = Date.now() + DAUER() + 500; binde();
    scrollTo(0, 0);
    k.classList.add('dx-hoch'); kopf();
    requestAnimationFrame(function () { if (root) root.classList.add('dx-los'); requestAnimationFrame(function () { document.dispatchEvent(new Event('dx-vorhang-auf')); }); });
    clearTimeout(uhr);
    uhr = setTimeout(function () {
      k.classList.add('dx-weg'); zustand = 'unten'; kopf(); binde();
      requestAnimationFrame(function () { requestAnimationFrame(function () { if (zustand === 'unten') { html.classList.remove('dx-zu'); zuAnleitungen(); } }); });
    }, DAUER());
  };
  var hoch = function () {
    if (zustand !== 'unten' || scrollY > 2) return;
    zustand = 'zieht'; sperre = Date.now() + DAUER() + 500; binde();
    k.classList.remove('dx-weg');
    requestAnimationFrame(function () { if (zustand !== 'zieht') return; html.classList.add('dx-zu'); requestAnimationFrame(function () { if (zustand === 'zieht') k.classList.remove('dx-hoch'); }); });
    clearTimeout(uhr);
    uhr = setTimeout(function () { zustand = 'held'; kopf(); binde(); document.dispatchEvent(new Event('dx-vorhang-zu')); }, DAUER());
  };
  var an = function () { return mq.matches && k.classList.contains('dx-zieht'); };
  var rundgang = function () { return !!document.querySelector('.rdg-karte'); };
  var gebunden = null;
  var rad = function (e) {
    if (!an()) return;
    if (rundgang()) { e.preventDefault(); return; }
    if (zustand === 'held' || zustand === 'zieht' || Date.now() < sperre) { if (zustand !== 'unten' || scrollY <= 2) e.preventDefault(); }
    if (Date.now() < sperre) return;
    if (zustand === 'held' && e.deltaY > 4) runter();
    else if (zustand === 'unten' && scrollY <= 2 && e.deltaY < -4) { e.preventDefault(); hoch(); }
  };
  var ty = null;
  addEventListener('touchstart', function (e) { ty = e.touches[0].clientY; }, { passive: true });
  var wisch = function (e) {
    if (!an() || ty == null) return;
    if (rundgang()) { e.preventDefault(); return; }
    var d = ty - e.touches[0].clientY;
    if (zustand === 'zieht') { e.preventDefault(); return; }
    if (zustand === 'held') { e.preventDefault(); if (d > 24 && Date.now() >= sperre) runter(); }
    else if (zustand === 'unten' && scrollY <= 2 && d < -24 && Date.now() >= sperre) { e.preventDefault(); hoch(); }
  };
  var binde = function () {
    var soll = an() && (zustand !== 'unten' || scrollY <= 2 || rundgang());
    var ziel = soll ? (zustand === 'unten' ? 'u' : zustand === 'zieht' ? 'z' : 'k') : null, wo = { u: [root || window, oben], k: [k, oben], z: [window] };
    if (ziel === gebunden) return;
    if (gebunden) wo[gebunden].forEach(function (x) { if (x) { x.removeEventListener('wheel', rad, { passive: false }); x.removeEventListener('touchmove', wisch, { passive: false }); } });
    gebunden = ziel;
    if (ziel) wo[ziel].forEach(function (x) { if (x) { x.addEventListener('wheel', rad, { passive: false }); x.addEventListener('touchmove', wisch, { passive: false }); } });
  };
  addEventListener('keydown', function (e) {
    if (!an() || rundgang() || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    var r = ['ArrowDown', 'PageDown', ' ', 'End'].indexOf(e.key) >= 0, h = ['ArrowUp', 'PageUp', 'Home'].indexOf(e.key) >= 0;
    if (zustand === 'zieht' && (r || h)) { e.preventDefault(); return; }
    if (zustand === 'held' && r) { e.preventDefault(); runter(); }
    else if (zustand === 'unten' && scrollY <= 2 && h) { e.preventDefault(); hoch(); }
  });
  var kt = 0;
  addEventListener('scroll', function () { if (!kt) kt = requestAnimationFrame(function () { kt = 0; kopf(); binde(); }); }, { passive: true });
  var richte = function () {
    var ein = mq.matches;
    k.classList.toggle('dx-zieht', ein);
    if (!ein) {
      var war = zustand; clearTimeout(uhr);
      html.classList.remove('dx-zu'); k.classList.remove('dx-hoch', 'dx-weg'); zustand = 'held'; if (oben) oben.classList.remove('dx-aus'); binde();
      if (root && war !== 'unten') { root.classList.add('dx-los'); document.dispatchEvent(new Event('dx-vorhang-auf')); }
      return;
    }
    if (zustand === 'held') { html.classList.add('dx-zu'); scrollTo(0, 0); }
    binde();
  };
  richte();
  if (location.hash && location.hash !== '#oben' && mq.matches) { zustand = 'held'; runter(); }
  else zuAnleitungen();
  addEventListener('hashchange', function () {
    if (location.hash !== '#akademie') return;
    if (an() && zustand !== 'unten') runter();
    else zuAnleitungen();
  });
  if (mq.addEventListener) mq.addEventListener('change', richte);
  var zumHero = function () {
    if (!an() || !rundgang()) return;
    if (zustand === 'unten') { scrollTo(0, 0); hoch(); binde(); }
    else if (zustand === 'zieht') setTimeout(zumHero, 300);
  };
  if ('MutationObserver' in window) new MutationObserver(function (ms) {
    ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.classList && n.classList.contains('rdg-karte')) { zumHero(); binde(); } }); [].forEach.call(m.removedNodes, function (n) { if (n.classList && n.classList.contains('rdg-karte')) binde(); }); });
  }).observe(document.body, { childList: true });
  window.DX_DASH = { runter: runter, hoch: hoch, zustand: function () { return zustand; } };
})();
(function () {
  'use strict';
  var r = document.querySelector('.dx-root'); if (!r || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  r.classList.add('dx-flug');
  var teile = [].slice.call(r.querySelectorAll('.dx-unterband > .dx-sek'));
  teile.forEach(function (s) { [].slice.call(s.querySelectorAll('.dx-sinhalt .dx-p')).forEach(function (p, i) { p.style.setProperty('--fd', (Math.min(i, 6) * 0.05).toFixed(2) + 's'); }); });
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('dx-da'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
  teile.forEach(function (s) { io.observe(s); });
})();
window.dxWach = function (weiter) { var w = function () { if (document.hidden) return; document.removeEventListener('visibilitychange', w); weiter(); }; document.addEventListener('visibilitychange', w); };
dxSpaeter(function () {
  'use strict';
  var lx = document.querySelector('.dx-lx'); if (!lx) return;
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$ = function (s) { return [].slice.call(lx.querySelectorAll(s)); };
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var bilder = $$('.dx-lx-seite'), tabs = bilder.length ? $$('.dx-lx-tab') : [], strich = lx.querySelector('.dx-lx-strich'), jetzt = 0, uhr = 0, sicht = false, halt = false;
  var zeige = function (i) {
    jetzt = (i + tabs.length) % tabs.length;
    tabs.forEach(function (t, j) { t.classList.toggle('dx-an', j === jetzt); t.setAttribute('aria-selected', j === jetzt ? 'true' : 'false'); });
    bilder.forEach(function (b, j) { if (j === jetzt && b.loading === 'lazy') b.loading = 'eager'; b.classList.toggle('dx-an', j === jetzt); });
    if (strich && window.goldTropfen) { strich.classList.add('nl-knopf'); window.goldTropfen(strich.parentNode, '.dx-lx-tab.dx-an', 'maison-web-tabs'); }
  };
  var weiter = function () { clearTimeout(uhr); if (ruhig) return; uhr = setTimeout(function () { if (document.hidden) { window.dxWach(weiter); return; } if (sicht && !halt) zeige(jetzt + 1); weiter(); }, 3600); };
  tabs.forEach(function (t, i) { t.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); zeige(i); weiter(); }); });
  var web = lx.querySelector('.dx-lx-web');
  if (web) { web.addEventListener('pointerenter', function () { halt = true; }); web.addEventListener('pointerleave', function () { halt = false; }); }
  if (tabs.length) { zeige(0); addEventListener('resize', function () { zeige(jetzt); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { zeige(jetzt); }); }
  var sg = window.SIARGAO ? window.SIARGAO() : null, d0 = sg ? new Date(sg.j, sg.m, sg.t) : new Date(); d0.setDate(d0.getDate() - 13);
  $$('.dx-lx-t0').forEach(function (t0) { t0.textContent = d0.getDate() + ' ' + MON[d0.getMonth()]; });
  var balken = function () { $$('.dx-lx-b').forEach(function (b) {
    var s = b.querySelector('span'), anzahl = Number(b.getAttribute('data-v'));
    if (s) {
      s.setAttribute('data-sprache-nicht', '');
      s.textContent = anzahl.toLocaleString('de-DE') + (anzahl === 1 ? ' Besuch' : ' Besuche');
    }
  }); };
  balken();
  var summen = $$('.dx-lx-summe');
  var breite = function (el) { var z = +el.getAttribute('data-ziel') || 0; if (el._z === z) return; var t = el.textContent; el.style.minWidth = ''; el.textContent = z.toLocaleString('de-DE'); el.style.minWidth = Math.ceil(el.getBoundingClientRect().width) + 'px'; el.textContent = t; el._z = z; };
  summen.forEach(breite);
  var zaehle = function () {
    summen.forEach(function (summe) {
      cancelAnimationFrame(summe._zaehlen);
      var ziel = +summe.getAttribute('data-ziel') || 0;
      if (ruhig) { summe.textContent = ziel.toLocaleString('de-DE'); return; }
      breite(summe);
      var a = performance.now(), D = 1600, alt = '';
      (function s(t) { var x = Math.min(1, (t - a) / D), v = Math.round(ziel * (1 - Math.pow(1 - x, 4))).toLocaleString('de-DE'); if (v !== alt) { summe.textContent = v; alt = v; } if (x < 1) summe._zaehlen = requestAnimationFrame(s); })(a);
    });
  };
  var liste = function (x) { return (Array.isArray(x) ? x : []).filter(function (e) { return e && Number(e.n) > 0; }).sort(function (a, b) { return b.n - a.n; }); };
  var zq = $$('.dx-lx-q'), rang = $$('.dx-lx-rang li'), zeichen = Object.create(null), neutral = '';
  zq.forEach(function (r) { var s = r.querySelector('svg'), nm = r.querySelector('.dx-lx-qn2'); if (s && nm) { zeichen[nm.textContent] = s.outerHTML; neutral = s.outerHTML; } });
  var leerstand = function (el, leer) {
    if (!el) return;
    var hinweis = el.nextElementSibling;
    if (!hinweis || !hinweis.classList.contains('dx-lx-leerstand')) {
      hinweis = document.createElement('p'); hinweis.className = 'dx-lx-cleer dx-lx-leerstand';
      hinweis.textContent = 'Nothing counted yet'; el.after(hinweis);
    }
    hinweis.hidden = !leer;
  };
  var sichtbar = function (el, an) { if (el) el.style.display = an ? '' : 'none'; };
  var kopfZeit = function (n) {
    var k = lx.querySelector('.dx-lx-bkopf .dx-mono'); if (!k || (k._tage || 14) === n) return;
    for (var c = k.lastChild; c; c = c.previousSibling) if (c.nodeType === 3 && /\S/.test(c.nodeValue)) { c.nodeValue = 'Visitors · last ' + n + ' days'; k._tage = n; return; }
  };
  var fuelle = function (m, bsp, zeitraum) {
    var tz = zeitraum > 14 ? zeitraum : 14; kopfZeit(tz);
    var tage = m.je_tag.slice(-14).map(function (x) { return Math.max(0, Number(x && x.besuche) || 0); });
    var sum = (tz > 14 ? m.je_tag.slice(-tz) : tage).reduce(function (a, x) { return a + (typeof x === 'number' ? x : Math.max(0, Number(x && x.besuche) || 0)); }, 0);
    while (tage.length < 14) tage.unshift(0);
    var mx = Math.max.apply(null, tage) || 1;
    $$('.dx-lx-b').forEach(function (b, i) { b.style.setProperty('--h', (100 * tage[i] / mx).toFixed(1) + '%'); b.setAttribute('data-v', tage[i]); });
    balken(); summen.forEach(function (x) { x.setAttribute('data-ziel', sum); });
    var hk = liste(m.herkunft), hg = Math.max(sum, hk.reduce(function (a, x) { return a + Number(x.n); }, 0));
    leerstand(lx.querySelector('.dx-lx-qs'), !hk.length);
    zq.forEach(function (r, i) {
      var x = hk[i]; sichtbar(r, !!x); if (!x) return;
      var p = Math.round(100 * x.n / hg), s = r.querySelector('svg'), nm = r.querySelector('.dx-lx-qn2'), b = r.querySelector('b');
      if (s) s.outerHTML = zeichen[x.k] || neutral;
      if (nm) nm.textContent = x.k; if (b) b.textContent = p + ' %'; r.style.setProperty('--w', p + '%');
    });
    var ge = Object.create(null);
    liste(m.geraete).forEach(function (x) { ge[x.k] = (ge[x.k] || 0) + Number(x.n); });
    var ger = ['handy', 'rechner', 'tablet'].map(function (k) { return ge[k] || 0; });
    var gg = ger.reduce(function (a, n) { return a + n; }, 0);
    var teil = $$('.dx-lx-split i'), leg = $$('.dx-lx-gl b');
    var gt = lx.querySelector('.dx-lx-split'), gl = lx.querySelector('.dx-lx-gls');
    sichtbar(gt, gg > 0); sichtbar(gl, gg > 0); leerstand(gl || gt, !gg);
    if (gg) {
      var anteile = ger.map(function (n) { return 100 * n / gg; });
      var prozent = anteile.map(Math.floor);
      var rest = 100 - prozent.reduce(function (a, n) { return a + n; }, 0);
      [0, 1, 2].sort(function (a, b) { return (anteile[b] - prozent[b]) - (anteile[a] - prozent[a]); })
        .slice(0, rest).forEach(function (i) { prozent[i]++; });
      prozent.forEach(function (p, i) {
        if (teil[i]) teil[i].style.setProperty('--w', p + '%'); if (leg[i]) leg[i].innerHTML = p + '<small>%</small>';
      });
    }
    var namen = Object.create(null); [].slice.call(document.querySelectorAll('.dx-lx-tab')).forEach(function (t) { namen[t.getAttribute('data-s') + '.html'] = t.textContent; });
    var st = liste(m.seiten), sg = st.reduce(function (a, x) { return a + Number(x.n); }, 0);
    var ro = lx.querySelector('.dx-lx-rang'); sichtbar(ro, st.length > 0); leerstand(ro, !st.length);
    rang.forEach(function (li, i) {
      var x = st[i]; sichtbar(li, !!x); if (!x) return;
      var b = li.querySelector('b'), rp = li.querySelector('.dx-lx-rp');
      if (b) b.textContent = namen[x.s] || String(x.s || '').replace(/\.html$/, ''); if (rp) rp.textContent = Math.round(100 * x.n / sg) + ' %';
      li.style.setProperty('--w', Math.round(100 * x.n / st[0].n) + '%');
    });
    var mk = lx.querySelector('.dx-lx-bsp'); if (mk) mk.hidden = !bsp;
    var vor = m.je_tag.length >= 28 ? m.je_tag.slice(-28, -14).reduce(function (a, x) { return a + (Number(x && x.besuche) || 0); }, 0) : Number(m.vorher && m.vorher.besuche) || 0;
    var tr = lx.querySelector('.dx-lx-trend');
    if (tr) tr.textContent = bsp ? (vor ? (sum >= vor ? '+' : '−') + Math.abs(Math.round(100 * (sum - vor) / vor)) + ' % on the 14 days before' : '') : sum ? 'counted by Visitors, without cookies' : 'No visits counted yet';
    if (lx.classList.contains('dx-an')) zaehle();
  };
  var abruf = 0;
  var empfang = function (m) {
    m = m || {};
    var mein = ++abruf;
    var zeige = function (d, bsp, zeitraum) { if (mein === abruf) fuelle(d, bsp, zeitraum); };
    var lang = function () { zeige(m, false, m.je_tag.length); };
    if (m.zahlen === 'beispiel') { (window.DX_BSP ? window.DX_BSP(14) : Promise.reject(new Error('ohne'))).then(function (d) { zeige(d, true); }).catch(function () { zeige(Array.isArray(m.je_tag) ? m : { je_tag: [] }, true, Array.isArray(m.je_tag) ? m.je_tag.length : 14); }); return; }
    if (m.beispiel || !Array.isArray(m.je_tag)) { zeige({ je_tag: [] }); return; }
    if (!m.je_tag.slice(-14).some(function (x) { return Number(x && x.besuche) > 0; })) { zeige({ je_tag: m.je_tag.slice(-14) }); return; }
    var weg = ''; try { weg = [].concat((JSON.parse(document.getElementById('maison-wege').textContent) || {}).registre || []).filter(Boolean)[0] || ''; } catch (f) {}
    var w14 = /tage=\d+/.test(weg) ? weg.replace(/tage=\d+/, 'tage=14') : '';
    if (!w14) { lang(); return; }
    fetch(w14, { cache: 'no-store', credentials: 'same-origin' }).then(function (r) { return r.ok && r.status !== 204 ? r.json() : Promise.reject(r.status); })
      .then(function (d) { if (d && !d.beispiel && Array.isArray(d.je_tag)) zeige(d, false, 14); else lang(); }).catch(lang);
  };
  document.addEventListener('dx-reg', function (e) { empfang(e.detail); });
  if (window.DX_REG) empfang(window.DX_REG);
  var fertigUhr = 0;
  var los = function () { if (lx.classList.contains('dx-an')) return; lx.classList.add('dx-an'); zaehle(); clearTimeout(fertigUhr); fertigUhr = setTimeout(function () { lx.classList.add('dx-fertig'); }, ruhig ? 0 : 2000); };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { sicht = e.isIntersecting; }); }, { threshold: [0, 0.15, 0.4] }).observe(lx);
    Wiederkehr({
      an: function (el, dir) { el.style.setProperty('--wk-dir', dir); los(); },
      aus: function (el) { clearTimeout(fertigUhr); window.dxZurueck(el, ['dx-an', 'dx-fertig']); }
    }).beobachte(lx);
  } else { sicht = true; los(); }
  if (tabs.length) weiter();
});
(function () {
  'use strict';
  var lx = document.querySelector('.dx-lx'); if (!lx) return;
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bes = lx.querySelector('.dx-lx-bes'), seg = lx.querySelector('.dx-lx-seg');
  if (bes && seg) {
    var knoepfe = [].slice.call(seg.querySelectorAll('.dx-lx-sb')), ans = [].slice.call(bes.querySelectorAll('.dx-lx-ans')), a = 0, uhr = 0, halt = false, sicht = false;
    var zeige = function (i) {
      a = (i + ans.length) % ans.length;
      seg.style.setProperty('--s', a);
      knoepfe.forEach(function (k, j) { k.classList.toggle('dx-an', j === a); k.setAttribute('aria-selected', j === a ? 'true' : 'false'); });
      ans.forEach(function (v, j) { v.classList.toggle('dx-an', j === a); });
    };
    var weiter = function () { clearTimeout(uhr); if (ruhig) return; uhr = setTimeout(function () { if (document.hidden) { window.dxWach(weiter); return; } if (sicht && !halt && lx.classList.contains('dx-an')) zeige(a + 1); weiter(); }, 6500); };
    knoepfe.forEach(function (k, i) { k.addEventListener('click', function (e) { e.preventDefault(); zeige(i); weiter(); }); });
    bes.addEventListener('pointerenter', function () { halt = true; }); bes.addEventListener('pointerleave', function () { halt = false; });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { sicht = es[0].isIntersecting; }).observe(bes); else sicht = true;
    zeige(0); weiter();
  }
})();
(function () {
  'use strict';
  var r = document.querySelector('.dx-root'); if (!r) return;
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var teile = [].slice.call(r.querySelectorAll('.dx-onl, .dx-unterband > .dx-sek > .dx-skopf, .dx-f5k, .dx-q18k, .dx-lx-menus, .dx-lx-menus2, .dx-lx-bt, .dx-lx-breit, .dx-lx-fenster, .dx-lx-themen2, .dx-lx-cb, .dx-nu, .dx-make, .dx-brand2, .dx-acad'));
  var zoombar = '.dx-f5bogen img, .dx-q18k > img, .dx-onlb img, .dx-lx-mlb, .dx-lx-mkb, .dx-ptb img';
  var auftakt = !ruhig && 'IntersectionObserver' in window;
  if (auftakt) teile = teile.filter(function (t) { return !t.closest('.dx-lspalte') && !t.closest('.dx-ospalte > .dx-sek:first-child'); });
  teile.forEach(function (t) {
    t.classList.add('dx-tritt');
    [].slice.call(t.querySelectorAll(zoombar)).forEach(function (z) { z.classList.add('dx-zoom'); });
    var g = [].slice.call(t.parentNode.children).filter(function (x) { return teile.indexOf(x) >= 0; });
    if (t.classList.contains('dx-q18k')) t._gruppe = g;
  });
  if (ruhig || !('IntersectionObserver' in window)) { r.classList.add('dx-los'); teile.forEach(function (t) { t.classList.add('dx-da'); }); return; }
  function reihen() {
    var z = teile.filter(function (t) { return t._gruppe; }).map(function (t) { var o = t.offsetTop; return [t, t._gruppe.filter(function (x) { return x.offsetTop === o; })]; });
    z.forEach(function (p) { p[0]._reihe = Math.min(p[1].indexOf(p[0]), 7); delete p[0]._gruppe; });
  }
  var wk = Wiederkehr({
    an: function (el, dir, i) { if (el._gruppe) reihen(); var td = el.classList.contains('dx-skopf') ? 0 : (el._reihe != null ? el._reihe : i) * 0.11;
      el.style.setProperty('--wk-dir', dir); el.style.setProperty('--td', td.toFixed(2) + 's');
      el.style.willChange = 'transform, opacity'; clearTimeout(el._wc); el._wc = setTimeout(function () { el.style.willChange = ''; }, Math.round(td * 1000) + 1500);
      el.classList.add('dx-da'); },
    aus: function (el) { clearTimeout(el._wc); el.style.willChange = ''; if (el.classList.contains('dx-q18k')) el.classList.add('dx-gesehen'); window.dxZurueck(el, ['dx-da']); }
  });
  teile.forEach(function (t) { wk.beobachte(t); });
  var vor = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; vor.unobserve(e.target);
    [].slice.call(e.target.querySelectorAll('img')).forEach(function (i) { if (i.loading === 'lazy') i.loading = 'eager'; if (i.decode) i.decode().catch(function () {}); }); }); }, { rootMargin: '0px 0px 900px 0px' });
  teile.forEach(function (t) { vor.observe(t); });
  var k = document.querySelector('.dx-kulisse');
  if (!k || !k.classList.contains('dx-zieht')) r.classList.add('dx-los');
})();
(function () {
  'use strict';
  var els = [].slice.call(document.querySelectorAll('.dx-root [data-ein]')); if (!els.length) return;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach(function (e) { e.classList.add('dx-ein'); }); return; }
  var wk = Wiederkehr({
    an: function (el, dir) { el.style.setProperty('--wk-dir', dir); el.classList.add('dx-ein'); },
    aus: function (el) { window.dxZurueck(el, ['dx-ein']); }
  });
  els.forEach(function (e) { wk.beobachte(e); });
})();
dxSpaeter(function () {
  'use strict';
  var box = document.querySelector('.dx-lx-echt'); if (!box) return;
  var web = box.closest('.dx-lx-web'), tabs = [].slice.call(web.querySelectorAll('.dx-lx-tab')), strich = web.querySelector('.dx-lx-strich');
  var ifs = [].slice.call(box.querySelectorAll('.dx-lx-if')), poster = box.querySelector('.dx-lx-poster');
  var deckel = document.createElement('div'); deckel.className = 'dx-lx-deckel'; deckel.setAttribute('aria-hidden', 'true'); box.appendChild(deckel);
  var hinweis = document.createElement('span'); hinweis.className = 'dx-lx-hinweis'; hinweis.setAttribute('aria-hidden', 'true'); hinweis.textContent = 'Click to scroll'; box.appendChild(hinweis);
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var jetzt = -1, vorn = -1, laedt = false, sicht = false, halt = false, uhr = 0, zuletzt = 0, wartet = -1, innen = 0;
  var masse = function () {
    var w = box.clientWidth, h = box.clientHeight, sk = w / 1440;
    ifs.forEach(function (f) { f.style.setProperty('--sk', sk.toFixed(4)); f.style.height = Math.ceil(h / sk) + 'px'; });
  };
  var strichZu = function () { if (strich && window.goldTropfen) { strich.classList.add('nl-knopf'); window.goldTropfen(strich.parentNode, '.dx-lx-tab.dx-an', 'maison-web-tabs'); } };
  var portNotiz = document.getElementById('maison-ports');
  var WEBGRUND = new URL(portNotiz && portNotiz.dataset.hauswurzel || '../../', location.href).href;
  var seite = function (s) {
    if (!window.fetch || !('srcdoc' in document.createElement('iframe'))) return Promise.resolve('');
    return fetch(WEBGRUND + s + '.html', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
      if (!h || h.indexOf('<head>') < 0) return '';
      h = h.replace(/<script[^>]*src="(?:(?:assets\/)?(?:besuch|ruecksprung)|\/_unterbau\/messung)\.js[^"]*"[^>]*>\s*<\/script>/g, '');
      h = h.replace(/(\s(?:src|href|poster)=")((?:assets|fonts|bilder|video)\/)/g, '$1' + WEBGRUND + '$2');
      h = h.replace(/(\ssrcset=")([^"]+)"/g, function (_, anfang, quellen) {
        return anfang + quellen.replace(/(^|,\s*)((?:assets|fonts|bilder|video)\/)/g, '$1' + WEBGRUND + '$2') + '"';
      });
      h = h.replace(/<script>document\.documentElement\.classList\.add\('js'\)<\/script>/g, '').replace(/<html([^>]*?)\sclass="([^"]*)"/, '<html$1 class="$2 js"');
      h = h.replace('<head>', '<head><base href="' + WEBGRUND + '">');
      h = h.replace(/(<iframe\b[^>]*?)\s+loading="lazy"/g, '$1');
      h = h.replace('</head>', '<style>.auftakt{min-height:900px!important;--H:max(520px,calc(900px - 148px - var(--ecke)))!important}.at-marke{width:min(100%,523px)!important}</style></head>');
      return h;
    }).catch(function () { return ''; });
  };
  var vorlage = ifs[0];
  var letzt = null;
  ifs = tabs.map(function (t, i) { var f = ifs[i]; if (!f) { f = vorlage.cloneNode(false); box.insertBefore(f, letzt.nextSibling); } f.removeAttribute('src'); letzt = f; return f; });
  ifs.forEach(function (f) { f.style.visibility = 'hidden'; f.classList.add('dx-park'); });
  masse();
  var bereit = tabs.map(function () { return false; }), gestartet = tabs.map(function () { return false; }), warten = tabs.map(function () { return []; });
  var zv = 3, zug = 0;
  var lade = function (i, fertig) {
    if (bereit[i]) { if (fertig) fertig(); return; }
    if (fertig) warten[i].push(fertig);
    if (gestartet[i]) return;
    gestartet[i] = true;
    var f = ifs[i];
    f.onload = function () { f.onload = null; setTimeout(function () { bereit[i] = true; if (i !== jetzt) { f.style.visibility = 'hidden'; f.classList.add('dx-park'); } var w = warten[i]; warten[i] = []; w.forEach(function (c) { c(); }); naechste(); }, 900); };
    f.title = 'Die Website, Seite ' + tabs[i].textContent;
    seite(tabs[i].getAttribute('data-s')).then(function (h) { if (h) f.srcdoc = h; else f.src = 'ansicht/' + tabs[i].getAttribute('data-s') + '.html'; });
  };
  var idle = window.requestIdleCallback || function (c) { return setTimeout(c, 1); };
  var schmal = matchMedia('(max-width:800px)');
  var naechste = function () {
    var still = Date.now() - zuletzt; if (still < 2200) { setTimeout(naechste, 2220 - still); return; }
    if (!sicht) { setTimeout(naechste, 1500); return; }
    if (schmal.matches) return;
    idle(function () {
      if (Date.now() - zuletzt < 2200) { naechste(); return; }
      var k = naechsteSeite(); if (k >= 0 && !gestartet[k]) lade(k);
    }, { timeout: 3000 });
  };
  var gespielt = tabs.map(function () { return true; });
  var fdoc = function (f) { try { return f.contentDocument && f.contentDocument.documentElement && f.contentDocument.readyState === 'complete' ? f.contentDocument : null; } catch (e) { return null; } };
  var flush = function (el) { try { return (el.ownerDocument.defaultView || window).getComputedStyle(el).opacity; } catch (e) { return void el.offsetWidth; } };
  var anfang = function (i) {
    var f = ifs[i], d = fdoc(f); if (!d) return false; if (!gespielt[i]) return true;
    var st = f._st; if (!st || st.ownerDocument !== d) { st = f._st = d.createElement('style'); st.textContent = '*,*::before,*::after{transition:none!important}'; (d.head || d.documentElement).appendChild(st); }
    st.disabled = false;
    if (f._mx) { f._mx.forEach(function (o) { o.disconnect(); }); f._mx = null; }
    d.documentElement.classList.remove('offen');
    [].forEach.call(d.querySelectorAll('.auftakt.da,[data-r].da,[data-schlitz].da'), function (e) { e.classList.remove('da'); });
    [].forEach.call(d.querySelectorAll('.fen.los'), function (e) { e.classList.remove('los'); });
    try { f.contentWindow.scrollTo(0, 0); } catch (e) {}
    flush(d.documentElement); st.disabled = true; gespielt[i] = false; return true;
  };
  var spiele = function (i) {
    var f = ifs[i], d = fdoc(f), w = f.contentWindow; if (!d || gespielt[i]) return; gespielt[i] = true;
    d.documentElement.classList.add('offen');
    requestAnimationFrame(function () { if (!gespielt[i]) return; var at = d.querySelector('.auftakt'); if (at) at.classList.add('da');
    requestAnimationFrame(function () { if (!gespielt[i]) return; weiter2(); }); });
    var weiter2 = function () {
    if (!w.IntersectionObserver) { [].forEach.call(d.querySelectorAll('[data-r],[data-schlitz]'), function (e) { e.classList.add('da'); }); return; }
    var mk = function (rand, sel, kl) {
      var o = new w.IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting && e.boundingClientRect.bottom >= 0) return; o.unobserve(e.target); e.target.classList.add(kl); }); }, { rootMargin: rand, threshold: 0 });
      [].forEach.call(d.querySelectorAll(sel), function (e) { if (!e.classList.contains(kl)) o.observe(e); }); return o;
    };
    f._mx = [mk('0px 0px 0px 0px', '[data-r="b"]', 'da'), mk('0px 0px -7% 0px', '[data-r="t"],[data-schlitz]', 'da'), mk('0px 0px -40% 0px', '.fen', 'los')];
    };
  };
  var naechsteSeite = function () { return jetzt < 0 ? -1 : (jetzt + 1) % tabs.length; };
  var vorzeichnen = function (k) { ifs.forEach(function (f, j) { if (j === jetzt || f.classList.contains('dx-an')) return;
    if (j !== k || !bereit[j]) { f.style.visibility = 'hidden'; f.classList.add('dx-park'); return; }
    if (f.style.visibility === 'visible') return;
    f.classList.remove('dx-park');
    var dann = function (fn) { requestAnimationFrame(function () { requestAnimationFrame(function () { if (!f.classList.contains('dx-park') && !f.classList.contains('dx-an')) fn(); }); }); };
    dann(function () { anfang(j); dann(function () { f.style.visibility = 'visible'; }); }); }); };
  tabs.forEach(function (t, k) { var v = function () { if (k !== jetzt && bereit[k]) vorzeichnen(k); }; t.addEventListener('pointerenter', v); t.addEventListener('focus', v); });
  var ruheUhr = 0;
  var inRuhe = function () { clearTimeout(ruheUhr); ruheUhr = setTimeout(function schritt() {
    if (Date.now() - zuletzt < 1500) { ruheUhr = setTimeout(schritt, 600); return; }
    for (var k = 0; k < ifs.length; k++) if (k !== jetzt && bereit[k] && gespielt[k]) { idle(function () { if (k !== jetzt) anfang(k); ruheUhr = setTimeout(schritt, 120); }, { timeout: 2000 }); return; }
  }, 1800); };
  var zeige = function (i) {
    i = (i + tabs.length) % tabs.length;
    if (i === jetzt) return;
    var mein = ++zug;
    jetzt = i;
    var vorher = tabs.filter(function (t) { return t.classList.contains('dx-an'); })[0];
    tabs.forEach(function (t, j) { t.classList.toggle('dx-an', j === i); t.setAttribute('aria-selected', j === i ? 'true' : 'false'); });
    if (vorher && vorher !== tabs[i]) { var t = tabs[i]; t.classList.add('dx-mk-spaet'); setTimeout(function () { t.classList.remove('dx-mk-spaet'); }, 520); }
    strichZu(i);
    var war = bereit[i];
    lade(i, function () {
      if (mein !== zug || vorn === i) return;
      var neu = ifs[i], alt = ifs[vorn];
      if (war) anfang(i);
      if (alt) alt.classList.add('dx-hinten');
      neu.classList.remove('dx-park', 'dx-weg', 'dx-hinten');
      neu.style.visibility = 'visible';
      neu.style.zIndex = ++zv;
      neu.classList.add('dx-an');
      vorn = i;
      if (war) requestAnimationFrame(function () { if (vorn === i) spiele(i); });
      setTimeout(function () {
        if (alt && alt !== ifs[vorn]) {
          alt.classList.remove('dx-an', 'dx-hinten');
          alt.style.visibility = 'hidden'; alt.classList.add('dx-park');
        }
        if (poster) poster.style.visibility = 'hidden';
      }, ruhig ? 0 : 400);
      inRuhe();
    });
  };
  var weiter = function () {
    clearTimeout(uhr); if (ruhig) return;
    uhr = setTimeout(function () {
      if (document.hidden) { window.dxWach(weiter); return; }
      if (sicht && !halt && Date.now() - zuletzt > 900 && Date.now() - innen > 15000) {
        var n = naechsteSeite(), f = ifs[n];
        if (f && bereit[n] && f.style.visibility !== 'visible') { vorzeichnen(n); setTimeout(function () { if (sicht && !halt && Date.now() - zuletzt > 900 && naechsteSeite() === n) zeige(n); }, 400); }
        else zeige(jetzt + 1);
      }
      weiter();
    }, 7000);
  };
  tabs.forEach(function (t, i) { t.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); zeige(i); weiter(); }); });
  web.addEventListener('pointerenter', function () { halt = true; }); web.addEventListener('pointerleave', function () { halt = false; });
  addEventListener('scroll', function () { zuletzt = Date.now(); }, { passive: true });
  addEventListener('resize', function () { masse(); strichZu(Math.max(0, jetzt)); });
  var knopf = web.querySelector('.dx-knopf'), ziel = knopf && knopf.getAttribute('href');
  var doc = function () { var f = ifs[vorn]; try { return f && f.contentWindow && f.contentDocument ? f : null; } catch (e) { return null; } };
  var rolle = function (dy) {
    var f = doc(); if (!f) return false;
    var w = f.contentWindow, d = f.contentDocument.scrollingElement || f.contentDocument.documentElement;
    var max = d.scrollHeight - w.innerHeight, y = w.scrollY;
    if ((dy > 0 && y >= max - 1) || (dy < 0 && y <= 0)) return false;
    var sk = parseFloat(f.style.getPropertyValue('--sk')) || 0.5;
    w.scrollTo({ top: Math.max(0, Math.min(max, y + dy / sk)), behavior: 'instant' });
    innen = Date.now(); return true;
  };
  var aktiv = false, fy = null;
  var rad = function (e) {
    var dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? box.clientHeight : 1);
    if (dy && rolle(dy)) e.preventDefault();
  };
  var fstart = function (e) { fy = e.touches.length === 1 ? e.touches[0].clientY : null; };
  var fzug = function (e) {
    if (fy == null) return;
    var y = e.touches[0].clientY, dy = fy - y;
    if (Math.abs(dy) < 2) return;
    if (rolle(dy)) { e.preventDefault(); fy = y; } else fy = null;
  };
  var ruhe = function () {
    box.setAttribute('aria-pressed', 'false');
    aktiv = false; box.removeEventListener('wheel', rad, { passive: false }); box.removeEventListener('touchstart', fstart, { passive: true }); box.removeEventListener('touchmove', fzug, { passive: false });
    box.classList.remove('dx-lx-aktiv'); box.classList.add('dx-lx-klick');
  };
  ruhe();
  box.tabIndex = 0; box.setAttribute('role', 'button'); box.setAttribute('aria-label', 'Website-Vorschau scrollen');
  var aktivieren = function () {
    if (aktiv) return; aktiv = true;
    box.setAttribute('aria-pressed', 'true');
    box.addEventListener('wheel', rad, { passive: false }); box.addEventListener('touchstart', fstart, { passive: true }); box.addEventListener('touchmove', fzug, { passive: false });
    box.classList.add('dx-lx-aktiv'); box.classList.remove('dx-lx-klick');
  };
  box.setAttribute('aria-pressed', 'false');
  box.addEventListener('click', aktivieren);
  box.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && aktiv) { e.preventDefault(); ruhe(); return; }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aktiv ? ruhe() : aktivieren(); return; }
    if (!aktiv) return;
    var abstand = { ArrowDown: 48, ArrowUp: -48, PageDown: box.clientHeight, PageUp: -box.clientHeight }[e.key];
    if (abstand && rolle(abstand)) e.preventDefault();
  });
  box.addEventListener('blur', ruhe);
  box.addEventListener('pointerleave', function (e) { if (aktiv && e.pointerType !== 'touch') ruhe(); });
  document.addEventListener('pointerdown', function (e) { if (aktiv && !box.contains(e.target)) ruhe(); }, true);
  masse(); strichZu(0);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { strichZu(Math.max(0, jetzt)); });
  var nahe = false, vorhang = function () { return document.documentElement.classList.contains('dx-zu'); };
  var start = function () { if (jetzt < 0 && nahe && !vorhang()) { masse(); zeige(0); weiter(); } };
  var warte = function () { if (vorhang()) setTimeout(warte, 300); else start(); };
  document.addEventListener('dx-vorhang-auf', function () { setTimeout(warte, 300); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { nahe = e.isIntersecting; if (nahe) start(); }); }, { rootMargin: '0px 0px 700px 0px' }).observe(box);
    new IntersectionObserver(function (es) { sicht = es[0].isIntersecting; }).observe(box);
  } else { sicht = true; nahe = true; start(); }
});
(function () {
  'use strict';
  [].forEach.call(document.querySelectorAll('.dx-lx-cb'), function (cb) {
  var buehne = cb.querySelector('.dx-lx-cbb'), punkte = cb.querySelector('.dx-lx-cbp'), themen = cb.querySelector('.dx-lx-cbt'), bsp = cb.querySelector('.dx-lx-cbsp');
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WEGE = {}; try { WEGE = JSON.parse(document.getElementById('maison-wege').textContent) || {}; } catch (e) {}
  var ueb = [].concat(WEGE.reception || []).filter(Boolean)[0];
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var MONK = ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'];
  var wann = function (t) { var d = new Date(t); if (isNaN(d)) return ''; return d.getDate() + '. ' + MONK[d.getMonth()] + ', ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  var zahl = function (k, v) { var el = cb.querySelector('[data-c="' + k + '"]'); if (el) el.textContent = v == null ? '–' : String(v); };
  var leer = function (el, t) { if (el) el.innerHTML = '<p class="dx-lx-cleer">' + esc(t) + '</p>'; };
  if (!ueb) { leer(buehne, 'The questions show here once the chat is online.'); leer(themen, 'The topics show here once the chat is online.'); return; }
  var holen = window.MAISON_JSON || function (u) { return fetch(u, { cache: 'no-store', credentials: 'same-origin' }).then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); }); };
  var liste = [], a = -1, sicht = false;
  var setze = function (i) {
    if (!liste.length) return;
    a = (i + liste.length) % liste.length;
    var x = liste[a], k = 0;
    var worte = String(x.frage || '').split(/(\s+)/).map(function (w) { return /^\s+$/.test(w) ? w : '<span class="dx-w" data-sprache-nicht style="--k:' + (k++) + '">' + esc(w) + '</span>'; }).join('');
    var lz = worte.lastIndexOf('</span>'); if (lz >= 0) worte = worte.slice(0, lz) + '<i class="dx-qz">»</i>' + worte.slice(lz);
    var alt = buehne.querySelector('.dx-lx-cbf:not(.dx-geht)');
    if (alt) { alt.classList.add('dx-geht'); setTimeout(function () { if (alt.parentNode) alt.parentNode.removeChild(alt); }, ruhig ? 0 : 900); }
    var f = document.createElement('figure'); f.className = 'dx-lx-cbf';
    var thema = x.thema || x.gruppe, zeit = x.zeit && wann(x.zeit);
    f.innerHTML = '<q>' + worte + '</q><small><span class="dx-t"' + (thema ? ' data-sprache-nicht' : '') + '>' + esc(thema || 'Other questions') + '</span>' + (zeit ? '<span>· ' + esc(zeit) + '</span>' : '') + '<em>· no answer yet</em></small>';
    var leerT = buehne.querySelector('.dx-lx-cleer'); if (leerT) leerT.parentNode.removeChild(leerT);
    buehne.appendChild(f);
    f.getBoundingClientRect();
    requestAnimationFrame(function () { f.classList.add('dx-da'); });
    [].slice.call(punkte.children).forEach(function (p, j) { p.classList.remove('dx-jetzt'); p.classList.toggle('dx-war', j < a); p.setAttribute('aria-pressed', String(j === a)); });
    var p = punkte.children[a]; if (p) { p.getBoundingClientRect(); p.classList.add('dx-jetzt'); }
  };
  var pause = function () { cb.classList.toggle('dx-halt', !sicht || cb.matches(':hover, :focus-within')); };
  cb.addEventListener('pointerenter', function () { cb.classList.add('dx-halt'); });
  cb.addEventListener('pointerleave', pause);
  cb.addEventListener('focusin', pause);
  cb.addEventListener('focusout', function () { setTimeout(pause, 0); });
  punkte.addEventListener('animationend', function () { if (!ruhig && liste.length > 1) setze(a + 1); });
  punkte.addEventListener('click', function (e) { var j = [].indexOf.call(punkte.children, e.target.closest('button')); if (j >= 0 && j !== a) setze(j); });
  var stand = 0, letzterStand;
  var leeren = function () {
    a = -1; liste = []; letzterStand = null; punkte.replaceChildren();
    if (bsp) bsp.hidden = true;
  };
  var laden = function () { var mein = ++stand; holen(ueb).then(function (u) {
    if (mein !== stand) return null;
    zahl('antworten', u.antworten); zahl('offen', u.anfragen_offen); zahl('ohne', u.ohne_antwort);
    return holen(ueb.replace(/api\/ueberblick.*$/, 'api/fragen'));
  }).then(function (d) {
    if (mein !== stand) return;
    var f = (d && Array.isArray(d.fragen) ? d.fragen : []).filter(function (x) { return x && x.frage && !x.erledigt && !x.belegt; });
    f.sort(function (x, y) { return (Date.parse(y.zeit) || 0) - (Date.parse(x.zeit) || 0); });
    if (!f.length) { leeren(); leer(buehne, 'No open question. Every guest got an answer.'); leer(themen, 'Nothing open.'); return; }
    var neu = JSON.stringify(f);
    if (neu === letzterStand) return;
    letzterStand = neu;
    if (bsp) bsp.hidden = !f.some(function (x) { return x.beispiel; });
    var fokussiert = [].indexOf.call(punkte.children, document.activeElement);
    liste = f.slice(0, 6);
    punkte.innerHTML = liste.map(function (x, j) { return '<button type="button" aria-pressed="false" aria-label="Frage ' + (j + 1) + '"></button>'; }).join('');
    if (fokussiert >= 0) punkte.children[Math.min(fokussiert, liste.length - 1)].focus({ preventScroll: true });
    var g = Object.create(null); f.forEach(function (x) { var t = x.thema || x.gruppe || 'Weitere Fragen'; g[t] = (g[t] || 0) + 1; });
    var t = Object.keys(g).map(function (k) { return { k: k, n: g[k] }; }).sort(function (x, y) { return y.n - x.n; }).slice(0, 5), mx = t[0].n;
    themen.innerHTML = t.map(function (x, i) { return '<div class="dx-lx-cbth" style="--i:' + i + ';--w:' + Math.round(100 * x.n / mx) + '%"><span data-sprache-nicht>' + esc(x.k) + '</span><b>' + x.n + '</b><i><em></em></i></div>'; }).join('');
    setze(Math.max(0, Math.min(a, liste.length - 1)));
  }).catch(function () {
    if (mein !== stand) return;
    leeren(); zahl('antworten'); zahl('offen'); zahl('ohne');
    leer(buehne, 'The questions cannot be read right now.'); leer(themen, 'The topics cannot be read right now.');
  }); };
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { sicht = es[0].isIntersecting; pause(); }, { threshold: 0.2 }).observe(cb);
  else sicht = true;
  pause(); laden();
  document.addEventListener('maison-auffrischen', laden);
  });
})();
(function () {
  'use strict';
  var b = document.querySelector('.dx-fsb'); if (!b) return;
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st = [].slice.call(b.querySelectorAll('.dx-fs')), F = { 1: -0.07, 2: 0.05, 3: 0.13 }, an = false, tk = 0;
  var lage = null, miss = function () { var y = 0; for (var x = b; x; x = x.offsetParent) y += x.offsetTop; lage = { top: y, h: b.offsetHeight }; };
  if ('ResizeObserver' in window) new ResizeObserver(function () { lage = null; }).observe(document.getElementById('dashboard') || document.body);
  addEventListener('resize', function () { lage = null; });
  var treib = function () {
    tk = 0;
    if (innerWidth < 900 || ruhig) { st.forEach(function (el) { el.style.translate = ''; }); return; }
    if (!lage) miss();
    var r = { top: lage.top - scrollY, height: lage.h }, d = Math.max(-innerHeight * 0.6, Math.min(innerHeight * 0.6, r.top + r.height / 2 - innerHeight / 2));
    st.forEach(function (el) { el.style.translate = '0 ' + (d * (F[el.getAttribute('data-ebene')] || 0)).toFixed(1) + 'px'; });
  };
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { an = es[0].isIntersecting; if (an) treib(); }, { rootMargin: '200px 0px' }).observe(b);
  else an = true;
  addEventListener('scroll', function () { if (an && !tk) tk = requestAnimationFrame(treib); }, { passive: true });
  addEventListener('resize', treib); if (!('IntersectionObserver' in window)) treib();
})();
(function () {
  'use strict';
  var rail = document.querySelector('.dx-lspalte .dx-rail'); if (!rail) return;
  var SPEICHER = 'cg-leiste' , R = document.documentElement, zu = false, uhr = 0;
  var start = !rail.querySelector('[data-dx-klapp]');
  try { zu = localStorage.getItem(SPEICHER) === 'zu'; } catch (e) {}
  try {
    var Q = new URLSearchParams(location.search);
    if (Q.get('leiste') === 'zu') {
      zu = true; if (!start) try { localStorage.setItem(SPEICHER, 'zu'); } catch (e) {}
      Q.delete('leiste'); var q = Q.toString();
      history.replaceState(history.state, '', location.pathname + (q ? '?' + q : '') + location.hash);
    }
  } catch (e) {}
  if (!start) {
    R.classList.toggle('dx-leiste-zu', zu); R.classList.toggle('dx-leiste-schmal', zu);
    requestAnimationFrame(function () { requestAnimationFrame(function () { R.classList.add('dx-leiste-weich'); }); });
  }
  var wege = function () {
    [].forEach.call(document.querySelectorAll('.dx-rail [data-dx-weg], .hz-z a[data-taste]'), function (a) {
      if (!a.hasAttribute('data-dx-href')) a.setAttribute('data-dx-href', a.getAttribute('href') || '');
      var h = a.getAttribute('data-dx-href'); if (!h || h.charAt(0) === '#') return;
      a.setAttribute('href', h + (zu ? (h.indexOf('?') < 0 ? '?' : '&') + 'leiste=zu' : ''));
    });
    [].forEach.call(document.querySelectorAll('[data-dx-klapp]'), function (b) {
      b.textContent = zu ? '›' : '‹';
      b.setAttribute('aria-expanded', String(!zu));
      b.setAttribute('aria-label', zu ? 'Open the sidebar' : 'Collapse the sidebar');
      b.title = zu ? 'Open the sidebar' : 'Collapse the sidebar';
    });
  };
  wege();
  if (start) return;
  var klappe = function () {
    zu = !zu;
    try { localStorage.setItem(SPEICHER, zu ? 'zu' : 'auf'); } catch (e) {}
    clearTimeout(uhr);
    R.classList.toggle('dx-leiste-zu', zu);
    if (zu) R.classList.add('dx-leiste-schmal');
    uhr = setTimeout(function () {
      if (!zu) R.classList.remove('dx-leiste-schmal');
      dispatchEvent(new Event('resize'));
    }, 260);
    wege();
  };
  [].forEach.call(document.querySelectorAll('[data-dx-klapp]'), function (b) { b.addEventListener('click', klappe); });
  addEventListener('keydown', function (e) {
    if (e.key !== '[' || e.metaKey || e.ctrlKey || innerWidth < 1200) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '') || (e.target && e.target.isContentEditable) || document.querySelector('.rdg-karte')) return;
    e.preventDefault(); klappe();
  });
})();
(function () {
  var knoepfe = [].slice.call(document.querySelectorAll('.dx-rail .dx-r-ur[data-bereich]'));
  if (!knoepfe.length) return;
  var ziel = function (b) {
    var t = b.textContent.trim();
    return [].filter.call(document.querySelectorAll('#dashboard .dx-skopf h3'), function (h) { return h.textContent.trim() === t; }).map(function (h) { return h.closest('.dx-sek'); })[0];
  };
  var fahr = function (el) { if (!el) return; scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - 24), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  var markiere = function (b) { knoepfe.forEach(function (k) { var an = k === b; k.classList.toggle('dx-an', an); if (an) k.setAttribute('aria-current', 'true'); else k.removeAttribute('aria-current'); }); };
  knoepfe.forEach(function (b) { b.addEventListener('click', function () { markiere(b); gewaehlt = b; fahr(ziel(b)); }); });
  var oben = document.querySelector('.dx-rail [data-bereich-oben]'), lade = document.getElementById('dx-bereiche');
  if (oben && lade) oben.addEventListener('click', function (e) {
    e.preventDefault();
    var auf = !lade.classList.contains('dx-lade-offen'), voll = lade.scrollHeight;
    lade.style.height = (auf ? 0 : voll) + 'px'; getComputedStyle(lade).opacity;
    lade.classList.toggle('dx-lade-offen', auf); lade.style.height = (auf ? voll : 0) + 'px';
    clearTimeout(lade._u); lade._u = setTimeout(function () { if (auf) lade.style.height = ''; }, 480);
    oben.setAttribute('aria-expanded', auf ? 'true' : 'false');
    knoepfe.forEach(function (k) { k.tabIndex = auf ? 0 : -1; });
  });
  var still = 0;
  var ziele = knoepfe.map(ziel), lagen = null, gewaehlt;
  var messe = function () { lagen = ziele.map(function (s) { if (!s) return null; var y = 0; for (var x = s; x; x = x.offsetParent) y += x.offsetTop; return y; }); };
  if ('ResizeObserver' in window) new ResizeObserver(function () { lagen = null; }).observe(document.getElementById('dashboard') || document.body);
  addEventListener('resize', function () { lagen = null; });
  var folge = function () {
    still = 0;
    if (!lagen) messe();
    var mitte = scrollY + innerHeight * 0.35, wahl = null;
    knoepfe.forEach(function (b, i) { if (lagen[i] != null && lagen[i] <= mitte) wahl = b; });
    wahl = wahl || knoepfe[0]; if (wahl !== gewaehlt) { gewaehlt = wahl; markiere(wahl); }
  };
  addEventListener('scroll', function () { if (!still) still = requestAnimationFrame(folge); }, { passive: true });
  folge();
})();
(function () {
  'use strict';
  var pt = [].slice.call(document.querySelectorAll('.dx-lx-pt')); if (!pt.length || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('dx-ruht', !e.isIntersecting); }); });
  pt.forEach(function (p) { p.classList.add('dx-ruht'); io.observe(p); });
})();
(function () {
  'use strict';
  var r = document.querySelector('.dx-root'), o = document.querySelector('.dx-oben2'); if (!r || !o) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window) || !window.Wiederkehr) return;
  var rail = o.querySelector('.dx-rail');
  if (rail) {
    [].slice.call(rail.querySelectorAll('nav a, .dx-rhaus span, .dx-rfuss > a, .dx-rfuss > .dx-r-hoch')).forEach(function (a, i) { a.style.setProperty('--ar', i); });
    [].slice.call(rail.querySelectorAll('.dx-ico path, .dx-ico circle, .dx-ico rect')).forEach(function (e) { e.setAttribute('pathLength', '1'); });
  }
  [].slice.call(o.querySelectorAll('.dx-f5k')).forEach(function (k, i) { k.style.setProperty('--ak', i); });
  r.classList.add('dx-auf');
  var sicht = false, frei = r.classList.contains('dx-los');
  var spiel = function () { if (sicht && frei) o.classList.add('dx-auf-an'); };
  var zurueck = function () { window.dxZurueck(o, ['dx-auf-an']); };
  document.addEventListener('dx-vorhang-auf', function () { frei = true; if (o.classList.contains('dx-auf-an')) zurueck(); requestAnimationFrame(spiel); });
  document.addEventListener('dx-vorhang-zu', function () { frei = false; zurueck(); });
  Wiederkehr({ an: function () { sicht = true; if (!frei) frei = r.classList.contains('dx-los'); spiel(); }, aus: function () { sicht = false; zurueck(); } }).beobachte(o);
  requestAnimationFrame(function () { if (!frei && r.classList.contains('dx-los')) { frei = true; spiel(); } });
})();
window.DASH_BEREIT = true;
(function () {
  var o = document.querySelector('.dx-oben2'), k = o && o.querySelector('.dx-onl'); if (!k || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var drin = false;
  new IntersectionObserver(function (es) { drin = es[0].isIntersecting; if (drin) k.classList.remove('dx-onl-warte'); }, { threshold: 0 }).observe(k);
  var war = false;
  new MutationObserver(function () { var an = o.classList.contains('dx-auf-an'); if (an && !war && !drin) k.classList.add('dx-onl-warte'); if (!an) k.classList.remove('dx-onl-warte'); war = an; }).observe(o, { attributes: true, attributeFilter: ['class'] });
})();
