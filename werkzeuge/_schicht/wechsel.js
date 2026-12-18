/* Wechsel zwischen den Werkzeugen, eine Schicht für alle neun (Tor 9790, Robert 05.12.2026, 23:43).
   - Der alte Inhalt bleibt ganz sichtbar, bis das neue Werkzeug bereit ist (Kopf, Text, Fotos im ersten Bild).
   - Das nächste Werkzeug wird beim Zeigen auf seinen Eintrag vorgeladen (Seite, Stile, Skripte, Fotos).
   - Seitenübergang (@view-transition): die Seitenleiste steht, der Inhalt gleitet je nach Richtung.
   - In der Seitenleiste gleitet das Gold als ein Stück vom alten Eintrag zum neuen, die Einträge rücken nach,
     das alte Untermenü klappt zu (Stück im Übergang), das neue auf (auf der neuen Seite selbst), alles in 640 ms.
     Gold, Einträge und neues Untermenü bewegen sich auf der neuen Seite selbst: baut ein Werkzeug seine Leiste
     währenddessen neu, setzt die Bewegung an den neuen Knoten an derselben Stelle fort, nichts bricht ab.
   - Kein Werkzeug behält eigenen Wechsel-Code: Klicks auf ein anderes Werkzeug übernimmt diese Schicht.
   Wird als erstes Skript im <head> eingefügt (Tor), damit «pagereveal» vor dem ersten Bild greift. */
(function () {
  if (window.__nlSchicht) return; window.__nlSchicht = 1;
  var REIHE = ['bureau', 'carte', 'reception', 'livre', 'markenbuch-editor', 'sticker', 'imprimerie', 'registre', 'maison'];
  var KEY = 'catgun-schicht', html = document.documentElement;
  /* Ein Prüfserver kann auf einem freien Port laufen. Bei Tor und Worker weicht ihr Port von dem der Antwort ab. */
  var nav = performance.getEntriesByType('navigation')[0];
  window.SCH_DIREKT = !!(nav && nav.serverTiming && nav.serverTiming.some(function (t) { return t.name === 'catgun-tool' && t.description === location.port; }));
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function werk(u) { try { var m = /\/_werkzeuge\/([a-z-]+)(\/|$)/.exec(new URL(u, location.href).pathname); return m && REIHE.indexOf(m[1]) > -1 ? m[1] : null; } catch (e) { return null; } }
  var hier = werk(location.href);
  if (!hier) return;
  /* gemeinsam-F50 (09.12.2026): die Herkunft für «Back to …» hält die Schicht an einer Stelle für alle Werkzeuge. Kommt ?von=<Werkzeug> mit, merkt sie es im
     Eintrag des Verlaufs (history.state.nlVon); fehlt ?von später auf demselben Eintrag (Zurück oder Vor im Browser, Neuladen, nachdem das Werkzeug ?von aus der
     Adresse genommen hat), setzt sie ?von wieder ein, bevor das Werkzeug liest. So zeigt jedes Werkzeug den Knopf auch nach «Zurück», ohne eigenen Speicher. */
  try {
    var vU = new URL(location.href), vV = vU.searchParams.get('von'), vS = history.state;
    if (vV) history.replaceState(Object.assign({}, vS && typeof vS === 'object' ? vS : {}, { nlVon: vV }), '', location.href);
    else if (vS && typeof vS === 'object' && typeof vS.nlVon === 'string' && /^[a-z-]{2,30}$/.test(vS.nlVon)) { vU.searchParams.set('von', vS.nlVon); history.replaceState(vS, '', vU.href); }
  } catch (x) {}
  /* Neue Einträge im selben Werkzeug (Ansichten, #hash) tragen die Herkunft weiter, auch wenn das Werkzeug null übergibt */
  try {
    var vMerk = (function () { var st = history.state; return st && typeof st === 'object' && typeof st.nlVon === 'string' ? st.nlVon : null; })();
    if (vMerk) ['pushState', 'replaceState'].forEach(function (fn) { var o = history[fn]; history[fn] = function (st, t, u) {
      if (st == null || (typeof st === 'object' && Object.getPrototypeOf(st) === Object.prototype && !('nlVon' in st))) st = Object.assign({}, st || {}, { nlVon: vMerk });
      return o.call(history, st, t, u); }; });
  } catch (x) {}
  /* bureau-N08 (09.12.2026, Nachprüfung a9ea3600): wechsel.css steht als letzter Stil im <head>. Rechnet ein Werkzeug den Stil schon vorher (Menus: Skripte im <head> messen die Leiste),
     findet Chromium in dem Moment kein @view-transition und bricht den ankommenden Übergang ab («ViewTransition opt-in disabled», vor «pagereveal»). Die Zusage steht darum
     schon hier, im ersten Skript, gleich wie in wechsel.css (bei weniger Bewegung aus). */
  /* gemeinsam-F04, Entscheidung Robert 09.12.2026 («Beides umbauen»): in Safari und jedem anderen Browser mit WebKit (auch Chrome auf dem iPhone) gibt es beim Werkzeugwechsel
     keinen weichen Seitenübergang, die neue Seite erscheint sofort (WebKit zeichnete Standbild und Abräumen der Übergangs-Bilder in Bildern über 50 ms). Chrome, Edge und
     Firefox bleiben wie bisher. Die Zusage @view-transition kommt darum nur noch aus diesem Skript, nicht mehr aus wechsel.css. */
  var WEBKIT = /AppleWebKit\//.test(navigator.userAgent) && !/(Chrome|Chromium|Edg|OPR)\//.test(navigator.userAgent);
  if (WEBKIT) html.classList.add('sch-webkit');
  /* Robert 14.12.2026 («abgehackt … erscheint einfach», dann «muss noch smoother sein», für TIDE, KINILAW und Cat & Gun gleich): Werkzeugwechsel in WebKit ohne Seitenübergang.
     Beim Klick blendet der alte Inhalt in 0,18 s ganz aus, erst dann lädt die neue Seite (kein Schnitt mitten im Ausblenden). Auf der neuen Seite wartet der Inhalt
     unsichtbar, bis das Werkzeug fertig aufgebaut ist (Zeichen des Werkzeugs oder load; ohne Zeichen 0,9 s), und kommt dann ins Bild: nur Deckkraft und 14 px Weg, beides auf
     der Grafikebene. Hat der Inhalt ein Stück mit position:fixed (Visitors: untere Leiste), bleibt es bei der Deckkraft, sonst stünde das Stück während der Bewegung
     an der falschen Stelle. Die Seitenleiste gleitet auf der neuen Seite selbst (siehe «WebKit: Leiste» weiter unten). */
  var WK_ZIELE = '#haupt, #ws-mitte, #start > .ms-kopf, #start > .ms-haupt, main > .dx-root';
  /* Seit 14.12.2026 wartet und kommt der Inhalt in jedem Browser so, auch in Chrome und Edge: dort blendete der Seitenübergang den neuen Inhalt ein, solange das Werkzeug
     ihn noch selbst verbarg (html.auftakt), und der Inhalt sprang danach ins Bild. Der Seitenübergang macht dort weiter das Ausblenden des alten Inhalts und die Seitenleiste.
     Nicht beim Neuladen der Seite (dort steht sie wie beim direkten Aufruf). */
  var wkNeuLaden = false, wkZurueck = false;   /* Zurück-Taste: document.referrer nennt dann nicht die Seite, von der man kommt, die Seitenleiste bleibt deshalb stehen */
  try { var wkNav = performance.getEntriesByType('navigation')[0]; wkNeuLaden = !!wkNav && wkNav.type === 'reload'; wkZurueck = !!wkNav && wkNav.type === 'back_forward'; } catch (x) {}
  if (!still && !wkNeuLaden) try {
    var wkHer = werk(document.referrer || '');
    if (wkHer && wkHer !== hier) {
      html.classList.add('sch-wk-vor', 'nl-vt');   /* nl-vt: reception startet sonst seine eigene Ankunft (nl-ankommen) neu, sobald sch-wk-ein wegfällt, und der Inhalt blinkt in Safari nach (in Chrome setzt reception nl-vt selbst bei pagereveal) */
      if (hier === 'maison' || (wkHer === 'maison' && !wkZurueck)) html.classList.add('sch-wk-ganz');   /* ins Control panel und aus ihm: die Seitenleiste blendet mit */
      var wkLos = false, wkT1 = performance.now();
      var wkAb = function () { html.classList.remove('sch-wk-ein', 'sch-wk-vor', 'sch-wk-still', 'sch-wk-ganz'); };
      var wkFest = function () {   /* ein festes Stück im Inhalt? dann ohne Verschiebung */
        try { var z = document.querySelectorAll(WK_ZIELE); for (var i = 0; i < z.length; i++) { var k = z[i].getElementsByTagName('*'); if (k.length > 7000) return true;
          for (var j = 0; j < k.length; j++) if (getComputedStyle(k[j]).position === 'fixed') return true; } } catch (x) { return true; } return false; };
      var wkStart = function (grund) { if (wkLos) return; wkLos = true; window.__schWk = Math.round(performance.now() - wkT1) + ' ' + grund;
        if (wkFest()) html.classList.add('sch-wk-still');
        requestAnimationFrame(function () { html.classList.add('sch-wk-ein'); html.classList.remove('sch-wk-vor'); setTimeout(wkAb, 1250); }); };
      /* bereit: das Werkzeug hält seinen Inhalt nicht mehr selbst zurück (html.auftakt, Sticker: html.sk-kommt) und meldet sich fertig (auftakt-da, sk-da) oder die Seite
         ist geladen; ohne Meldung nach 0,9 s, in jedem Fall nach 2,5 s */
      /* Edit website (html.ws-js) verbirgt seinen Inhalt bis body.ws-bereit; html.auftakt steht dort 2,5 s lang und verbirgt nichts, zählt dort also nicht.
         Solange das Werkzeug den Inhalt selbst verbirgt, ist ohnehin nichts zu sehen: gewartet wird dann bis 4,5 s, damit der Inhalt auch bei einem langsamen
         Werkzeug weich kommt und nicht hineinspringt. */
      var wkPruef = function () { if (wkLos) return; var C = html.classList, t = performance.now() - wkT1, B = document.body, ws = C.contains('ws-js'), wsDa = !!B && B.classList.contains('ws-bereit');
        var wartet = C.contains('sk-kommt') || (ws ? !wsDa : C.contains('auftakt'));
        if (!wartet && B && (C.contains('auftakt-da') || C.contains('sk-da') || wsDa || document.readyState === 'complete' || t > 900)) wkStart('bereit');
        else if (t > 4500) wkStart('frist'); else setTimeout(wkPruef, 16); };
      wkPruef();
      setTimeout(function () { if (!html.classList.contains('sch-wk-ein')) wkAb(); }, 6000);   /* Sicherung: nie länger verborgen */
    }
  } catch (x) { html.classList.remove('sch-wk-vor'); }
  addEventListener('pageshow', function (e) { if (e.persisted) html.classList.remove('sch-wk-raus', 'sch-wk-ein', 'sch-wk-vor', 'sch-wk-still', 'sch-wk-ganz'); });
  if (!WEBKIT) try { var optin = document.createElement('style'); optin.setAttribute('data-sch-optin', ''); optin.textContent = '@view-transition { navigation: auto; } @media (prefers-reduced-motion: reduce) { @view-transition { navigation: none; } }'; (document.head || html).appendChild(optin); } catch (x) {}
  /* Prüfmodus für den Safari-Check (nur mit ?schprobe=werkzeug,werkzeug,… in der Adresse): klickt nach dem Laden selbst den nächsten Eintrag der Leiste */
  try {
    var pq = new URLSearchParams(location.search).get('schprobe'); if (pq) sessionStorage.setItem('sch-probe', pq);
    var pl = (sessionStorage.getItem('sch-probe') || '').split(',').filter(Boolean), pan = sessionStorage.getItem('sch-probe-an') === '1'; if (pq) sessionStorage.setItem('sch-probe-an', '1');
    if (pq || pan) document.write('<script src="/kinilaw-werkbank/werkzeuge/_schicht/probe.js"><\/script>');
    if (pl.length) addEventListener('load', function () { setTimeout(function klick() {
      if (sessionStorage.getItem('__ueVon') && !(window.__ueE && window.__ueE.gesichert) && (klick.n = (klick.n || 0) + 1) < 60) return setTimeout(klick, 200);   /* erst die Messung dieser Ankunft sichern */
      var z = pl.shift(); sessionStorage.setItem('sch-probe', pl.join(','));
      if (window.__schProbeVor) window.__schProbeVor(hier, z);
      var a = [].slice.call(document.querySelectorAll('a[href]')).filter(function (x) { var r = x.getBoundingClientRect(); return werk(x.href) === z && istWerkzeug(x) && r.width > 150 && r.left < innerWidth * 0.5; })[0];
      if (a) a.click();
    }, 2200); });
  } catch (x) {}

  var ANIM = Element.prototype.animate;
  /* gemeinsam-F29 (09.12.2026): wechsel.css nennt die Stellen, an denen ein Werkzeug einen eigenen view-transition-name vergibt (statt einer Regel für jeden Knoten).
     Vergibt ein Werkzeug später an einer weiteren Stelle einen Namen, findet ihn diese Suche in seinen Stilen (einmal, in einer ruhigen Zeit nach dem Laden) und setzt
     dieselbe Regel für sie; die Fundstellen merkt sich die Sitzung je Werkzeug, damit sie bei der nächsten Ankunft ab dem ersten Bild gelten. */
  var VTFEST = ['#ws-rand', '#ws-leiste', '.dx-rail', '.nl-bg', '.nl-rail', '.ms-leiste'], vtStil = null;
  function vtRegel(liste) {
    liste = liste.filter(function (x) { try { document.createDocumentFragment().querySelector(x); return true; } catch (e) { return false; } });
    if (!liste.length) return;
    if (!vtStil) { vtStil = document.createElement('style'); vtStil.setAttribute('data-sch-vtn', ''); (document.head || html).appendChild(vtStil); }
    vtStil.textContent = 'html.sch-vt :is(' + liste.join(', ') + ') { view-transition-name: none !important; }';
  }
  function vtNamen() {
    var fund = [];
    function durch(regeln) {
      for (var i = 0; i < regeln.length; i++) { var r = regeln[i];
        if (r.style && r.selectorText) { var n = r.style.getPropertyValue('view-transition-name'); if (n && n !== 'none' && n.indexOf('sch-') !== 0) r.selectorText.split(',').forEach(function (x) { x = x.trim(); if (x && !/::/.test(x) && !VTFEST.some(function (f) { return x.slice(-f.length) === f; }) && fund.indexOf(x) < 0) fund.push(x); }); }
        if (r.cssRules && r.cssRules.length) durch(r.cssRules); }
    }
    for (var k = 0; k < document.styleSheets.length; k++) { try { durch(document.styleSheets[k].cssRules); } catch (e) {} }
    try { if (fund.length) sessionStorage.setItem('sch-vtn-' + hier, JSON.stringify(fund)); else sessionStorage.removeItem('sch-vtn-' + hier); } catch (e) {}
    window.__schVtn = fund; vtRegel(fund);
  }
  try { var vtAlt = JSON.parse(sessionStorage.getItem('sch-vtn-' + hier) || '[]'); if (vtAlt.length) vtRegel(vtAlt); } catch (x) {}
  /* sticker-F31 (09.12.2026): Safari zeigt beim ersten Besuch eines Werkzeugs die Leiste ohne Wortmarke (noch nicht geladen, 0 px hoch, alle Einträge 71 px höher)
     und springt im nächsten Bild. Jedes Werkzeug lädt die Wortmarke von seinem eigenen Pfad; nach dem Laden holt jede Seite darum die Wortmarken der anderen Werkzeuge
     in den Speicher des Browsers (8 × 7 KB), dann steht sie beim Wechsel ab dem ersten Bild */
  /* sticker-F31 Nachprüfung (09.12.2026): beim ersten Besuch eines Werkzeugs malte Safari die Wortmarke der Leiste erst nach rund 80 ms (Bild noch nicht geladen,
     auch als data:-Bild im Stil nicht im ersten Bild). In WebKit steht darum, solange das <img> der Wortmarke lädt, an seiner Stelle dieselbe Wortmarke als SVG im HTML
     (gleiche Klasse, gleiche Breite und Anzeige wie das <img>); ist das Bild geladen, kommt das <img> zurück. Gesucht wird nur in neu eingesetzten Knoten, bis 3 s nach dem Laden */
  /* sticker-F31 Nachprüfung 3 (09.12.2026): beim ersten Besuch kam die eigene Unterliste in der Leiste (Website, Menus, Guests, Brand book, Stickers) erst nach
     50–200 ms, die Einträge darunter sprangen bis 205 px. Bis die echte Unterliste da ist, steht an ihrer Stelle ein Gerüst mit derselben Zeilenzahl und demselben Aufbau
     (unsichtbar). Die Zahl der Unterpunkte ist je Werkzeug fest (Menus: Overview, die drei Karten, Versions); kennt die Sitzung die echte Zahl schon, gilt sie. */
  /* gemeinsam-F04 Teil 2 (09.12.2026, Freigabe des Oberchats: «nimm die Bewegung dort heraus; das Aussehen im Stillstand bleibt gleich»): in Safari/WebKit
     rechnet jedes Werkzeug in den ersten Bildern nach dem Wechsel seinen Aufbau (Bilder von 50 bis 90 ms), genau dann liefen seine Auftritte (1,3 s) und ruckten.
     Kommt die Seite aus einem anderen Werkzeug, stehen Auftritte und Übergänge, die in den ersten 600 ms beginnen, sofort an ihrem Ende; Endlos-Bewegungen (Glanz, Schweben) halten so lange an und laufen danach weiter */
  if (WEBKIT && hier && document.getAnimations) try {
    var wkVon = werk(document.referrer || '');
    if (wkVon && wkVon !== hier) {
      var wkT0 = performance.now(), wkAus = false;
      /* Hängen (Robert 09.12.2026, 23:11): die Regel gilt nur für die Ankunft. Mit dem ersten Klick oder Tastendruck endet sie sofort (ein Kapitelwechsel
         spielt seine Auftritte voll), und nach 700 ms laufen angehaltene Endlos-Bewegungen auch dann weiter, wenn der Browser keine Bilder schickt. */
      var wkEnde = function () { if (wkAus) return; wkAus = true; wkT0 = -1e9; try { wkFertig(); } catch (x) {} };
      ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) { addEventListener(t, wkEnde, { capture: true, passive: true, once: true }); });
      setTimeout(wkEnde, 700);
      var wkFertig = function () {
        if (wkAus && wkT0 > 0) return;
        var spaet = performance.now() - wkT0 >= 600;
        try { document.getAnimations().forEach(function (a) { if (a.animationName && a.animationName.indexOf('sch-wk') === 0) return;
          if (ankunft && a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('aside')) return;   /* 14.12.2026: die Seitenleiste gleitet */
          var t = a.effect && a.effect.getTiming && a.effect.getTiming(); if (!t) return;
          if (isFinite(t.iterations)) { if (!spaet && a.playState !== 'finished') try { a.finish(); } catch (x) {} }
          else if (!spaet) { if (a.playState === 'running') { try { a.pause(); a.__wkHalt = 1; } catch (x) {} } }
          else if (a.__wkHalt) { a.__wkHalt = 0; try { a.play(); } catch (x) {} } }); } catch (x) {}
        if (!spaet) requestAnimationFrame(wkFertig); else wkAus = true;
      };
      requestAnimationFrame(wkFertig);
    }
  } catch (x) {}
  /* sticker-F31: die Zahl der Zeilen im Gerüst kommt aus dem Kleid (WO_HAUS.unterzahl, geschrieben von oberflaeche/kleid/unterzahl.py aus dem Stand der
     Werkzeuge: Menus und Edit website melden ihre Zahl beim Lesen ihres Stands, die festen Listen werden aus den Dateien gezählt). Der Merker im Tab
     gilt nur, wenn das Kleid keine Zahl hat. Ohne Zahl kein Gerüst. */
  var unZahl = function () {
    var w = window.WO_HAUS && window.WO_HAUS.unterzahl, n = w ? +w[hier] : 0;
    if (!(n > 0 && n < 20)) try { n = +sessionStorage.getItem('sch-unter-' + hier); } catch (x) { n = 0; }
    return n > 0 && n < 20 ? n : 0;
  };
  if (hier && window.MutationObserver) try {
    var unN = 0, unEcht = false;
    var unPruef = function () {
      if (unEcht) return;
      if (!unN) { unN = unZahl(); if (!unN && document.body) { unEcht = true; unMo.disconnect(); return; } }   // Kleid steht im Kopf: mit dem Körper ist es da
      var navs = document.querySelectorAll('.dx-rail nav, #rand nav, .wo-rand nav');
      for (var i = 0; i < navs.length; i++) {
        var nav = navs[i], echt = nav.querySelector('.r-unter:not(.sch-geruest)'), g = nav.querySelector(':scope > .sch-geruest');
        if (echt) { if (g) g.remove(); unEcht = true; try { sessionStorage.setItem('sch-unter-' + hier, String(echt.querySelectorAll('li').length || unN)); } catch (x) {} continue; }
        if (g || !unN) continue;
        var eig = [].filter.call(nav.querySelectorAll(':scope > a[href]'), function (x) { return werk(x.href) === hier; })[0];
        if (!eig) continue;
        var ul = document.createElement('ul'); ul.className = 'r-unter sch-geruest'; ul.setAttribute('aria-hidden', 'true');
        var li = ''; for (var j = 0; j < unN; j++) li += '<li><button type="button" class="r-ur" tabindex="-1"> </button></li>';
        ul.innerHTML = li; eig.parentNode.insertBefore(ul, eig.nextSibling);
      }
    };
    var unMo = new MutationObserver(unPruef);
    unMo.observe(html, { childList: true, subtree: true });
    addEventListener('load', function () { setTimeout(function () { unMo.disconnect(); if (!unEcht) [].forEach.call(document.querySelectorAll('.sch-geruest'), function (g) { g.remove(); }); }, 3000); });
  } catch (x) {}
  if (WEBKIT && window.MutationObserver) try {
    var WM = '<g transform="translate(0 0) scale(1)"><g transform="translate(-262 -273) scale(0.333333) translate(0 2193) scale(0.1 -0.1)" fill="#F9F4EA" fill-rule="evenodd"><path d="M7871 13704 l-21 -27 2 -2339 c3 -2303 3 -2340 22 -2354 17 -12 111 -14 575 -14 597 0 624 2 751 53 144 59 231 131 363 303 368 483 994 1058 1622 1491 232 160 543 351 790 486 50 27 95 53 100 57 6 4 108 62 228 129 238 133 663 347 796 402 74 30 89 41 130 93 280 355 756 796 1306 1210 239 180 310 228 581 390 89 52 164 102 167 110 14 36 -5 37 -775 33 -723 -4 -758 -5 -868 -25 -326 -62 -573 -149 -865 -304 -342 -182 -533 -301 -975 -605 -237 -163 -637 -466 -860 -650 -421 -347 -629 -525 -815 -698 -373 -343 -452 -416 -527 -478 -44 -37 -85 -66 -92 -64 -8 3 -12 375 -16 1401 -5 1369 -5 1398 -24 1412 -17 12 -142 14 -797 14 l-778 0 -20 -26z M12850 11371 c-47 -26 -123 -72 -170 -103 -136 -88 -257 -160 -545 -326 -300 -172 -464 -276 -729 -461 -198 -139 -263 -192 -253 -208 4 -5 57 -12 119 -15 89 -4 135 -12 213 -37 118 -37 185 -73 297 -161 85 -67 542 -456 636 -541 102 -93 311 -258 376 -298 231 -142 430 -208 731 -242 131 -15 1743 -15 1758 0 7 7 6 16 -4 29 -19 26 -271 251 -389 347 -52 42 -189 159 -304 259 -115 99 -297 257 -405 350 -274 236 -434 375 -592 512 -75 66 -213 185 -305 265 -178 154 -243 218 -267 266 -30 57 -48 151 -54 281 -4 86 -10 132 -17 132 -6 -1 -49 -22 -96 -49z M15900 13710 c-20 -20 -20 -33 -20 -2363 0 -2276 1 -2344 19 -2361 17 -15 80 -17 802 -16 772 0 784 1 804 20 20 20 20 31 23 2357 2 2083 0 2339 -13 2360 l-15 23 -790 0 c-777 0 -790 0 -810 -20z M18436 13712 c-15 -18 -16 -189 -16 -2362 0 -2163 1 -2345 17 -2362 15 -17 54 -18 795 -18 765 0 778 0 798 20 20 20 20 33 20 1594 0 866 3 1581 6 1590 3 9 12 16 20 16 7 0 83 -66 167 -147 176 -169 473 -448 680 -638 78 -71 207 -193 287 -270 80 -77 222 -210 315 -295 93 -85 192 -177 220 -205 27 -27 187 -178 355 -335 167 -157 459 -433 648 -615 384 -369 499 -475 557 -515 80 -55 213 -120 320 -157 l110 -38 726 -3 725 -3 20 22 c19 21 19 60 20 2356 0 2269 0 2336 -19 2359 l-18 24 -770 0 c-756 0 -769 0 -789 -20 -20 -20 -20 -33 -20 -1585 0 -1430 -1 -1565 -16 -1565 -14 0 -327 303 -1214 1175 -366 361 -999 976 -1130 1100 -402 378 -791 646 -1148 789 -261 105 -271 106 -1022 106 -596 0 -628 -1 -644 -18z M26305 13708 c-14 -21 -15 -252 -15 -2353 0 -1844 3 -2335 13 -2355 l13 -25 785 -3 786 -2 19 21 c19 21 19 74 22 2355 l2 2335 -24 24 -25 25 -780 0 -780 0 -16 -22z M28907 13712 c-16 -17 -17 -196 -17 -2364 0 -2318 0 -2345 20 -2363 18 -17 134 -17 2457 -16 2402 2 2439 2 2498 21 64 22 164 90 203 140 34 43 215 370 327 590 52 102 115 219 140 260 81 136 81 135 61 164 l-16 26 -2014 0 c-1827 0 -2014 1 -2020 16 -3 9 -6 800 -6 1758 0 1560 -2 1744 -16 1764 l-15 22 -793 0 c-755 0 -794 -1 -809 -18z M38265 13715 c-205 -38 -306 -113 -477 -354 -193 -273 -1214 -1642 -1899 -2546 -25 -33 -90 -121 -145 -195 -54 -73 -187 -251 -295 -395 -261 -347 -376 -502 -602 -805 -105 -140 -217 -290 -249 -333 -58 -78 -67 -100 -47 -113 6 -3 415 -6 908 -5 l896 2 35 28 c34 28 73 83 320 457 139 210 198 279 315 366 131 98 286 166 485 211 94 21 106 22 1310 25 895 3 1239 0 1305 -8 99 -13 217 -53 304 -101 129 -72 138 -83 337 -382 103 -155 223 -338 267 -407 88 -140 111 -168 147 -182 29 -11 1753 -15 1788 -4 31 10 27 33 -16 96 -21 30 -85 123 -142 205 -57 83 -136 195 -177 250 -40 55 -203 282 -361 505 -159 223 -337 473 -397 555 -274 380 -470 652 -703 980 -78 110 -178 248 -336 465 -46 63 -105 147 -132 185 -56 83 -197 277 -419 580 -162 221 -319 441 -429 603 -80 116 -194 229 -271 266 -133 65 -146 66 -725 65 -385 -1 -544 -4 -595 -14z m638 -1340 c37 -55 136 -203 220 -330 84 -126 261 -392 393 -590 224 -334 489 -739 543 -828 44 -73 152 -67 -1269 -67 -1053 0 -1282 2 -1286 13 -2 8 51 96 119 198 231 345 571 847 700 1034 26 39 105 154 175 256 235 344 295 422 321 417 9 -2 47 -48 84 -103z M46835 13734 c-161 -17 -340 -90 -443 -180 -76 -67 -111 -124 -282 -459 -84 -165 -156 -304 -160 -310 -4 -5 -85 -163 -180 -350 -95 -187 -203 -398 -240 -470 -37 -71 -105 -202 -150 -290 -45 -88 -111 -214 -145 -280 -35 -66 -131 -255 -214 -420 -84 -165 -159 -306 -168 -312 -12 -9 -20 -10 -29 -2 -15 12 -763 1506 -1202 2399 -156 316 -288 586 -295 599 -7 13 -25 33 -40 45 -28 21 -33 21 -864 24 -772 2 -837 1 -855 -15 -21 -19 -17 -39 20 -97 13 -22 64 -116 111 -210 89 -174 225 -434 388 -741 50 -93 102 -192 115 -220 50 -102 482 -954 533 -1050 83 -158 861 -1710 958 -1911 77 -162 95 -190 158 -258 170 -182 385 -269 732 -297 322 -25 639 31 833 147 133 80 251 196 301 296 12 24 96 193 188 377 91 183 190 379 219 435 29 55 140 272 246 481 106 209 247 484 313 610 66 127 155 296 196 377 42 81 86 159 97 174 l20 28 21 -30 c24 -33 421 -784 688 -1299 43 -82 100 -192 127 -243 111 -208 235 -450 349 -681 137 -278 157 -309 251 -403 162 -159 351 -232 684 -265 160 -15 183 -16 340 0 198 19 336 51 451 106 150 72 250 155 332 275 19 26 85 157 148 290 182 381 1034 2103 1585 3201 381 759 442 887 431 905 -9 13 -105 15 -842 18 -806 2 -833 2 -869 -17 -33 -18 -44 -35 -101 -158 -36 -76 -116 -243 -178 -372 -62 -129 -113 -236 -113 -237 0 -2 -66 -140 -146 -306 -80 -167 -201 -418 -269 -558 -68 -140 -161 -336 -208 -435 -47 -99 -107 -227 -135 -285 -140 -297 -346 -702 -359 -707 -24 -9 -40 15 -127 188 -142 282 -522 1021 -570 1109 -26 47 -77 146 -115 220 -38 74 -146 286 -241 470 -95 184 -224 436 -286 559 -130 256 -169 313 -262 382 -94 69 -174 106 -292 135 -64 15 -365 27 -455 18z"/></g></g>';
    var wmTausch = function (im) {
      return;   /* KINILAW 16.12.2026: Das Logo oben ist jetzt das K über dem Schriftzug (kopf-weiss.svg); der Platzhalter zeigte den Schriftzug ohne K und blieb in Safari klein stehen */
      if (im.__schWm || (im.complete && im.naturalWidth)) return; im.__schWm = 1;
      var c = getComputedStyle(im), w = parseFloat(c.width);
      if (c.display === 'none' || !(w > 0)) return;
      var sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      sv.setAttribute('viewBox', '0 0 1485 161'); sv.setAttribute('role', 'img'); sv.setAttribute('aria-label', im.getAttribute('alt') || 'KINILAW');
      if (im.getAttribute('class')) sv.setAttribute('class', im.getAttribute('class'));
      sv.innerHTML = WM; sv.style.cssText = 'display:' + c.display + ';width:' + w + 'px;height:auto;aspect-ratio:1485/161;margin:' + c.margin + ';opacity:' + c.opacity + ';flex:none';
      im.parentNode.replaceChild(sv, im);
      var zur = function () { if (sv.parentNode) sv.parentNode.replaceChild(im, sv); };
      if (im.decode) im.decode().then(zur, zur); else { im.addEventListener('load', zur); im.addEventListener('error', zur); }
      /* Robert 16.12.2026 («dieses Logo entsprechend gross … wenn ich zwischen den Kategorien wechsle»): Safari löste decode() nicht immer auf, der Platzhalter blieb
         in alter Grösse stehen. Jetzt kommt das echte Logo spätestens nach 1,2 s zurück, sofort, sobald die Seite seine Quelle ändert. */
      try { new MutationObserver(zur).observe(im, { attributes: true, attributeFilter: ['src'] }); } catch (x) {} setTimeout(zur, 1200);
    };
    var wmMo = new MutationObserver(function (rs) {
      for (var i = 0; i < rs.length; i++) for (var j = 0; j < rs[i].addedNodes.length; j++) {
        var n = rs[i].addedNodes[j]; if (n.nodeType !== 1) continue;
        if (n.tagName === 'IMG') { if (/\/wortmarke-weiss\.svg$/.test(n.getAttribute('src') || '')) wmTausch(n); }
        else if (n.querySelectorAll) { var l = n.querySelectorAll('img[src$="/wortmarke-weiss.svg"]'); for (var k = 0; k < l.length; k++) wmTausch(l[k]); }
      }
    });
    wmMo.observe(html, { childList: true, subtree: true });
    addEventListener('load', function () { setTimeout(function () { wmMo.disconnect(); }, 3000); });
  } catch (x) {}
  window.addEventListener('load', function () { setTimeout(function () { ['maison/img/d/z', 'bureau/dash', 'carte/look', 'reception/neu', 'markenbuch-editor/look/bild', 'sticker/look', 'imprimerie/haeuser/catgun/nacht', 'registre/look'].forEach(function (p) { try { var im = new Image(); im.src = '/kinilaw-werkbank/werkzeuge/_werkzeuge/' + p + '/wortmarke-weiss.svg'; } catch (x) {} }); }, 400); });
  window.addEventListener('load', function () { var f = function () { try { vtNamen(); } catch (x) {} }; if (window.requestIdleCallback) requestIdleCallback(f, { timeout: 4000 }); else setTimeout(f, 2500); });
  /* bureau-N08 (09.12.2026): überspringt Chromium den Seitenübergang schon vor «pagereveal» (Menus mit Marke, in beide Richtungen), hat die Seite den Übergang nie in der Hand
     und kann ihn nicht abfangen; die Ablehnung erschien als Seitenmeldung «Transition was skipped/aborted». Die Seite steht trotzdem; der Grund bleibt für die Prüfung in __schAbbruch */
  window.addEventListener('unhandledrejection', function (e) { var r = e.reason; if (r && (r.name === 'AbortError' || r.name === 'InvalidStateError') && /^Transition was (skipped|aborted)/.test(r.message || '')) { window.__schAbbruch = r.message; e.preventDefault(); } });
  /* ---------- Ankunft ---------- */
  var m = null;
  /* Die Marke gehört der Seite, für die sie geschrieben wurde: eine Zwischenseite (zweiter Klick, während die erste noch lädt) lässt sie liegen.
     Vorher löschte Menus die Marke fürs Control panel, das Control panel kam ohne Wechsel an und beide Seiten lagen übereinander (Robert 07.12.2026, 13:55) */
  try { m = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (!m || m.zu === hier || Date.now() - m.t > 8000) sessionStorage.removeItem(KEY); } catch (e) {}
  var ankunft = !still && m && m.zu === hier && Date.now() - m.t < 8000;
  var mLs = m && m.zu === hier && typeof m.ls === 'number' ? m.ls : 0;   /* Scrolllage der alten Leiste */
  /* gemeinsam-F41 (09.12.2026): Kennt der Browser den Übergang zwischen zwei Seiten nicht (Firefox 153: kein «pagereveal»), erscheint die neue Seite ohne Übergang,
     aber wie in Chrome und Safari sofort vollständig (eigene Auftritte gekürzt). Die Kürzung endet dort jetzt 0,4 s nach «load» statt immer erst nach 3,5 s,
     und die Klasse sch-vt bleibt nicht mehr für immer stehen (siehe unten bei «Rückfall ohne Übergang»). */
  var MITVT = 'onpagereveal' in window, kurzAnim = null;
  /* gemeinsam-F30 (09.12.2026): Element.prototype.animate ist nur während der Ankunft ersetzt; danach steht wieder die Funktion des Browsers dort (vorher blieb der Ersatz für immer). */
  function ankunftAus() { html.classList.remove('nl-ankunft'); if (kurzAnim && Element.prototype.animate === kurzAnim) Element.prototype.animate = ANIM; kurzAnim = null; }
  if (ankunft && !WEBKIT) {   /* WebKit (14.12.2026): Marke nur für die Seitenleiste, kein Seitenübergang */
    html.classList.remove('nl-runter', 'nl-hoch');
    html.classList.add('nl-ankunft', 'sch-vt', m.dir > 0 ? 'nl-runter' : 'nl-hoch');
    /* Eigene Auftritte im Inhalt spielen bei der Ankunft nicht (der Inhalt kommt als Ganzes mit dem Übergang). */
    var orig = ANIM;
    kurzAnim = Element.prototype.animate = function (k, o) {
      if (html.classList.contains('nl-ankunft') && this.closest && this.closest('main, #start, #haupt') && !(o && typeof o === 'object' && o.iterations === Infinity)) {
        o = (typeof o === 'number' || o == null) ? { duration: 1 } : Object.assign({}, o, { duration: 1, delay: 0, endDelay: 0 });
      }
      return orig.call(this, k, o);
    };
  }

  /* Endlose Bewegungen (Laufband, Puls, Schweben) zählen nicht zu den Auftritten: die Ankunftsregel in wechsel.css kürzt sie nicht
     (sonst läuft ein 60-s-Laufband in jedem Bild ganz durch und springt). Sie werden markiert, sobald es sie gibt. */
  function endlosEine(a) {
    var e = a.effect; if (!e || !e.target || !e.getTiming || e.getTiming().iterations !== Infinity) return;
    if (!e.target.hasAttribute('data-sch-lauf')) e.target.setAttribute('data-sch-lauf', '');
    /* WebKit behält die gekürzte Zeit einer schon laufenden Bewegung: eigene Dauer und Verzögerung aus dem Stil zurückgeben */
    if (a.animationName && e.getComputedTiming().duration < 50) {
      var cs = getComputedStyle(e.target, e.pseudoElement || null), n = cs.animationName.split(/,\s*/), i = n.indexOf(a.animationName);
      function ms(v) { v = (v || '').split(/,\s*/)[Math.max(0, i)] || '0s'; return /ms$/.test(v) ? parseFloat(v) : parseFloat(v) * 1000; }
      var d = ms(cs.animationDuration); if (d > 50) e.updateTiming({ duration: d, delay: ms(cs.animationDelay) });
    }
  }
  function endlosMarken() { try { document.getAnimations().forEach(endlosEine); } catch (x) {} }
  if (ankunft) {
    endlosMarken();
    /* Eine neue endlose Bewegung meldet sich selbst (Start, und gekürzt in jedem Bild eine Wiederholung): nur dieses Element wird geprüft */
    /* gemeinsam-F04 (09.12.2026): die Bewegungen werden nicht mehr bei jedem einzelnen Ereignis gelesen (jedes Lesen liess WebKit Stil und Layout der halb gebauten Seite rechnen:
       im Sticker editor 13 bis 36 ms je Ereignis, vier- bis fünfmal je Ankunft), sondern gesammelt einmal am Anfang des Bildes, noch vor dem Zeichnen. */
    var endlosWer = [], endlosPlan = 0;
    var endlosLauf = function () {
      endlosPlan = 0; var wer = endlosWer; endlosWer = [];
      if (!html.classList.contains('nl-ankunft')) return;
      wer.forEach(function (p) { var z = p[0]; if (!z.isConnected || z.hasAttribute('data-sch-lauf')) return;
        try { z.getAnimations({ subtree: true }).forEach(function (a) { if (a.effect && a.effect.target === z && a.animationName === p[1]) endlosEine(a); }); } catch (x) {} });
    };
    var endlosEv = function (ev) {
      if (!html.classList.contains('nl-ankunft')) { document.removeEventListener('animationstart', endlosEv, true); document.removeEventListener('animationiteration', endlosEv, true); return; }
      var z = ev.target; if (!z || !z.getAnimations || z.hasAttribute('data-sch-lauf')) return;
      endlosWer.push([z, ev.animationName]); if (!endlosPlan) { endlosPlan = 1; requestAnimationFrame(endlosLauf); }
    };
    document.addEventListener('animationstart', endlosEv, true); document.addEventListener('animationiteration', endlosEv, true);
    document.addEventListener('DOMContentLoaded', endlosMarken);
  }
  /* Die Seitenleiste nach Lage und Grösse. Hält ein Werkzeug die ganze Seite bis zu ihren Fotos verborgen (Sticker), zählt die Lage allein. */
  function leiste() {
    var c = leiste.c; if (c && c.isConnected && performance.now() - leiste.t < (leiste.gut ? 600 : 100)) return c;
    var best = null, ersatz = null;
    document.querySelectorAll('aside, nav, [class*="rail"], [class*="leiste"]').forEach(function (e) {
      if (best) return;
      var r = e.getBoundingClientRect(); if (!(r.left < innerWidth * 0.4 && r.width > 150 && r.width < 400 && r.height > 300)) return;
      /* auf breiten Bildschirmen steht die Seite mittig: die Leiste ist die linke Spalte mit der Werkzeugliste, nicht ein fester Abstand zum Rand */
      var n = 0; e.querySelectorAll('a[href]').forEach(function (a) { if (n < 4 && istWerkzeug(a)) n++; }); if (n < 4) return;
      var cs = getComputedStyle(e);
      if (cs.visibility !== 'hidden' && +cs.opacity > 0.05) best = e; else if (!ersatz && cs.display !== 'none') ersatz = e;
    });
    leiste.c = best || ersatz; leiste.gut = !!best; leiste.t = performance.now();
    return best || ersatz;
  }
  /* Der scrollende Kasten der Leiste (Robert 06.12.2026: die Leiste steht fest und scrollt für sich; beim Werkzeugwechsel bleibt ihre Lage). */
  function leistenKasten(l) {
    if (!l) return null;
    var k = [l].concat([].slice.call(l.querySelectorAll('*')));
    /* gemeinsam-F28: erst die Höhe (ein Layout für alle), der Stil nur noch für die wenigen Knoten, deren Inhalt höher ist als sie selbst (vorher getComputedStyle für jeden Knoten der Leiste, bei jedem Klick) */
    for (var i = 0; i < k.length; i++) {
      if (k[i].scrollHeight > k[i].clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(k[i]).overflowY)) return k[i];
    }
    return null;
  }
  /* Lage 0 braucht nichts. Gesucht wird höchstens alle 150 ms (getComputedStyle über die Leiste kostet), gefunden wird der Kasten gemerkt. */
  var leistenLage = (m && m.zu === hier && Date.now() - m.t < 8000 && typeof m.ls === 'number' && m.ls > 0) ? m.ls : null, selbst = false, gesucht = 0;
  /* Gibt zurück, ob die Leiste auf ihrer alten Lage steht (zwingen: sofort suchen, ohne die 150 ms abzuwarten) */
  function leisteHalten(zwingen) {
    if (leistenLage === null || selbst) return true;
    var k = leisteHalten.k && leisteHalten.k.isConnected ? leisteHalten.k : null;
    if (!k) { var t = performance.now(); if (!zwingen && t - gesucht < 150) return false; gesucht = t; k = leisteHalten.k = leistenKasten(leiste()); }
    if (!k) return !!zwingen;   /* die neue Leiste scrollt nicht (alles passt hinein): nichts zu halten, nie darauf warten */
    if (Math.abs(k.scrollTop - leistenLage) > 1) { k.scrollTop = leistenLage; if (FL && FL.L && !FL.aus) wache(); }   /* Bewegung der Einträge neu ansetzen */
    return Math.abs(k.scrollTop - leistenLage) <= 1 || ((zwingen || document.readyState === 'complete') && k.scrollTop >= k.scrollHeight - k.clientHeight - 1);
  }
  if (leistenLage !== null) {
    ['wheel', 'touchmove', 'keydown'].forEach(function (t) { window.addEventListener(t, function () { selbst = true; }, { capture: true, passive: true }); });
    document.addEventListener('DOMContentLoaded', leisteHalten);
    window.addEventListener('load', leisteHalten);
    /* Bis 0,5 s nach «load» halten (das Werkzeug baut seine Leiste teils neu); ein Bild vor dem ersten Zeichnen zählt nicht, darum keine feste Zeit ab Start */
    /* gemeinsam-F12 (09.12.2026): keine Schleife in jedem Bild mehr (sie las bis zu 8 s lang in jedem Bild scrollTop und erzwang damit ein Layout mitten im Aufbau).
       Gehalten wird jetzt nur, wenn sich etwas ändert: der Kasten oder sein Inhalt ändert die Grösse (ResizeObserver, noch vor dem Zeichnen), der Kasten wird
       gescrollt (Werkzeug oder Browser), die Leiste wird umgebaut (Beobachter der Leiste, flipBau), dazu DOMContentLoaded, load und als Netz alle 100 ms. */
    var lt0 = performance.now(), haltAus = false, haltRO = null, haltK = null, haltUhr = 0;
    var haltEnde = function () { if (haltAus) return; haltAus = true; clearInterval(haltUhr); document.removeEventListener('scroll', haltRollen, { capture: true }); if (haltRO) haltRO.disconnect(); leisteHalten.pruef = null; };
    var haltPruef = function () {
      if (haltAus) return; if (selbst || performance.now() - lt0 > 8000) return haltEnde();
      leisteHalten();
      var k = leisteHalten.k;
      if (k && k !== haltK && window.ResizeObserver) { haltK = k; if (haltRO) haltRO.disconnect(); haltRO = new ResizeObserver(function () { if (!haltAus && !selbst) leisteHalten(); }); haltRO.observe(k); Array.prototype.forEach.call(k.children, function (c) { haltRO.observe(c); }); }
    };
    var hrPlan = 0;   /* Gegenprüfung 18.12.2026: das Ereignis merkt sich nur, dass die Leiste gerollt hat; gemessen wird im nächsten Bild */
    var haltRollen = function (ev) { if (haltAus || selbst || hrPlan || ev.target !== leisteHalten.k) return; hrPlan = requestAnimationFrame(function () { hrPlan = 0; var k = leisteHalten.k; if (!haltAus && !selbst && k && Math.abs(k.scrollTop - leistenLage) > 1) leisteHalten(); }); };
    document.addEventListener('scroll', haltRollen, { capture: true, passive: true });   /* 18.12.2026: passiv */
    var haltPlan = 0; haltUhr = setInterval(function () { if (haltPlan) return; haltPlan = 1; requestAnimationFrame(function () { haltPlan = 0; haltPruef(); }); }, 100);   /* am Anfang eines Bildes: das Layout dieses Bildes wird ohnehin gerechnet */
    document.addEventListener('DOMContentLoaded', haltPruef);
    window.addEventListener('load', function () { haltPruef(); setTimeout(function () { haltPruef(); haltEnde(); }, 500); });
    leisteHalten.pruef = haltPruef;
    haltPruef();
  }
  function sichtbar(e) {
    if (!e) return false;
    var cs = getComputedStyle(e), r = e.getBoundingClientRect();
    return cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05 && r.width * r.height > innerWidth * innerHeight * 0.3;
  }
  /* Die sichtbare Inhaltsfläche: <main>, oder eine Startfläche, die über allem liegt (#start in Sticker und Print & feed). */
  function inhalt() {
    var best = null, fl = 0;
    document.querySelectorAll('main, #start, #haupt, [role="main"]').forEach(function (e) {
      if (!sichtbar(e)) return;
      var r = e.getBoundingClientRect(), f = Math.min(r.width, innerWidth) * Math.min(r.height, innerHeight);
      if (f > fl) { fl = f; best = e; }
    });
    return best || document.querySelector('main');
  }
  var ALLE = [];
  function nenne(e, n) { if (e) { e.style.setProperty('view-transition-name', n, 'important'); ALLE.push(e); } }
  var SICHT = [];
  function entnenne() { SICHT.forEach(function (e) { e.style.removeProperty('display'); }); SICHT = []; ALLE.forEach(function (e) { e.style.removeProperty('view-transition-name'); }); ALLE = []; html.classList.remove('sch-vt', 'sch-ohne-leiste', 'sch-leiste-da'); }
  addEventListener('pageshow', function (e) { if (e.persisted) entnenne(); });
  function istWerkzeug(a) { try { return /^\/_werkzeuge\/[a-z-]+\/?$/.test(new URL(a.href).pathname) && werk(a.href); } catch (x) { return null; } }
  /* Die Werkzeugliste in der Leiste: das Element mit den meisten direkten Werkzeug-Einträgen, und je Werkzeug sein Eintrag */
  function werkliste(l) {
    var c = werkliste.c; if (c && werkliste.l === l && c.liste.isConnected && c.liste.children.length === werkliste.n && performance.now() - werkliste.t < 150 && Object.keys(c.e).every(function (k) { return c.e[k].isConnected && c.e[k].parentElement === c.liste; })) return c;
    c = werkliste__(l); werkliste.c = c; werkliste.l = l; werkliste.n = c ? c.liste.children.length : -1; werkliste.t = performance.now(); return c;
  }
  /* Safari schrumpft ein Kind einer Flex-Spalte bis auf seine Mindesthöhe; die Schublade eines Untermenüs (Grid 1fr, Inhalt min-height 0) wird so 0 hoch
     und ihre Unterpunkte liegen über den nächsten Einträgen (Robert 06.12.2026, 15:16 und 15:3x, Befund Brand book). In jeder Flex-Spalte der Werkzeugliste
     schrumpft darum nichts unter seinen Inhalt; ist die Leiste höher als das Fenster, scrollt sie. Gegenprobe: sessionStorage «sch-ohne-fest». */
  var festOhne = null, festGesehen = typeof WeakSet === 'function' ? new WeakSet() : null;
  function festMachen() {
    if (festOhne === null) { festOhne = false; try { festOhne = !!sessionStorage.getItem('sch-ohne-fest'); } catch (x) {} }
    if (festOhne) return;
    var l = leiste(); if (!l) return; var w = werkliste(l); if (!w) return;
    /* gemeinsam-F12: jedes Element wird nur einmal gemessen (vorher bei DOMContentLoaded, load und 1,2 s danach jedes Mal die ganze Liste: bis 22 ms mit erzwungenem Layout) */
    function neu(e) { if (!festGesehen) return true; if (festGesehen.has(e)) return false; festGesehen.add(e); return true; }
    function spalte(cs) { return /flex/.test(cs.display) && /column/.test(cs.flexDirection); }
    for (var e = w.liste; e && e.nodeType === 1; e = e.parentElement) { if (neu(e)) { var cs = getComputedStyle(e); if (spalte(cs)) e.classList.add('sch-fest'); if (/(auto|scroll)/.test(cs.overflowY)) e.classList.add('sch-quer'); } if (e === l) break; }   /* sch-quer: senkrecht scrollende Kästen der Leiste scrollen nie seitlich (Robert 17:51) */
    /* gemeinsam-F04 Teil 2 (09.12.2026): die Kinder der Liste wurden hier alle mit getComputedStyle gelesen, um sch-fest zu setzen; die Regel dazu ist seit
       06.12. 18:00 aus (wechsel.css), die Klasse wirkt nirgends. Gelesen werden nur noch die Vorfahren (sch-quer wirkt), 10 ms weniger beim Start. */
  }
  /* gemeinsam-F04 Teil 2: sch-quer verhindert nur seitliches Verschieben der Leiste, im ersten Bild nicht nötig; gemessen wird in einer ruhigen Pause */
  var festRuhig = function () { if (window.requestIdleCallback) requestIdleCallback(festMachen, { timeout: 1500 }); else setTimeout(festMachen, 900); };
  document.addEventListener('DOMContentLoaded', festRuhig);
  window.addEventListener('load', function () { festRuhig(); setTimeout(festMachen, 1200); });
  function werkliste__(l) {
    var liste = null, best = 0;
    l.querySelectorAll('a[href]').forEach(function (a) {
      if (!istWerkzeug(a)) return;
      var n = 0; Array.prototype.forEach.call(a.parentElement.children, function (c) { if (c.tagName === 'A' && istWerkzeug(c)) n++; });
      if (n > best) { best = n; liste = a.parentElement; }
    });
    if (!liste || best < 4) return null;
    var e = {};
    Array.prototype.forEach.call(liste.children, function (a) { var t = a.tagName === 'A' && istWerkzeug(a); if (t && !e[t] && a.getBoundingClientRect().width > 150) e[t] = a; });
    return { liste: liste, e: e };
  }
  /* Das Gold der Werkzeugliste: im gewählten Eintrag (mark.nl-mark) oder als eigener Knopf in der Liste; nie ein Reiterknopf im Inhalt */
  function gold(w) { if (!w) return null; var g = null; w.liste.querySelectorAll('mark.nl-mark, .nl-knopf').forEach(function (x) { if (g) return; var r = x.getBoundingClientRect(); if (r.width > 150 && r.left < innerWidth * 0.5 && (x.parentElement === w.liste || x.parentElement.parentElement === w.liste)) g = x; }); return g; }
  function untermenue(a) { var u = a && a.nextElementSibling; return u && u.tagName !== 'A' && u.getBoundingClientRect().height > 8 ? u : null; }
  /* Folge in der Seitenleiste (Robert 06.12.2026, 09:34: nichts fährt über etwas anderes, nichts blendet über):
     1. das verlassene Untermenü klappt ganz zu (Höhe und Deckkraft, 200 ms), sonst bewegt sich nichts,
     2. dann gleitet das Gold zum neuen Eintrag,
     3. dann klappt das neue Untermenü auf.
     Nie zwei Untermenüs zugleich offen. Schritt 1 läuft sofort beim Klick auf der alten Seite; das neue Werkzeug wird erst
     danach aufgerufen (vorgeladen ist es schon), so zeigt die Aufnahme der alten Seite die Leiste zugeklappt. Die alte Leiste
     bleibt stehen, bis die neue wirklich sichtbar ist (Sticker hält seine Seite bis zu den Fotos verborgen), dann Schritt 2 und 3. */
  /* Folge (Robert 09:56): A zuklappen 200 ms (alte Seite) · B Gold 450 ms · C Raum öffnen 250 ms · D Unterpunkte blenden gestaffelt ein */
  var P1 = 200, P2 = 450, P3 = 250, P4 = 380, T = P1 + P2 + P3 + P4, EZ = 'cubic-bezier(.37,0,.63,1)';
  var O1 = P1 / T, O2 = (P1 + P2) / T, O3 = (P1 + P2 + P3) / T;
  function idx(w, t) { return Array.prototype.indexOf.call(w.liste.children, w.e[t]); }
  /* Wie weit das offene Untermenü unter Eintrag t die folgenden Einträge hinunterschiebt */
  function hoeheU(w, t) {
    var a = w.e[t], u = untermenue(a); if (!a || !u) return 0;
    var nach = u.nextElementSibling; while (nach && !(nach.tagName === 'A' && istWerkzeug(nach))) nach = nach.nextElementSibling;
    var lu = 0, k = w.liste.children;
    for (var i = 0; i + 1 < k.length; i++) if (k[i].tagName === 'A' && k[i + 1].tagName === 'A' && k[i] !== a) { lu = k[i + 1].getBoundingClientRect().top - k[i].getBoundingClientRect().bottom; break; }
    if (!nach) { var cs = getComputedStyle(u); return u.getBoundingClientRect().height + (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0); }
    return Math.max(0, nach.getBoundingClientRect().top - a.getBoundingClientRect().bottom - lu);
  }
  /* Lage der Leiste auf der alten Seite: Einträge (mit Reihenfolge), Gold und Höhe des offenen Untermenüs (für die neue Seite) */
  function lage() {
    var l = leiste(); if (!l) return null; var w = werkliste(l); if (!w) return null;
    var o = { e: {}, g: null, hu: hoeheU(w, hier), vi: idx(w, hier) };
    Object.keys(w.e).forEach(function (t) { var r = w.e[t].getBoundingClientRect(); o.e[t] = { y: r.top, h: r.height, i: idx(w, t), tx: texte(w.e[t]) }; });
    txMerken(w); if (w.e[hier]) o.an = schriften(w.e[hier]).map(stil);   /* Farben des gewählten Eintrags auf dem Gold (für die neue Seite) */
    var g = gold(w); if (g) { var r = g.getBoundingClientRect(); o.g = { x: r.left, y: r.top, w: r.width, h: r.height }; }
    return o;
  }
  /* Schritt 1 auf der alten Seite, sofort beim Klick. Gibt zurück, wie lange er dauert (0: nichts zuzuklappen). */
  var ALT = [];
  /* Läuft das Zuklappen eines ersten Klicks schon (zweiter Klick kurz danach), wird nicht neu zugeklappt: das Zuklappen läuft zu Ende und führt zum neuen Ziel.
     Vorher begann ein zweites Zuklappen an der halb zugeklappten Leiste, die Einträge sprangen zurück und rückten nur um das Reststück auf: Lücke von rund 175 px
     im Standbild der alten Leiste (06.12.2026, nachgestellt mit zwei Klicks 150 ms hintereinander) */
  function zuLaeuft() { return ALT.some(function (x) { return x.playState === 'running' || x.playState === 'finished'; }); }
  function zuRest() { var r = 0; ALT.forEach(function (x) { try { if (x.playState === 'running') r = Math.max(r, P1 - (x.currentTime || 0)); } catch (e) {} }); return Math.max(0, Math.round(r)); }
  /* gemeinsam-F28 (09.12.2026, Chrome/Edge mit Übergang): die Masse für Drücken und Zuklappen werden vorher einmal gelesen und gemerkt (nach dem Laden in einer
     ruhigen Zeit, danach nur, wenn die Leiste gescrollt, ihre Grösse oder ihr Inhalt sich geändert hat, und dann beim Überfahren mit der Maus im nächsten Bild).
     Drücken und Klick lesen kein Layout mehr. */
  function schriftUntenM(x) { var b = -1e9, tw = document.createTreeWalker(x, NodeFilter.SHOW_TEXT), m, rg = document.createRange(); while ((m = tw.nextNode())) { if (!m.nodeValue.trim()) continue; rg.selectNodeContents(m); var q = rg.getBoundingClientRect(); if (q.height) b = Math.max(b, q.bottom); } return b > -1e9 ? b : x.getBoundingClientRect().bottom; }
  var MASS = null, massAlt = true, massPlan = 0;
  function massen() {
    massPlan = 0; if (WEBKIT) return;
    try {
      var l = leiste(), w = l && werkliste(l); if (!w) return;
      var kk = leistenKasten(l), z = null, u = untermenue(w.e[hier]);
      if (u) { var hu = hoeheU(w, hier), nx = u.nextElementSibling, n0 = nx ? nx.getBoundingClientRect().top : u.getBoundingClientRect().bottom;
        z = { u: u, hu: hu, ab: teile(u).map(function (x) { return n0 - schriftUntenM(x); }), bl: parseFloat(getComputedStyle(u).borderLeftWidth) > 0 }; }
      MASS = { l: lage(), k: kk, z: z, lst: l, w: w, ul: unterListe(w, l) }; massAlt = false;
    } catch (x) { MASS = null; }
  }
  function massFrisch() { return !WEBKIT && !massAlt && MASS && MASS.lst && MASS.lst.isConnected ? MASS : null; }
  function massBald() { if (!massPlan && massAlt && !WEBKIT) massPlan = requestAnimationFrame(massen); }
  if (!WEBKIT) {
    addEventListener('load', function () { var f = function () { massAlt = true; massBald(); }; if (window.requestIdleCallback) requestIdleCallback(f, { timeout: 1500 }); else setTimeout(f, 800); });
    addEventListener('scroll', function () { massAlt = true; }, { capture: true, passive: true });
    addEventListener('resize', function () { massAlt = true; });
    addEventListener('pointerover', function (ev) { if (massAlt && ev.target && ev.target.closest && ev.target.closest('aside, .wo-rand, .dx-rail, #rand')) massBald(); }, { passive: true });
    try { new MutationObserver(function (rs) { for (var i = 0; i < rs.length; i++) { var t = rs[i].target; if (t && t.closest && t.closest('aside, .wo-rand, .dx-rail, #rand')) { massAlt = true; return; } } }).observe(document.documentElement, { childList: true, subtree: true }); } catch (x) {}
  }
  function zuklappenAlt(zuT) {
    if (still) return 0;
    if (zuLaeuft()) return zuRest();
    var MF = massFrisch();   /* gemeinsam-F28: Leiste, Liste und Untermenü aus den gemerkten Massen */
    var l = MF ? MF.lst : leiste(); if (!l) return 0; var w = MF ? MF.w : werkliste(l); if (!w) return 0;
    var a = w.e[hier], u = MF ? (MF.z && MF.z.u) : untermenue(a); if (!u) return 0;
    var hu = 0, o = { duration: P1, easing: EZ, fill: 'forwards' };
    /* die Unterkante des Untermenüs und der nächste Eintrag wandern gleich weit: nichts schiebt sich darüber */
    /* Nur Deckkraft und Verschiebung (laufen in Safari auf der Grafikebene, auch wenn die Seite beim Wechsel hängt): jeder Unterpunkt ist unsichtbar,
       bevor der nächste Eintrag seine Unterkante erreicht (Robert 06.12.2026: kein Zuschneiden mehr, das in Safari stehen blieb) */
    /* Klick, solange die Ankunft noch läuft (die Einträge stehen noch verschoben, das Untermenü blendet noch ein): das Zuklappen beginnt dort, wo alles gerade steht,
       und die Bewegung der Ankunft setzt nicht mehr neu an. Vorher sprangen die Einträge darunter zuerst an ihre Endlage und rückten dann nur um das sichtbare Stück auf:
       Lücke von rund 250 px unter dem Untermenü (Robert 06.12.2026, Safari: «so ein leerraum an der seitenzeile»; nachgestellt mit Klick 500–750 ms nach dem Ankommen
       und mit zwei Klicks kurz hintereinander). Ohne laufende Ankunft bleibt alles wie bisher (Verschiebung und Deckkraft beginnen bei 0 bzw. 1). */
    var lauf = !FL.aus && FL.anis.length > 0;
    if (lauf) { FL.aus = true; if (FL.beob) FL.beob.disconnect(); if (FL.html) FL.html.disconnect(); if (FL.ro) FL.ro.disconnect(); }
    function ty(e) { if (!lauf) return 0; var v = getComputedStyle(e).translate; if (!v || v === 'none') return 0; var q = v.trim().split(/\s+/); return q.length > 1 ? parseFloat(q[1]) || 0 : 0; }
    function op(e) { return lauf ? +getComputedStyle(e).opacity : 1; }
    var M = !lauf && !massAlt && MASS && MASS.z && MASS.z.u === u && MASS.z.u.isConnected ? MASS.z : null;   /* gemeinsam-F28: gemerkte Masse, kein Layout beim Klick */
    hu = M ? M.hu : hoeheU(w, hier);
    var nx = u.nextElementSibling, n0 = M ? 0 : (nx ? nx.getBoundingClientRect().top : u.getBoundingClientRect().bottom);
    var tu = '0 ' + px(ty(u));
    /* Das Untermenü als Ganzes behält seine Deckkraft; jeder Unterpunkt geht einzeln weg, sobald der nächste Eintrag ihn erreicht (unten).
       Gleichmässig in 200 ms aus geht nur die Linie links: Bei einem hohen Untermenü (Stickers, 275 px, unten aus dem Bild) waren die oberen Unterpunkte sonst
       schon weg, bevor der nächste Eintrag sie erreichte: 70–74 px Lücke unter «Stickers» (07.12.2026) */
    var uo = op(u);
    ALT.push(ANIM.call(u, [{ opacity: uo, translate: tu }, { opacity: uo, translate: tu }], o));
    /* gemeinsam-F28: Zuklappen nur über Verschiebung und Deckkraft; die Linie links (Rahmenfarbe) geht ohne eigene Bewegung weg */
    if (M ? M.bl : parseFloat(getComputedStyle(u).borderLeftWidth) > 0) { u.style.setProperty('border-left-color', 'transparent', 'important'); ALT.__rand = u; }   /* translate 0 0: Safari rechnet die Deckkraft dann im selben Takt wie die Verschiebung der Einträge (nie läuft eins dem anderen davon) */
    /* Unterkante der Schrift eines Unterpunkts (nicht seines Kastens): er bleibt sichtbar, bis der nächste Eintrag seine Schrift erreicht, nie steht leerer Platz
       vor dem aufrückenden Eintrag (07.12.2026: Lücke bis 90 px beim Zuklappen); die Schrift des Eintrags liegt tiefer als seine Oberkante, nichts überlagert sich */
    function schriftUnten(x) { var b = -1e9, tw = document.createTreeWalker(x, NodeFilter.SHOW_TEXT), m, rg = document.createRange(); while ((m = tw.nextNode())) { if (!m.nodeValue.trim()) continue; rg.selectNodeContents(m); var q = rg.getBoundingClientRect(); if (q.height) b = Math.max(b, q.bottom); } return b > -1e9 ? b : x.getBoundingClientRect().bottom; }
    if (hu > 0) teile(u).forEach(function (x, ix) { var sb = ezZu(Math.max(0, Math.min(1, ((M && M.ab[ix] != null ? M.ab[ix] : n0 - schriftUnten(x)) - 1) / hu))), sa = Math.max(0, sb - 0.1), o0 = op(x), tx = '0 ' + px(ty(x));
      ALT.push(ANIM.call(x, [{ opacity: o0, offset: 0 }, { opacity: o0, offset: sa }, { opacity: 0, offset: sb }, { opacity: 0, offset: 1 }].map(function (k) { k.translate = tx; return k; }), { duration: P1, easing: 'linear', fill: 'forwards' })); });
    for (var s = u.nextElementSibling; s; s = s.nextElementSibling) { var d = ty(s); ALT.push(ANIM.call(s, [{ translate: '0 ' + px(d) }, { translate: '0 ' + px(d - hu) }], o)); }
    /* auch was unter der Werkzeugliste steht (Öffnungszeiten, Control panel, Guide): rückt mit auf, nie öffnet sich darüber eine Lücke */
    (MF ? MF.ul : unterListe(w, l)).forEach(function (s2) { var d2 = ty(s2); ALT.push(ANIM.call(s2, [{ translate: '0 ' + px(d2) }, { translate: '0 ' + px(d2 - hu) }], o)); });
    return P1;
  }
  function altZurueck() { if (ALT.__rand) try { ALT.__rand.style.removeProperty('border-left-color'); } catch (x) {} ALT.forEach(function (a) { try { a.cancel(); } catch (x) {} }); ALT = []; }
  addEventListener('pageshow', function (e) { if (e.persisted) altZurueck(); });
  var FL = { L: null, anis: [], t0: 0, lauf: false, aus: false, beob: null, von: null, pause: 0 };
  window.__schFLzahl = function () { return [FL.anis.length, FL.anis.filter(function (a) { return a.effect && a.effect.target && a.effect.target.isConnected; }).length, FL.baue || 0, FL.wg || []]; };
  /* Schrift der beiden Einträge: der alte wird hell, sobald das Gold ihn verlässt, der neue dunkel, wenn das Gold ankommt (immer lesbar) */
  function schriften(el) { var o = []; (function f(x) { if (x.nodeType === 1 && x.classList && x.classList.contains('sch-dk')) return; if (x.nodeType !== 1 || /^(MARK|svg)$/i.test(x.tagName) || x.classList.contains('nl-mark')) { if (x.tagName && x.tagName.toLowerCase() === 'svg') o.push(x); return; }
      for (var i = 0; i < x.childNodes.length; i++) if (x.childNodes[i].nodeType === 3 && x.childNodes[i].nodeValue.trim()) { o.push(x); break; }
      for (var j = 0; j < x.children.length; j++) f(x.children[j]); })(el); return o; }
  /* Unterzeilen der Einträge (Robert 06.12.2026, Brand editor: nie wechselt eine Schrift im gleitenden Gold). Jede Seite merkt sich, wie die Einträge
     lauten, wenn ihr Werkzeug gewählt ist (an) und wenn nicht (aus). Lautet eine Unterzeile auf der neuen Seite anders, blendet sie beim Zuklappen aus
     und auf der neuen Seite erst ein, wenn das Gold den Eintrag verlassen hat bzw. angekommen ist. */
  function texte(a) { return schriften(a).map(function (x) { if (x.tagName.toLowerCase() === 'svg') return null; var s = ''; for (var i = 0; i < x.childNodes.length; i++) if (x.childNodes[i].nodeType === 3) s += x.childNodes[i].nodeValue; return s.trim(); }); }
  function txLesen() { try { return JSON.parse(sessionStorage.getItem('sch-tx') || '{}') || {}; } catch (x) { return {}; } }
  function txMerken(w) { if (!w) { var l = leiste(); w = l && werkliste(l); } if (!w) return; var m0 = txLesen(); Object.keys(w.e).forEach(function (t) { (m0[t] = m0[t] || {})[t === hier ? 'an' : 'aus'] = texte(w.e[t]); }); try { sessionStorage.setItem('sch-tx', JSON.stringify(m0)); } catch (x) {} }
  function wegListe(w, zuT) {
    var m0 = txLesen(), o = {};
    [[hier, m0[hier] && m0[hier].aus], [zuT, m0[zuT] && m0[zuT].an]].forEach(function (p) {
      var a = w.e[p[0]]; if (!a || !p[1]) return; var jetzt = texte(a);   /* gleiche Stellen vergleichen (ein Zähler am Ende des gewählten Eintrags zählt nicht) */
      var d = []; jetzt.forEach(function (x, i) { if (i < p[1].length && x && p[1][i] && x !== p[1][i]) d.push(i); }); if (d.length) o[p[0]] = d;
    });
    return o;
  }
  if (!still) window.addEventListener('load', function () { setTimeout(function () { txMerken(); }, 900); });
  /* Verlauf des Golds in Schritt 2 (gleiche Kurve wie EZ) */
  function ez(x) { var a = 0, b = 1; for (var k = 0; k < 24; k++) { var t = (a + b) / 2, bx = 3 * .37 * t * (1 - t) * (1 - t) + 3 * .63 * t * t * (1 - t) + t * t * t; if (bx < x) a = t; else b = t; } var t2 = (a + b) / 2; return 3 * t2 * t2 * (1 - t2) + t2 * t2 * t2; }
  function ezZu(y) { var a = 0, b = 1; for (var k = 0; k < 24; k++) { var m = (a + b) / 2; if (ez(m) < y) a = m; else b = m; } return (a + b) / 2; }   /* Zeitpunkt, zu dem die Kurve EZ den Anteil y erreicht */
  function stil(x) { var c = getComputedStyle(x); return { color: c.color, stroke: c.stroke, borderColor: c.borderColor }; }
  function px(v) { return Math.round(v * 10) / 10 + 'px'; }
  function vier(w0, w1, w2, w3, f) { return [{ offset: 0, easing: EZ }, { offset: O1, easing: EZ }, { offset: O2, easing: EZ }, { offset: O3 }, { offset: 1 }].map(function (k, i) { return Object.assign(k, f([w0, w1, w2, w3, w3][i])); }); }
  /* Unterpunkte eines Untermenüs (durch einzelne Hüllen hindurch) */
  /* im Fluss der Leiste (nicht fest oder frei gestellt wie «To the top»); auch wenn das Werkzeug den Inhalt erst später einfüllt (Guests: Öffnungszeiten, 07.12.2026) */
  function imFluss(e) { var q = getComputedStyle(e).position; return q !== 'fixed' && q !== 'absolute' && q !== 'sticky' && e.tagName !== 'SCRIPT'; }
  /* alles, was im Rahmen der Leiste unter der Werkzeugliste folgt (Öffnungszeiten, Control panel, Guide); nie Teile ausserhalb des Rahmens (Stickers: Marke, Fuss).
     Der Rahmen ist das Kind der <aside>, nicht die gerade gefundene Leiste (Stickers findet beim Laden kurz nur die <nav>) */
  function unterZahl(w) { var n = 0, k = w.liste.closest('aside'); for (var e = w.liste; e && k && e !== k && e.parentElement !== k; e = e.parentElement) for (var x = e.nextElementSibling; x; x = x.nextElementSibling) n++; return n; }
  function unterListe(w, l) { var r = [], k = w.liste.closest('aside') || l; if (!k) return r; for (var e = w.liste; e && e !== k && e.parentElement !== k && k.contains(e); e = e.parentElement) for (var n = e.nextElementSibling; n; n = n.nextElementSibling) if (imFluss(n)) r.push(n); return r; }
  function teile(u) { var k = u.children; while (k.length === 1 && k[0].children.length > 1) k = k[0].children; return Array.prototype.slice.call(k); }
  function flipBau(wg) {
    if (FL.aus || !FL.L) return;
    var l = leiste(); if (!l) return flipNochmal(); var w = werkliste(l); if (!w || !w.e[hier]) return flipNochmal();   /* Leiste noch unvollständig (ein Werkzeug baut sie in Stufen): nächstes Bild */
    festMachen();   /* erst die festen Höhen (Safari), dann messen: sonst änderten sich die Höhen nach dem ersten Ansetzen und alles wurde neu angesetzt */
    FL.anis.forEach(function (a) { try { a.cancel(); } catch (x) {} }); FL.anis = []; FL.baue = (FL.baue || 0) + 1; (FL.wg = FL.wg || []).push((wg || 'Start') + ' @' + Math.round(performance.now()));   /* nur für Prüfungen: warum neu angesetzt wurde */
    leisteHalten(true);   /* zuerst die alte Lage der Leiste, dann messen */
    var L = FL.L, akt = w.e[hier], hi = idx(w, hier), huNeu = hoeheU(w, hier), vonI = L.e[FL.von] ? L.e[FL.von].i : -1;
    var g = gold(w), gr = g && g.getBoundingClientRect(), gs = g && getComputedStyle(g).transform;   /* vor jeder Bewegung messen */
    w.liste.classList.add('sch-reihe'); FL.liste = w.liste;   /* Schrift der Einträge liegt während des Wechsels über dem Gold (wechsel.css) */
    function an(el, k) { var a = ANIM.call(el, k, { duration: T, easing: 'linear', fill: 'backwards' }); FL.anis.push(a); }
    var dAkt = [0, 0, 0, 0], dd = {}, rr = {};
    /* Ein Eintrag, der auf der neuen Seite höher ist (andere Unterzeile), schiebt die folgenden gleich mit: nie liegt ein Eintrag über dem nächsten */
    var mehr = {}, letzt = null;
    Object.keys(w.e).forEach(function (t) { var o = L.e[t]; if (o) mehr[t] = Math.max(0, w.e[t].getBoundingClientRect().height - o.h); });
    function schub(t) { var s = 0, i = idx(w, t); Object.keys(mehr).forEach(function (r) { if (idx(w, r) < i) s += mehr[r]; }); return s; }
    Object.keys(w.e).forEach(function (t) {
      var o = L.e[t]; if (!o) return;
      var rb = w.e[t].getBoundingClientRect(), y = rb.top, sb = schub(t); rr[t] = { top: rb.top, h: rb.height };
      var d0 = o.y + sb - y, d1 = o.y + sb - (vonI > -1 && o.i > vonI ? L.hu || 0 : 0) - y, d2 = -(idx(w, t) > hi ? huNeu : 0);
      if (t === hier) dAkt = [d0, d1, d2, 0]; dd[t] = [d1, d2];
      if (!letzt || idx(w, t) > letzt.i) letzt = { i: idx(w, t), t: t, d: [d0, d1, d2] };
      if (Math.abs(d0) + Math.abs(d1) + Math.abs(d2) > 0.5) an(w.e[t], vier(d0, d1, d2, 0, function (d) { return { translate: '0 ' + px(d) }; }));
    });
    /* Was unter der Werkzeugliste steht (Öffnungszeiten, Control panel, Guide), wandert mit dem letzten Eintrag: Ist die Leiste nach unten gescrollt,
       stand sonst zwischen «Visitors» und diesem Teil rund 600 ms lang eine Lücke von 236 bis 290 px (07.12.2026) */
    /* Ist der letzte Eintrag selbst das Ziel (Visitors), liegt das neue Untermenü zwischen ihm und diesem Teil: bis es aufgeht, steht der Teil um dessen Höhe höher */
    FL.nU = unterZahl(w); FL.nK = w.liste.children.length;
    var hd = !letzt ? [0, 0, 0] : letzt.t === hier ? [letzt.d[0] - huNeu, letzt.d[1] - huNeu, -huNeu] : letzt.d;
    if (Math.abs(hd[0]) + Math.abs(hd[1]) + Math.abs(hd[2]) > 0.5)
      unterListe(w, l).forEach(function (hs) { an(hs, vier(hd[0], hd[1], hd[2], 0, function (d) { return { translate: '0 ' + px(d) }; })); });
    var alt = FL.von && w.e[FL.von];
    /* War die alte Leiste weiter gescrollt, als die neue es kann (kürzeres Untermenü), wandert der Kopf der Leiste (Logo, «Tools») mit den Einträgen:
       nie gleitet ein Eintrag über das Logo (Robert 06.12.2026, Safari Brand editor → Visitors) */
    var sAlt = mLs, kk = leistenKasten(l), sNeu = kk ? kk.scrollTop : 0, ds = sNeu - sAlt;
    if (Math.abs(ds) > 0.5) { var bis = kk || l;
      for (var e0 = w.liste; e0 && e0 !== bis && bis.contains(e0); e0 = e0.parentElement) for (var v0 = e0.previousElementSibling; v0; v0 = v0.previousElementSibling) if (v0.getClientRects().length) an(v0, vier(ds, ds, 0, 0, function (d) { return { translate: '0 ' + px(d) }; })); }
    /* Schrift, Zeichen und Ziffernrahmen jedes Eintrags, über dessen Mitte gerade das Gold liegt, sind dunkel wie im gewählten Eintrag; sonst hell
       (wie der Goldtropfen der Reiter). Nie liegt helle Schrift auf dem Gold (Robert 06.12.2026: «das Gold wirkt durchsichtig»), nie fehlt
       dem Ziel-Eintrag sein Zeichen, solange das Gold noch unterwegs ist (Brand editor färbt Zeichen und Rahmen fest dunkel). */
    var deck = {}, lw = {};
    /* Farbwechsel nur über Deckkraft (Robert 06.12.2026, Safari: helle Schrift auf dem Gold, wenn die Seite beim Ankommen hängt). Über jedem Teil liegt
       eine Kopie in der anderen Farbe; Gold, Verschiebung und Deckkraft laufen in Safari gemeinsam auf der Grafikebene, die Farben nicht. */
    w.liste.querySelectorAll('.sch-dk').forEach(function (e) { e.remove(); });
    var KL = new Map(), OPX = new Map();
    /* Erst alles messen, dann alle Kopien in einem Zug einsetzen: kein Messen nach jedem Einsetzen (Oberchat 06.12.2026: nach dem Wechsel liess sich die Seite bis zu 0,3 s nicht scrollen, je Neuansatz 110 ms) */
    var NACH = [], HLN = new Map(); function nach() { var q = NACH; NACH = []; q.forEach(function (f) { f(); }); }
    function spur(el, pts) { var q = OPX.get(el); if (!q) OPX.set(el, q = []); q.push(pts); }
    function wert(pts, o) { if (o <= pts[0][0]) return pts[0][1]; for (var k = 1; k < pts.length; k++) if (o <= pts[k][0]) { var a0 = pts[k - 1], a1 = pts[k]; return a1[0] - a0[0] < 1e-6 ? a1[1] : a0[1] + (a1[1] - a0[1]) * (o - a0[0]) / (a1[0] - a0[0]); } return pts[pts.length - 1][1]; }
    var TXS = ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'fontStretch', 'fontVariant', 'fontFeatureSettings', 'fontVariationSettings', 'fontKerning', 'fontOpticalSizing', 'fontSynthesis', 'lineHeight', 'letterSpacing', 'wordSpacing', 'textTransform', 'textAlign', 'textIndent', 'textRendering', 'webkitFontSmoothing', 'whiteSpace', 'overflowWrap', 'wordBreak', 'hyphens', 'textOverflow', 'overflow', 'display', 'alignItems', 'justifyItems', 'alignContent', 'justifyContent', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth', 'borderTopStyle', 'borderRightStyle', 'borderBottomStyle', 'borderLeftStyle', 'borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius', 'backgroundColor', 'textDecorationLine', 'textDecorationColor', 'textDecorationStyle'];
    function doppel(x, f) {
      var row = x.closest('a'); if (!row || !w.liste.contains(row)) return null;
      var hl = HLN.get(row) || null; if (!hl) for (var k0 = 0; k0 < row.children.length; k0++) if (row.children[k0].classList.contains('sch-dk')) hl = row.children[k0];
      if (!hl) { hl = document.createElement('span'); hl.className = 'sch-dk'; hl.setAttribute('aria-hidden', 'true'); hl.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;margin:0;padding:0;border:0;background:none;display:block;pointer-events:none;z-index:3;transform:none;translate:none;'; HLN.set(row, hl); (function (r0, h0) { NACH.push(function () { r0.appendChild(h0); }); })(row, hl); }
      var r0 = row.getBoundingClientRect(), q = x.getBoundingClientRect(), cs = getComputedStyle(x), b0 = stil(x), c;
      if (x.tagName.toLowerCase() === 'svg') {
        c = x.cloneNode(true); c.removeAttribute('id'); c.style.color = f.color; if (f.stroke && f.stroke !== 'none') c.style.stroke = f.stroke;
        var od = x.querySelectorAll('*'), cd = c.querySelectorAll('*');
        for (var k = 0; k < od.length && k < cd.length; k++) { var sk = getComputedStyle(od[k]);
          [['stroke', sk.stroke], ['fill', sk.fill]].forEach(function (pv) { if (!pv[1] || pv[1] === 'none') return; if (pv[1] === b0.stroke && f.stroke && f.stroke !== 'none') cd[k].style[pv[0]] = f.stroke; else if (pv[1] === b0.color) cd[k].style[pv[0]] = f.color; }); }
      } else {
        c = document.createElement('span'); c.textContent = x.textContent; TXS.forEach(function (p) { if (cs[p] !== undefined) c.style[p] = cs[p]; });
        c.style.color = f.color; c.style.borderTopColor = c.style.borderRightColor = c.style.borderBottomColor = c.style.borderLeftColor = f.borderColor || cs.borderColor;
      }
      c.classList.add('sch-dk'); c.setAttribute('aria-hidden', 'true'); c.setAttribute('data-von', x.tagName.toUpperCase());
      c.style.position = 'absolute'; c.style.margin = '0'; c.style.boxSizing = 'border-box'; c.style.transform = 'none'; c.style.translate = 'none';
      c.style.left = px(q.left - r0.left - row.clientLeft); c.style.top = px(q.top - r0.top - row.clientTop); c.style.width = px(q.width); c.style.height = px(q.height); c.style.opacity = '0';
      (function (h0, c0) { NACH.push(function () { h0.appendChild(c0); }); })(hl, c); KL.set(x, c); return c;
    }
    /* kf: [Anteil, Farbe]; die Kopie zeigt die Farbe, die das Teil von sich aus nicht hat */
    function tausch(x, kf, eigen, ps) {
      var gegen = null; for (var k = 0; k < kf.length; k++) if (!ps.every(function (p) { return eigen[p] === kf[k][1][p]; })) { gegen = kf[k][1]; break; }
      if (!gegen) return; var c = doppel(x, gegen); if (!c) return;
      var pts = kf.map(function (e) { var ist = ps.every(function (p) { return e[1][p] === gegen[p]; }); return [Math.max(0, Math.min(1, e[0])), ist ? 1 : 0]; });
      spur(c, pts); spur(x, pts.map(function (e) { return [e[0], 1 - e[1]]; }));
    }
    if (akt && g && L.g && gr) {
      var gy0 = L.g.y, gh0 = L.g.h, gy1 = gr.top, gh1 = gr.height;
      /* je Zeile (Name, Unterzeile, Ziffer, Zeichen) der Abschnitt der Goldbahn, in dem das Gold über ihrer Mitte liegt */
      function bahn(t, mitte) { var ein = -1, aus = -1;
        for (var k = 0; k <= 90; k++) { var s = k / 90, e = ez(s), gy = gy0 + (gy1 - gy0) * e, gh = gh0 + (gh1 - gh0) * e, my = mitte + dd[t][0] + (dd[t][1] - dd[t][0]) * e;
          if (my > gy + 2 && my < gy + gh - 2) { if (ein < 0) ein = s; aus = s; } }
        return ein < 0 ? null : [ein, aus]; }
      Object.keys(w.e).forEach(function (t) {
        if (!dd[t]) dd[t] = [0, 0]; var a = w.e[t], ra = a.getBoundingClientRect(), r = rr[t] || { top: ra.top, h: ra.height };
        var b = bahn(t, r.top + r.h / 2); if (b) deck[t] = b;
        lw[t] = schriften(a).map(function (x) { var q = x.getBoundingClientRect(); return bahn(t, r.top + (q.top + q.height / 2 - ra.top)); });   /* Lage in der Zeile, gleich wie verschoben die Zeile gerade ist */
      });
      var anEl = schriften(akt), anS = anEl.map(stil), ref = null;
      [FL.von].concat(Object.keys(w.e)).some(function (t) { var a = t && w.e[t]; if (a && a !== akt && schriften(a).length >= Math.min(4, anEl.length)) { ref = a; return true; } return false; });
      var DL = 1 / T, refS = ref ? schriften(ref).map(stil) : null, eig = {};
      /* Manche Werkzeuge färben den gewählten Eintrag erst dunkel, wenn ihr eigenes Gold sitzt (Guests): dann gelten die Farben des gewählten Eintrags der alten Seite,
         sonst die dunkle Schrift des Hauses (#1f0f07) */
      if (refS && anS[2] && refS[2] && anS[2].color === refS[2].color) anS = anEl.map(function (x, i) {
        if (L.an && L.an[i] && L.an[2] && L.an[2].color !== refS[2].color) return L.an[i];
        var sv = x.tagName.toLowerCase() === 'svg', kb = x.tagName === 'KBD';
        return { color: x.tagName === 'I' ? 'rgba(31,15,7, 0.7)' : 'rgb(26, 18, 12)', stroke: sv ? 'rgb(26, 18, 12)' : anS[i].stroke, borderColor: kb ? 'rgba(31,15,7, 0.35)' : anS[i].borderColor };
      });
      window.__schDeck = { deck: deck, g: [gy0, gh0, gy1, gh1], ref: ref && ref.getAttribute('href') };
      Object.keys(lw).forEach(function (t) { eig[t] = schriften(w.e[t]).map(stil); });   /* alle Farben messen, bevor eine Farbbewegung beginnt */
      Object.keys(lw).forEach(function (t) {
        var a = w.e[t], el = schriften(a);   /* gleiche Stellen (ein Zähler am Ende des gewählten Eintrags bleibt, wie er ist) */
        var offS = a === akt ? refS : eig[t]; if (!offS) return;
        el.forEach(function (x, i) {
          if (i >= anEl.length || i >= offS.length) return;
          var bw = lw[t][i] || (a === akt ? [1, 1] : null); if (!bw) return;
          var on = anS[i], off = offS[i], ps = ['color', 'stroke', 'borderColor'].filter(function (p) { return on[p] !== off[p] && !(p === 'stroke' && (on[p] === 'none' || off[p] === 'none')); });
          if (!ps.length) return;
          var s0 = (P1 + bw[0] * P2) / T, s1 = (P1 + bw[1] * P2) / T, mi = (s0 + s1) / 2;
          var kf;
          if (a === akt) kf = [[0, off], [s0 - DL / 2, off], [s0 + DL / 2, on], [1, on]];
          else if (bw[0] === 0) kf = [[0, on], [s1 - DL / 2, on], [s1 + DL / 2, off], [1, off]];   /* der verlassene Eintrag: dunkel, bis das Gold die Zeile verlässt */
          else kf = [[0, off], [s0 - DL / 2, off], [Math.min(mi, s0 + DL / 2), on], [Math.max(mi, s1 - DL / 2), on], [s1 + DL / 2, off], [1, off]];
          tausch(x, kf, eig[t][i], ps);
        });
      });
    } else if (akt && alt && akt !== alt) {
      [[akt, alt, [P1 + .45 * P2, P1 + P2]], [alt, akt, [P1, P1 + .55 * P2]]].forEach(function (p) {
        var a = schriften(p[0]), b = schriften(p[1]); if (a.length !== b.length) return;
        a.forEach(function (x, i) { var c1 = stil(b[i]), c2 = stil(x), ps = ['color', 'stroke', 'borderColor'].filter(function (q) { return c1[q] !== c2[q] && !(q === 'stroke' && (c1[q] === 'none' || c2[q] === 'none')); }); if (!ps.length) return;
          tausch(x, [[0, c1], [p[2][0] / T, c1], [p[2][1] / T, c2], [1, c2]], c2, ps); });
      });
    }
    /* Unterzeilen, die auf dieser Seite anders lauten als auf der alten (Robert 18:05: nie überblendet, nie doppelt, nie fehlend):
       die alte Fassung steht als Kopie an ihrem Platz, die neue darunter; umgeschaltet wird hart, wenn das Gold steht (Anfang oder Ankunft).
       Während das Gold fährt, steht die kürzere Fassung: so ragt keine Zeile in die nächste, während die Einträge ihre Höhe wechseln */
    function altText(x, text, f) {
      if (x.tagName.toLowerCase() === 'svg') return null;
      var vor = KL.get(x), c = doppel(x, f); if (vor) KL.set(x, vor); else KL.delete(x); if (!c) return null;
      var pr = x.parentElement ? x.parentElement.getBoundingClientRect() : null, q = x.getBoundingClientRect();
      c.textContent = text; c.style.height = 'auto'; if (pr && pr.right - q.left > q.width) c.style.width = px(pr.right - q.left);
      return c;
    }
    var EH = 0.5 / T;
    nach();   /* die Farbkopien stehen; die Unterzeilen-Kopien unten werden wieder erst gesammelt, dann eingesetzt, dann gemessen */
    var AT = [];
    [[alt, FL.von], [akt, hier]].forEach(function (p) {
      var a = p[0], o = p[1] && L.e[p[1]]; if (!a || !o || !o.tx) return; var jetzt = texte(a), el = schriften(a);
      jetzt.forEach(function (x, i) {
        if (!(i < o.tx.length && x && o.tx[i] && x !== o.tx[i])) return;
        var e = el[i], dkN = KL.get(e), hell = altText(e, o.tx[i], stil(e)); if (!hell) return;
        var dunkel = dkN ? altText(e, o.tx[i], stil(dkN)) : null;
        AT.push([e, dkN, hell, dunkel]);
      });
    });
    nach();
    AT.forEach(function (j) {
        var e = j[0], dkN = j[1], hell = j[2], dunkel = j[3];
        var hN = e.getBoundingClientRect().height, hA = hell.getBoundingClientRect().height;
        var sw = hA > hN + 1 ? O1 : O2;
        var an1 = [[0, 0], [sw, 0], [sw + EH, 1], [1, 1]], weg1 = [[0, 1], [sw, 1], [sw + EH, 0], [1, 0]];
        (OPX.get(e) || []).slice().forEach(function (q) { spur(hell, q); }); if (dunkel) (OPX.get(dkN) || []).slice().forEach(function (q) { spur(dunkel, q); });
        if (dkN && !dunkel) spur(hell, [[0, 1], [1, 1]]);
        spur(e, an1); if (dkN) spur(dkN, an1); spur(hell, weg1); if (dunkel) spur(dunkel, weg1);
    });
    /* das neue Untermenü bleibt zu, bis das Gold angekommen ist, dann klappt es auf */
    var u = untermenue(akt); FL.sig = sig(w); FL.sigS = sigRoll();
    if (u) {
      /* C: der Raum öffnet sich genau so schnell, wie die Einträge darunter wandern; die Unterpunkte bleiben dabei unsichtbar */
      var zu = 'inset(0 0 ' + px(Math.max(huNeu, u.offsetHeight) + 8) + ' 0)';
      an(u, [{ clipPath: zu, opacity: 0, offset: 0 }, { clipPath: zu, opacity: 0, offset: O2 - 0.0001 }, { clipPath: zu, opacity: 1, offset: O2, easing: EZ }, { clipPath: 'inset(0 0 0px 0)', opacity: 1, offset: O3 }, { clipPath: 'none', opacity: 1, offset: 1 }]);
      /* D: jeder Unterpunkt blendet ein (Deckkraft und ein kleiner Weg, gleiche Dauer), sobald der wachsende Raum seine Mitte erreicht: kurz davor beginnt
         das Einblenden, damit er beim Freiwerden schon zu sehen ist. Vorher blendeten die Unterpunkte erst ein, als der Raum ganz offen war:
         rund 0,2 s stand ein leerer Block von bis zu 245 px in der Leiste (Robert 06.12.2026, Safari: «so ein leerraum an der seitenzeile») */
      var tl = teile(u), n = tl.length, dau = 200, uR = u.getBoundingClientRect(), uH = u.offsetHeight, zH = Math.max(huNeu, uH) + 8, vor0 = 60;
      tl.forEach(function (x, i) { var xr = x.getBoundingClientRect(), mi = Math.max(0, Math.min(uH, xr.top + xr.height / 2 - uR.top)), frei = O2 + ezZu(Math.max(0, Math.min(1, 1 - (uH - mi) / zH))) * (O3 - O2);
        var a0 = Math.max(O2, frei - vor0 / T), a1 = Math.min(1, a0 + dau / T);
        /* sticker-F31 (09.12.2026): kein Einblenden mehr. Das Einblenden lief dem wachsenden Raum nach (Chrome 1440: zwei Bilder lang ein leerer Streifen
           unter «Overview» bzw. unter dem Eintrag); jetzt stehen die Unterpunkte voll da und der wachsende Raum (clip-path oben) gibt sie frei, Zeile um Zeile. */
        void a1; });
    }
    if (g && !L.g) an(g, [{ opacity: 0, offset: 0 }, { opacity: 0, offset: O1, easing: EZ }, { opacity: 1, offset: O2 }, { opacity: 1, offset: 1 }].map(function (k) { k.translate = '0 0'; return k; }));   /* kam ohne Gold: es blendet in Schritt 2 ein */
    if (g && L.g) {
      var r = gr, m = new DOMMatrixReadOnly(gs === 'none' ? undefined : gs);
      /* Gold mit eigener Schrift wird nie verzerrt (Schrift bleibt ganz lesbar), nur verschoben */
      var schrift = g.children.length > 0 || g.textContent.trim().length > 0;
      var sx = !schrift && r.width ? L.g.w / r.width : 1, sy = !schrift && r.height ? L.g.h / r.height : 1;
      var p0x = r.left - m.e, p0y = r.top - m.f;
      var dx = L.g.x - (p0x + sx * (r.left - p0x)), dy = L.g.y - (p0y + sy * (r.top - p0y));
      var drin = akt && akt.contains(g);
      an(g, vier(0, 1, 2, 3, function (i) {
        var alt = i < 2, k = drin ? dAkt[i] : 0;
        return { transformOrigin: '0 0', translate: px(alt ? dx : 0) + ' ' + px((alt ? dy : 0) - k), scale: alt ? sx.toFixed(4) + ' ' + sy.toFixed(4) : '1 1' };
      }));
      /* Menus: das Gold enthält Ziffer, Name und Unterzeile. Sie fahren nie mit dem Gold über andere Einträge, sie bleiben in ihrer Zeile (Robert 18:05) */
      if (schrift) [].slice.call(g.children).forEach(function (c) { if (c.classList.contains('sch-dk')) return; an(c, vier(0, 1, 2, 3, function (i) { var alt = i < 2, k = drin ? dAkt[i] : 0; return { translate: px(alt ? -dx : 0) + ' ' + px((alt ? -dy : 0) + k) }; })); });
    }
    OPX.forEach(function (sp, el) {
      var os = [0, 1]; sp.forEach(function (q) { q.forEach(function (e) { os.push(e[0]); }); }); os.sort(function (a, b) { return a - b; });
      var kf = []; os.forEach(function (o, k) { if (k && o - os[k - 1] < 1e-5 && kf.length) return; var v = 1; sp.forEach(function (q) { v *= wert(q, o); }); kf.push({ offset: o, opacity: Math.round(v * 1000) / 1000, translate: '0 0' }); });   /* im selben Takt wie Gold und Einträge */
      kf.forEach(function (e, k) { var n = kf[k + 1]; if (n && n.offset - e.offset <= 2.5 / T && n.opacity !== e.opacity) e.easing = 'step-end'; });   /* harte Wechsel springen ohne Zwischenwert: nie zwei Fassungen halb zu sehen (Robert 18:05); echte Überblendungen bleiben */
      an(el, kf);
    });
    zeit();
    if (FL.wacht) beobAn(l, w);
  }
  /* gemeinsam-F12: ist die Leiste beim Ansetzen noch unvollständig, wird im nächsten Bild noch einmal angesetzt (nur so lange, höchstens 4 s); sonst läuft keine Schleife */
  function flipNochmal() {
    if (FL.aus || FL.nochmal) return; FL.warte0 = FL.warte0 || performance.now(); if (performance.now() - FL.warte0 > 4000) return;
    FL.nochmal = 1; requestAnimationFrame(function () { FL.nochmal = 0; if (!FL.aus && (!FL.liste || !FL.liste.isConnected)) flipBau('unvollstaendig'); });
  }
  /* Steht die Leiste noch so im Dokument, wie die Bewegung angesetzt wurde? Liest nur das Dokument, misst nichts (kein Layout). */
  function strukturGleich() {
    if (!FL.liste || !FL.liste.isConnected) return false;
    if (FL.liste.children.length !== FL.nK) return false;
    if (FL.nU !== undefined && unterZahl({ liste: FL.liste }) !== FL.nU) return false;
    for (var i = 0; i < FL.anis.length; i++) { var t = FL.anis[i].effect && FL.anis[i].effect.target; if (t && !t.isConnected) return false; }
    return true;
  }
  /* gemeinsam-F12 (09.12.2026): Beobachter nur an der Leiste selbst (und an den direkten Kindern ihrer Vorfahren, falls die Leiste ersetzt wird), nicht mehr
     am ganzen Dokument. Bei einem Schub von Änderungen wird nur das Dokument gelesen (strukturGleich), nichts gemessen; ändert sich eine Grösse
     (Schrift geladen, Eintrag höher, Kopf höher), meldet das der ResizeObserver nach dem Layout und noch vor dem Zeichnen desselben Bildes. */
  function beobAn(l, w) {
    if (FL.aus) return;
    if (FL.bl !== l) {
      FL.bl = l;
      if (!FL.beob) { var plan = 0; FL.beob = new MutationObserver(function () { if (plan) return; plan = 1; Promise.resolve().then(function () { plan = 0; if (FL.aus) return; if (leisteHalten.pruef) leisteHalten.pruef(); if (!strukturGleich()) flipBau('Umbau'); }); }); }
      else FL.beob.disconnect();
      FL.beob.observe(l, { childList: true, subtree: true });
      for (var e = l.parentNode; e && e.nodeType === 1; e = e.parentNode) FL.beob.observe(e, { childList: true });
    }
    if (!window.ResizeObserver) return;
    try {
      if (!FL.ro) FL.ro = new ResizeObserver(function () { if (FL.aus) return; var l = leiste(), w = l && werkliste(l); if (w && (w.liste !== FL.liste || sigAnders(w))) flipBau('Groesse ' + FL.sigS + ':' + FL.sig + ' > ' + sigRoll() + ':' + sig(w)); });   /* noch vor dem Zeichnen dieses Bildes: nie ein Bild mit alter Bewegung */
      else FL.ro.disconnect();
      Array.prototype.forEach.call(w.liste.children, function (k) { FL.ro.observe(k); });
      var g = gold(w); if (g && g.parentElement !== w.liste) FL.ro.observe(g);
      /* auch der Kopf über der Liste (Logo, «Tools»): wächst er, wenn die Schrift geladen ist, setzt die Bewegung noch vor dem Zeichnen neu an */
      for (var e1 = w.liste; e1 && e1 !== l && l.contains(e1); e1 = e1.parentElement) for (var v1 = e1.previousElementSibling; v1; v1 = v1.previousElementSibling) FL.ro.observe(v1);
    } catch (x) {}
  }
  function jetzt() { return Math.min(T - 1, performance.now() - FL.t0); }
  /* Vor dem Start steht die neue Leiste schon im Zustand nach Schritt 1, genau wie die alte (zugeklappt) */
  /* Nur für Prüfungen: sessionStorage «sch-halt» = Zeitpunkt (ms) hält die Leiste dort an und zeigt die neue Seite ohne Übergang (Standbild für Aufnahmen) */
  var HALT = 0; try { HALT = +(sessionStorage.getItem('sch-halt') || 0); if (HALT && ankunft) sessionStorage.removeItem('sch-halt'); else HALT = 0; } catch (x) {}
  function zeit() { if (HALT && FL.lauf) { FL.anis.forEach(function (a) { a.currentTime = HALT; a.pause(); }); return; } FL.anis.forEach(function (a) { if (FL.lauf && FL.pause) { a.currentTime = Math.min(T - 1, FL.pause - FL.t0); a.pause(); } else if (FL.lauf) { a.currentTime = jetzt(); a.play(); } else { a.currentTime = P1; a.pause(); } }); }
  /* Kennung der Leiste: zeigt ein Werkzeug sein Untermenü erst später (Klasse am <html>, Neubau), wird die Bewegung neu angesetzt */
  /* Lage der Liste in der Leiste (nur Aufbau, ohne Bewegung): lädt die Schrift erst nach dem Erscheinen der Leiste, wird der Kopf höher und die Liste rückt nach unten.
     Ohne Nachmessung stand «Website» rund 50 ms lang 72 px zu tief unter «keys 1–8» (Chromium, 07.12.2026) */
  function obenIn(e) { var y = 0; for (; e && e.tagName !== 'ASIDE' && e !== document.body; e = e.offsetParent) y += e.offsetTop; return Math.round(y); }
  function sigRoll() { return leisteHalten.k ? Math.round(leisteHalten.k.scrollTop) : 0; }
  /* gemeinsam-F41: die Scrolllage der Leiste zählt erst ab 4 px Unterschied (in Firefox schwankt sie während der Bewegung um 1 bis 2 px: die Bewegung wurde bis zu 29-mal neu angesetzt) */
  function sigAnders(w) { return sig(w) !== FL.sig || Math.abs(sigRoll() - (FL.sigS || 0)) > 3; }
  function sig(w) { var u = untermenue(w.e[hier]), g = gold(w); return obenIn(w.liste) + ':' + w.liste.children.length + ':' + (function () { var l = leiste(); return l ? unterListe(w, l).length : 0; })() + ':' + (u ? Math.round(u.offsetHeight) : 0) + ':' + Object.keys(w.e).map(function (t) { return w.e[t].offsetHeight; }).join(',')
      + (g ? ':' + g.offsetWidth + 'x' + g.offsetHeight + ':' + (g.style.transform || '') : '');   /* das Werkzeug setzt sein Gold (Grösse, Lage) teils erst nach dem Tausch: dann wird neu angesetzt */ }
  /* Nur wenn sich an der Leiste etwas ändert (Klasse am <html>, Grösse der Einträge), wird nachgemessen: keine Messung in jedem Bild */
  var wPlan = 0;
  function wache() {
    if (FL.aus || wPlan) return; wPlan = 1;
    requestAnimationFrame(function () { wPlan = 0; if (FL.aus) return; var l = leiste(), w = l && werkliste(l); if (w && (w.liste !== FL.liste || sigAnders(w))) flipBau('Klasse ' + FL.sigS + ':' + FL.sig + ' > ' + sigRoll() + ':' + sig(w)); });
  }
  /* Sitzt die Bewegung an der heutigen, vollständigen Leiste? Sonst wird sie sofort neu angesetzt (Robert 12:51/13:30: nie zwei Lagen Einträge) */
  function flipSitzt() {
    if (!FL.L) return true;
    var l = leiste(), w = l && werkliste(l);
    if (!w || !w.e[hier]) return false;
    if (w.liste !== FL.liste || sigAnders(w) || FL.anis.some(function (a) { var t = a.effect && a.effect.target; return t && !t.isConnected; })) { flipBau(); return w.liste === FL.liste && !sigAnders(w); }
    return true;
  }
  function flipStart() {
    if (!FL.L || FL.aus || FL.wacht) return;
    /* Baut das Werkzeug seine Leiste erst nach dem Tausch (Stickers), wartet der Start Bild für Bild auf sie; sonst liefen Wache und Nachmessung nie (07.12.2026) */
    var l = leiste(); if (!l) { FL.warte = FL.warte || performance.now(); if (performance.now() - FL.warte < 3000) requestAnimationFrame(flipStart); return; }
    FL.wacht = true;
    flipBau();
    /* gemeinsam-F12 (09.12.2026): keine Schleife in jedem Bild mehr. Wird der Knoten der Liste ersetzt oder kommt der Teil unter der Liste später dazu,
       meldet es der Beobachter der Leiste (beobAn) im selben Schub, noch vor dem Zeichnen. */
    FL.html = new MutationObserver(wache); FL.html.observe(html, { attributes: true, attributeFilter: ['class'] });
    if (FL.liste) { var w0 = werkliste(l); if (w0) beobAn(l, w0); }
  }
  /* Schritt 1 ist auf der alten Seite gelaufen: die neue Leiste beginnt mit Schritt 2 */
  function flipLos() {
    if (FL.lauf) return;
    FL.lauf = true; FL.t0 = performance.now() - P1; zeit();
    if (HALT) { try { window.__schVT && window.__schVT.skipTransition(); } catch (x) {} window.__schStand = HALT; return; }
    (function ende() { if (FL.pause || performance.now() - FL.t0 < T + 80) return setTimeout(ende, 50); flipEnde(); })();
  }
  /* Ist die neue Leiste wirklich zu sehen (keine verborgene Seite darum), tritt sie an die Stelle der alten, dann Schritt 2 */
  function leisteSichtbar(l) { for (var e = l; e && e.nodeType === 1; e = e.parentElement) { var cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.99) return false; } return true; }
  /* Die Wortmarke der Leiste ist ein Bild: die neue Leiste tritt erst an, wenn ihre Bilder geladen sind (Robert 06.12.2026: Logo fehlte im zweiten Bild) */
  /* Auch Bilder aus CSS (mask-image, background-image), z. B. die Wortmarke im Brand book: einmal je Leiste gesammelt und vorgeladen */
  var cssBild = {}, cssListe = typeof WeakMap === 'function' ? new WeakMap() : null;
  function cssBilderDa(l) {
    if (!cssListe) return true; var u = cssListe.get(l);
    if (!u) { u = []; [l].concat([].slice.call(l.querySelectorAll('*'))).forEach(function (e) { if (!e.getClientRects().length) return; var cs = getComputedStyle(e);
        [cs.maskImage, cs.webkitMaskImage, cs.backgroundImage].forEach(function (v) { if (!v || v === 'none') return; var re = /url\(["']?([^"')]+)["']?\)/g, mm; while ((mm = re.exec(v))) if (u.indexOf(mm[1]) < 0) u.push(mm[1]); }); });
      cssListe.set(l, u); u.forEach(function (x) { if (!cssBild[x]) { var im = new Image(); im.src = x; cssBild[x] = im; } }); }
    for (var i = 0; i < u.length; i++) { var im = cssBild[u[i]]; if (!(im.complete && (im.naturalWidth || /\.svg(\?|$)/i.test(u[i])))) return false; }
    return true;
  }
  function bilderDa(l) { var im = l.querySelectorAll('img'); for (var i = 0; i < im.length; i++) { if (im[i].getClientRects().length && im[i].loading !== 'lazy' && !(im[i].complete && im[i].naturalWidth)) return false; } return cssBilderDa(l); }   /* ein Bild ohne feste Grösse ist vor dem Laden 0 breit: zählt trotzdem */
  /* Das Standbild der alten Leiste steht höchstens 100 ms: danach ist immer die echte, klickbare Leiste zu sehen (Robert 17:22, Safari) */
  var GRENZE = 100;
  function leisteDa() {
    var t0 = performance.now(), n = 0;
    (function f() {
      var ok = true; try { var l = leiste(); ok = (!l || (leisteSichtbar(l) && bilderDa(l))) && leisteHalten(true) && flipSitzt(); } catch (x) { ok = true; }
      n = ok ? n + 1 : 0;   /* und sie steht schon auf der alten Lage */   /* zwei Bilder in Folge sichtbar: dann ist sie auch gezeichnet */
      if (n >= 2 || performance.now() - t0 > GRENZE) { html.classList.add('sch-leiste-da'); try { flipLos(); } catch (x) {} return; }
      requestAnimationFrame(f);
    })();
  }
  function durch() { if (--FL.offen <= 0 && FL.halt) { try { FL.halt.cancel(); } catch (x) {} FL.halt = null; } }
  function flipEnde() { festMachen(); durch(); FL.aus = true; if (FL.beob) FL.beob.disconnect(); if (FL.html) FL.html.disconnect(); if (FL.ro) FL.ro.disconnect(); document.querySelectorAll('.sch-reihe').forEach(function (e) { e.classList.remove('sch-reihe'); }); document.querySelectorAll('.sch-dk').forEach(function (e) { if (e.parentElement && !e.parentElement.classList.contains('sch-dk')) e.remove(); }); }

  var grund = '';
  /* Hat der Inhalt schon Text (mindestens 12 Zeichen)? Hört beim zwölften Zeichen auf; vorher wurde in jedem Bild die ganze Schrift des Inhalts zu einer Zeichenkette zusammengesetzt */
  function textDa(h) { var n = 0, tw = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), k; while ((k = tw.nextNode())) { n += k.nodeValue.replace(/\s+/g, '').length; if (n >= 12) return true; } return false; }
  /* gemeinsam-F12 (09.12.2026): erst alles, was ohne Messen geht (Klasse «auftakt», fehlender Inhalt, noch ladende Bilder); gemessen wird nur, wenn das stimmt,
     und nur an den Bildern, die noch laden (vorher getBoundingClientRect an jedem Bild der Seite, in jedem Bild) */
  function bereit() {
    if (/(^|\s)auftakt(\s|$)/.test(html.className)) { grund = 'auftakt'; return false; }
    if (!document.body) { grund = 'kein Inhalt'; return false; }
    var imgs = document.images, offen = [];
    for (var i = 0; i < imgs.length; i++) if (!(imgs[i].complete && imgs[i].naturalWidth)) offen.push(imgs[i]);
    var h = inhalt(); if (!h) { grund = 'kein Inhalt'; return false; }
    var a = getComputedStyle(document.body), b = getComputedStyle(h);
    if (+a.opacity < 0.99 || a.visibility === 'hidden') { grund = 'body unsichtbar'; return false; }
    if (+b.opacity < 0.99 || b.visibility === 'hidden') { grund = 'main unsichtbar'; return false; }
    /* gemeinsam-R2-N02: baut das Werkzeug seinen Inhalt erst per Skript (Brand book: #ansicht), ist ein leerer Inhalt noch nicht bereit; sonst stand kurz die Leiste neben einer leeren Fläche */
    if (!textDa(h)) { grund = 'Inhalt leer'; return false; }
    for (var j = 0; j < offen.length; j++) {
      var im = offen[j], r = im.getBoundingClientRect();
      if (r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth) { grund = 'Bild ' + (im.currentSrc || im.src).split('/').pop(); return false; }
    }
    grund = 'bereit'; return true;
  }
  /* gemeinsam-F12 (09.12.2026): geprüft wird nicht mehr in jedem Bild. Geprüft wird, wenn sich etwas tut, das die Seite bereit machen kann (ein Bild ist geladen,
     eine Klasse am <html> oder <body> ändert sich, ein Auftritt endet, DOMContentLoaded, load), und als Netz alle 50 ms; immer am Anfang eines Bildes, höchstens einmal je Bild.
     «dazu» ist eine weitere Bedingung (Zurück im Browser: die Leiste steht). */
  function warte(max, dazu) {
    return new Promise(function (res) {
      var t0 = performance.now(), aus = false, plan = 0, letzt = 0, uhr = 0, mo = null;
      var EV = [[document, 'load', true], [document, 'error', true], [document, 'animationend', true], [document, 'transitionend', true], [document, 'DOMContentLoaded', false], [window, 'load', false]];
      function ende() { if (aus) return; aus = true; clearInterval(uhr); if (mo) mo.disconnect(); EV.forEach(function (e) { e[0].removeEventListener(e[1], bald, e[2]); }); res(performance.now() - t0); }
      function pruef() { plan = 0; if (aus) return; letzt = performance.now(); if ((bereit() && (!dazu || dazu())) || letzt - t0 > max) ende(); }
      function bald() { if (aus || plan) return; plan = 1; requestAnimationFrame(pruef); }
      EV.forEach(function (e) { e[0].addEventListener(e[1], bald, e[2]); });
      try { mo = new MutationObserver(function () { bald(); if (document.body && !mo.b) { mo.b = 1; mo.observe(document.body, { attributes: true, attributeFilter: ['class'] }); } }); mo.observe(html, { attributes: true, attributeFilter: ['class'], childList: true }); if (document.body) { mo.b = 1; mo.observe(document.body, { attributes: true, attributeFilter: ['class'] }); } } catch (x) {}
      uhr = setInterval(function () { if (performance.now() - letzt >= 45) bald(); }, 50);
      pruef();
    });
  }
  /* gemeinsam-Zurück-dunkel (08.12.2026): Zurück ohne Seitenspeicher (Seite lädt neu, keine Marke der Schicht): das alte Bild bleibt deckend stehen,
     bis die neue Seite bereit ist (Inhalt, Bilder im Bild, Seitenleiste sichtbar), dann beendet die Schicht den Übergang: in einem Bild steht die neue Seite (wechsel.css sch-fremd hält bis dahin).
     Vorher ging die alte Seite in 160 ms weg und die neue kam erst danach: dazwischen fast schwarze Bilder (WebKit, Menus 29, Guests 44) */
  function fremdHalten(vt) {
    function leisteSteht() { var l = leiste(); if (!l) return true; var c = getComputedStyle(l), r = l.getBoundingClientRect(); return c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity >= 0.99 && r.width > 0; }
    vt.ready.then(function () {
      var an = document.getAnimations().filter(function (a) { return a.effect && a.effect.pseudoElement && a.effect.pseudoElement.indexOf('::view-transition') === 0; });
      an.forEach(function (a) { a.pause(); });
      var frei = false, t0 = performance.now();
      function los() { if (frei) return; frei = true; window.__schFremd = Math.round(performance.now() - t0) + ' ' + grund; try { vt.skipTransition(); } catch (x) { an.forEach(function (a) { try { a.play(); } catch (y) {} }); } }   /* in einem Bild zur lebenden Seite; sonst hielt eine Gruppe der alten Seite (sch-inhalt, 930 ms) den neuen Inhalt in WebKit bis zum Ende verborgen */
      setTimeout(los, 1600);   /* hängt etwas: nach spätestens 1,6 s kommt die neue Seite trotzdem */
      warte(1600, function () { return leisteSteht() || (grund = 'Leiste', false); }).then(los, los);
    }).catch(function (x) { window.__schAbbruch = x && x.message; });
  }
  /* sticker-F25 (08.12.2026): kommt die Seite beim Zurück aus dem Seitenspeicher, zeigt der Browser sie ein zweites Mal (pagereveal mit Übergang).
     Dann spielt die Schicht keinen Übergang: sie überspringt ihn und nimmt ihre Decke sofort weg (sonst Menus samt Leiste weg, drei Bilder fast schwarz) */
  var schonGezeigt = false, ausSpeicher = false;
  function uebergangAbbruch(x) { window.__schAbbruch = x && x.message; }
  addEventListener('pageshow', function (e) { if (e.persisted) { ausSpeicher = true; try { window.__schVT && window.__schVT.skipTransition(); } catch (x) {} ankunftAus(); html.classList.remove('sch-fremd', 'sch-vt', 'sch-ohne-leiste'); } });
  window.addEventListener('pagereveal', function (e) {
    var vt = e.viewTransition;
    if (vt) vt.ready.catch(uebergangAbbruch);   // auch beim frühen Überspringen und ohne Ankunftsmarke
    if (schonGezeigt || ausSpeicher) { ausSpeicher = false; window.__schSpeicher = (window.__schSpeicher || 0) + 1; if (vt) try { vt.skipTransition(); } catch (x) {} ankunftAus(); html.classList.remove('sch-fremd', 'sch-vt', 'sch-ohne-leiste'); return; }
    schonGezeigt = true;
    if (!vt) { ankunftAus(); html.classList.remove('sch-vt'); return; }   /* kein Übergang: auch sch-vt geht (blieb vorher stehen) */
    /* Wechsel von einem anderen Werkzeug ohne Marke (Zurück im Browser, Marke verloren): nie beide Seiten zugleich, die alte geht, dann kommt die neue (wechsel.css sch-fremd) */
    if (!ankunft) { var vonW = null; try { vonW = window.navigation && navigation.activation && navigation.activation.from && werk(navigation.activation.from.url); } catch (x) {} if (!vonW) vonW = werk(document.referrer); var gleich = false; try { var ac = window.navigation && navigation.activation; gleich = !!(ac && ac.from && ac.navigationType === 'replace' && new URL(ac.from.url).pathname === location.pathname); } catch (x) {}
      /* gemeinsam-R3-N03: ersetzt sich eine Seite selbst (Menus lädt nach dem Zurück aus dem Seitenspeicher frisch), hält die Schicht das alte Bild wie beim Zurück, bis die neue bereit ist */
      if ((vonW && vonW !== hier) || gleich) { html.classList.add('sch-fremd'); fremdHalten(vt); } vt.finished.finally(function () { html.classList.remove('sch-fremd'); }).catch(function (x) { window.__schAbbruch = x && x.message; }); }
    window.__schVT = vt; vt.finished.finally(function () { if (window.__schVT === vt) window.__schVT = null; }).catch(function (x) { window.__schAbbruch = x && x.message; }); radAn(vt);
    /* bureau-N04: bricht der Browser den Übergang ab (InvalidStateError), erscheint das nie als Seitenmeldung; der Grund bleibt für die Prüfung in __schAbbruch */
    if (vt.updateCallbackDone) vt.updateCallbackDone.catch(function (x) { window.__schAbbruch = x && x.message; });
    if (!ankunft) return;   /* Wechsel innerhalb eines Werkzeugs: nichts anfassen */
    endlosMarken();
    html.classList.add('sch-vt');
    /* Control panel hat keine Seitenleiste: kein Zuklappen des alten Untermenüs, die alte Seite ist ganz weg, bevor die neue kommt (Robert über Control panel-Chat, 06.12.2026) */
    if (hier === 'maison' || (m && m.von === 'maison')) html.classList.add('sch-ohne-leiste');
    var ohne = html.classList.contains('sch-ohne-leiste');
    var h = inhalt(), l = leiste();
    /* Ins oder aus dem Control panel gleitet der Inhalt nicht mit: er geht und kommt mit der ganzen Seite. Sonst wird der alte Inhalt auf die Breite des Control panels gezogen und liegt unter der alten Leiste (Robert 07.12.2026, 13:55) */
    if (!ohne) nenne(h, 'sch-inhalt');
    if (l && l !== h && !ohne) {
      /* Hält das Werkzeug seine Seite bis zu den Fotos verborgen (visibility), bleibt die Leiste selbst sichtbar: sie hat keine Fotos, sie ist fertig */
      /* Blendet das Werkzeug die Leiste beim Start kurz aus (display: none), bricht der Browser den Übergang ab: sie behält ihre Anzeige, bis er durch ist.
         Ist die Seite noch verborgen (Sticker bis zu den Fotos), steht so lange die alte Leiste (leisteDa). */
      l.style.setProperty('display', getComputedStyle(l).display, 'important'); SICHT.push(l);
      nenne(l, 'sch-leiste');
    }
    try { FL.L = JSON.parse(sessionStorage.getItem('sch-lage') || 'null'); sessionStorage.removeItem('sch-lage'); } catch (x) {} if (ohne) FL.L = null;
    FL.von = m && m.von;
    leisteHalten();
    flipStart();
    vt.ready.then(function () {
      /* Der Inhalt wartet, bis das neue Werkzeug bereit ist; die Seitenleiste läuft sofort weiter (sie ist schon da) */
      var an = document.getAnimations().filter(function (a) { return FL.anis.indexOf(a) < 0 && a.effect && a.effect.pseudoElement && a.effect.pseudoElement.indexOf('::view-transition') === 0; });
      an.forEach(function (a) { a.pause(); });
      FL.offen = 2;
      var frei = false; function los(ms) { if (frei) return; frei = true; window.__schHalt = Math.round(ms || 0); window.__schGrund = grund; an.forEach(function (a) { try { a.play(); } catch (x) {} }); try { durch(); } catch (x) {} }
      setTimeout(function () { los(1700); }, 1700);   /* auch wenn etwas hängt: der Inhalt läuft nach spätestens 1,7 s weiter */
      try { if (!ohne) leisteDa(); else flipLos(); } catch (x) { html.classList.add('sch-leiste-da'); try { flipLos(); } catch (y) {} }
      warte(1600).then(los, function () { los(1600); });
    }).catch(function (x) { window.__schAbbruch = x && x.message; html.classList.add('sch-leiste-da'); flipLos(); });
    var tf = performance.now(); vt.finished.then(function () { window.__schEnde = Math.round(performance.now() - tf); }, function () {});
    vt.finished.finally(function () { entnenne(); setTimeout(ankunftAus, 60); }).catch(function (x) { window.__schAbbruch = x && x.message; });
  });
  var rueckfall = function () { if (rueckfall.war) return; rueckfall.war = 1; var hing = html.classList.contains('nl-ankunft'); ankunftAus(); if (hing && !window.__schVT) html.classList.remove('sch-vt'); html.classList.add('sch-leiste-da'); try { window.__schVT && window.__schVT.skipTransition(); } catch (x) {} if (!FL.lauf) flipLos(); };
  if (ankunft) setTimeout(rueckfall, 3500); /* Rückfall ohne Übergang */
  /* gemeinsam-F41: Browser ohne Seitenübergang (Firefox) warten nicht 3,5 s: die Seite steht nach «load», 0,4 s später gelten wieder die eigenen Bewegungen des Werkzeugs */
  if (ankunft && !MITVT) window.addEventListener('load', function () { setTimeout(rueckfall, 400); });
  /* WebKit: Leiste (Robert 14.12.2026, «muss noch smoother sein»). Ohne Seitenübergang gibt es kein Standbild der alten Leiste: die neue Leiste steht im ersten Bild
     auf der Lage der alten (flipStart) und gleitet von dort an ihr Ziel (Gold, Einträge, neues Untermenü), sobald sie zu sehen ist (leisteDa, höchstens 100 ms). */
  if (WEBKIT && ankunft) try {
    FL.L = JSON.parse(sessionStorage.getItem('sch-lage') || 'null'); sessionStorage.removeItem('sch-lage');
    if (hier === 'maison' || (m && m.von === 'maison')) FL.L = null;
    FL.von = m && m.von; FL.offen = 0;
    if (FL.L) { leisteHalten(); flipStart();
      (function wkL(n) { if (leiste() || n > 120) { try { leisteDa(); } catch (x) { try { flipLos(); } catch (y) {} } } else requestAnimationFrame(function () { wkL(n + 1); }); })(0); }
  } catch (x) { window.__schWkLeiste = x && x.message; }

  window.addEventListener('pageswap', function (e) {
    if (!e.viewTransition) return;
    e.viewTransition.ready.catch(uebergangAbbruch);
    var zu = null;
    try { zu = e.activation && e.activation.entry && werk(e.activation.entry.url); } catch (x) {}
    var mm = null; try { mm = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (x) {}
    if (!zu && mm && mm.von === hier && Date.now() - mm.t < 8000) zu = mm.zu;
    if (!zu || zu === hier || still) return;
    /* Das Standbild der alten Leiste zeigt das Untermenü immer ganz zugeklappt: hinkt das Zuklappen hinterher (Safari), wird es hier beendet, bevor das Bild entsteht (Robert 17:3x: Untermenüs überblendeten sich beim Wechsel der Werkzeuge) */
    try { sessionStorage.setItem('sch-swap', ALT.map(function (a) { return Math.round(a.currentTime || 0); }).join(',') + ' @' + Math.round(performance.now())); ALT.forEach(function (a) { try { a.finish(); } catch (x) {} }); } catch (x) {}   /* sch-swap: wie weit das Zuklappen beim Standbild war (Prüfung) */
    html.classList.add('sch-vt');
    var h = inhalt(), l = leiste();
    /* bureau-N07/N08 (09.12.2026): Inhalt und Leiste bekommen ihre Namen nur, wenn die neue Seite mit der Marke ankommt und dieselben Namen setzt.
       Ohne Marke (Adresse, Zurück, Vor) hält die neue Seite das ganze alte Bild (fremdHalten); Gruppen nur auf der alten Seite liessen WebKit abstürzen
       und Chromium übersprang den Übergang (Website nach Menus, «Transition was skipped») */
    var mitMarke = !!(mm && mm.von === hier && mm.zu === zu && Date.now() - mm.t < 8000);
    if (mitMarke && zu !== 'maison' && hier !== 'maison') nenne(h, 'sch-inhalt');   /* Control panel: der Inhalt geht mit der ganzen Seite (siehe pagereveal) */
    if (mitMarke && l && l !== h && zu !== 'maison' && hier !== 'maison') {
      nenne(l, 'sch-leiste');
      if (!(mm && mm.von === hier && Date.now() - mm.t < 8000)) try { sessionStorage.setItem('sch-lage', JSON.stringify(lage())); } catch (x) {}
    }
  });

  /* gemeinsam-F56 (09.12.2026): das gebaute Control panel trägt feste Adressen der Werkzeug-Server (http://127.0.0.1:9791 … 9799). Läuft die Seite über das Tor
     (ein anderer Port auf diesem Rechner), zeigen diese Links auf dieselbe Adresse wie das Tor; sonst verliess ein Klick das Tor und es gab keinen Wechsel. */
  var PORTE = /^979[1-9]$/, TOR = /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && !PORTE.test(location.port) && !window.SCH_DIREKT;
  function torAdresse(a) {
    if (!TOR || !a || !a.href) return;
    try { var u = new URL(a.href); if (/^(127\.0\.0\.1|localhost)$/.test(u.hostname) && PORTE.test(u.port) && werk(u.href) && u.origin !== location.origin) a.href = location.origin + u.pathname + u.search + u.hash; } catch (x) {}
  }
  if (TOR) { var torAlle = function () { Array.prototype.forEach.call(document.querySelectorAll('a[href^="http://127.0.0.1:979"], a[href^="http://localhost:979"]'), torAdresse); };
    document.addEventListener('DOMContentLoaded', torAlle); window.addEventListener('load', torAlle);
    document.addEventListener('pointerover', function (e) { torAdresse(e.target && e.target.closest && e.target.closest('a[href]')); }, true); }
  function ziel(ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    torAdresse(a);
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return null;
    var z = werk(a.href);
    if (!z || z === hier) return null;
    var u = new URL(a.href, location.href);
    if (u.origin !== location.origin) return null;
    return { a: a, z: z, u: u };
  }
  var vorrat = {};
  /* Nachprüfung 08.12.2026, bureau-N05: WebKit meldete beim ersten Wechsel jeden noch laufenden Vorlade-Abruf als «… due to access control checks»,
     weil der Seitenwechsel ihn abbrach. Die Schicht bricht ihre eigenen Abrufe jetzt selbst ab, sobald der Wechsel beginnt; Fertiges bleibt im Speicher des Browsers. */
  var vorStopp = typeof AbortController === 'function' ? new AbortController() : null;
  function vorOpt() { return vorStopp ? { credentials: 'same-origin', signal: vorStopp.signal } : { credentials: 'same-origin' }; }
  function vorHalt() { if (vorStopp && !vorStopp.signal.aborted) { window.__schVorHalt = (window.__schVorHalt || 0) + 1; try { vorStopp.abort(); } catch (x) {} } }
  ['pageswap', 'pagehide', 'beforeunload'].forEach(function (typ) { window.addEventListener(typ, vorHalt); });
  function vorladen(href) {
    var key = href.split('#')[0];
    if (vorrat[key] || vorStopp && vorStopp.signal.aborted) return; vorrat[key] = 1;
    fetch(key, vorOpt()).then(function (r) { return r.text(); }).then(function (t) {
      var d = new DOMParser().parseFromString(t, 'text/html'), base = new URL(key, location.href), n = 0;
      /* gemeinsam-F11: nur Stile und vorgemerkte Bilder und Schriften der Zielseite, keine Skripte, höchstens 4 weitere Bilder */
      d.querySelectorAll('link[rel~="stylesheet"][href], link[rel="preload"][href]').forEach(function (x) {
        var as = x.getAttribute('as'), u = new URL(x.getAttribute('href'), base).href;
        if (as === 'image') { var p = new Image(); p.src = u; } else if (!as || as === 'style' || as === 'font') fetch(u, vorOpt()).catch(function () {});
      });
      d.querySelectorAll('img[src]').forEach(function (i) { if (n++ < 4) { var p = new Image(); p.decoding = 'async'; p.src = new URL(i.getAttribute('src'), base).href; } });
    }).catch(function () {});
  }
  /* gemeinsam-F11: vorgeladen wird nur bei Absicht: Zeiger 150 ms auf demselben Eintrag, Fokus mit der Tastatur oder Drücken; Vorbeifahren lädt nichts */
  var vorUhr = 0, vorA = null;
  window.addEventListener('pointerover', function (ev) {
    var z = ziel(ev); if (!z) return; if (z.a === vorA) return;
    clearTimeout(vorUhr); vorA = z.a;
    vorUhr = setTimeout(function () { vorladen(z.u.href); }, 150);
  }, { capture: true, passive: true });
  window.addEventListener('pointerout', function (ev) {
    if (!vorA || (ev.relatedTarget && vorA.contains(ev.relatedTarget))) return;
    clearTimeout(vorUhr); vorA = null;
  }, { capture: true, passive: true });
  ['focusin', 'pointerdown', 'touchstart'].forEach(function (typ) {
    window.addEventListener(typ, function (ev) { var z = ziel(ev); if (z) { clearTimeout(vorUhr); vorladen(z.u.href); } }, { capture: true, passive: true });
  });
  /* Drücken auf einen Eintrag eines anderen Werkzeugs: eigener alter Wechsel-Code der Werkzeuge läuft nicht mehr (er verschob das Gold),
     die Lage der Leiste wird jetzt gemerkt, bevor sich etwas bewegt */
  var frueh = null;
  ['pointerdown', 'mousedown', 'touchstart'].forEach(function (typ) {
    window.addEventListener(typ, function (ev) {
      if (ev.button > 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      var z = ziel(ev); if (!z) return;
      ev.stopImmediatePropagation();
      /* gemeinsam-F28: beim Drücken wird einmal gemessen (Lage, Schrift, scrollender Kasten); der Klick misst nicht ein zweites Mal */
      if (typ !== 'mousedown' || !frueh || Date.now() - frueh.t > 1500) { if (!massAlt && MASS) frueh = { t: Date.now(), l: MASS.l, k: MASS.k, ls: MASS.k ? MASS.k.scrollTop : null }; else { var lf = leiste(), kf = leistenKasten(lf); frueh = { t: Date.now(), l: lage(), k: kf, ls: kf ? kf.scrollTop : null }; } }   /* gemeinsam-F28: gemerkte Masse */
    }, { capture: true, passive: true });
  });
  /* Klick, solange ein Übergang läuft: der Browser schickt ihn ans html-Element (die Übergangsbilder liegen über der Seite), er ginge verloren.
     Der Übergang wird sofort beendet und der Klick geht an das, was unter dem Zeiger steht (Robert 13:41: Brand book liess sich nicht anklicken) */
  /* auch die eigenen Übergänge der Werkzeuge (Reiter, Unterpunkte) merken: ein Klick währenddessen geht sonst ebenso verloren */
  if (document.startViewTransition && !document.startViewTransition.__sch) {
    var svt = document.startViewTransition;
    document.startViewTransition = function () { var v = svt.apply(document, arguments); try { window.__schVT = v; v.finished.finally(function () { if (window.__schVT === v) window.__schVT = null; }).catch(function (x) { window.__schAbbruch = x && x.message; }); if (v.updateCallbackDone) v.updateCallbackDone.catch(function (x) { window.__schAbbruch = x && x.message; }); if (v.ready) v.ready.catch(function (x) { window.__schAbbruch = x && x.message; }); radAn(v); } catch (e) {} return v; };
    document.startViewTransition.__sch = 1;
  }
  /* Ist das Element an diesem Punkt zu sehen? (Deckkraft der Kette, Zuschnitt durch overflow und clip-path inset bis zur Leiste) */
  function sichtbarBei(e, x, y, bis) {
    var op = 1;
    for (var z = e; z && z.nodeType === 1; z = z.parentElement) {
      var cs = getComputedStyle(z); op *= +cs.opacity; if (op <= 0.05 || cs.visibility === 'hidden' || cs.display === 'none') return false;
      if (z !== e && (cs.overflowX !== 'visible' || cs.overflowY !== 'visible')) { var q = z.getBoundingClientRect(); if (x < q.left || x > q.right || y < q.top || y > q.bottom) return false; }
      var m = /^inset\(([^)]*)\)/.exec(cs.clipPath);
      if (m) { var v = m[1].split(/\s+round\s+/)[0].trim().split(/\s+/).map(parseFloat); if (v.length === 1) v = [v[0], v[0], v[0], v[0]]; else if (v.length === 2) v = [v[0], v[1], v[0], v[1]]; else if (v.length === 3) v = [v[0], v[1], v[2], v[1]];
        var c = z.getBoundingClientRect(); if (x < c.left + v[3] || x > c.right - v[1] || y < c.top + v[0] || y > c.bottom - v[2]) return false; }
      if (z === bis) break;
    }
    return true;
  }
  window.addEventListener('click', function (ev) {
    var v = window.__schVT; if (!v || !ev.isTrusted || ev.target !== html) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    var x = ev.clientX, y = ev.clientY, o = { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y, screenX: ev.screenX, screenY: ev.screenY, button: 0, detail: 1 };
    /* Ziel jetzt bestimmen, wo es in diesem Bild steht: die Leiste ist echt (nicht als Bild) zu sehen, ihre Einträge bewegen sich noch */
    var fest = null, l = leiste();
    if (l) [].slice.call(l.querySelectorAll('a[href], button, [role="button"], [role="tab"], summary, label')).forEach(function (e) {
      var r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || x < r.left || x > r.right || y < r.top || y > r.bottom || !sichtbarBei(e, x, y, l)) return;
      if (!fest || fest.contains(e) || r.width * r.height < fest.getBoundingClientRect().width * fest.getBoundingClientRect().height) fest = e;
    });
    try { sessionStorage.setItem('sch-weiter', (fest ? (fest.getAttribute('href') || fest.textContent.trim().slice(0, 20)) : 'Punkt') + ' @' + Math.round(performance.now())); } catch (e) {}
    try { v.skipTransition(); } catch (e) {}
    var fertig = false; function weiter() { if (fertig) return; fertig = true; requestAnimationFrame(function () {
      var el = fest && fest.isConnected ? fest : document.elementFromPoint(x, y); if (!el || el === html) return;
      ['pointerdown', 'mousedown', 'pointerup', 'mouseup'].forEach(function (t) { try { el.dispatchEvent(new (t.indexOf('pointer') === 0 && window.PointerEvent ? PointerEvent : MouseEvent)(t, o)); } catch (e) {} });
      el.dispatchEvent(new MouseEvent('click', o));
    }); }
    v.finished.then(weiter, weiter); setTimeout(weiter, 120);
  }, true);
  /* Rad, solange ein Übergang läuft: der Browser schickt es ans html-Element. Scrollt nicht die Seite, sondern ein Kasten (Print & feed, Stickers: .ms-haupt;
     Listen wie Drinks), ginge die Bewegung verloren, bis der Übergang durch ist (Oberchat 06.12.2026, Robert: «bis ich in der Seite selber drin scrollen kann»).
     Der Kasten unter dem Zeiger bekommt sie sofort; der Übergang läuft unverändert weiter. Der Hörer hängt nur während des Übergangs (sonst scrollt alles wie immer ohne ihn). */
  var radVT = null, radListe = null, radZiel = new Map();
  /* WebKit (Safari) scrollt die Seite selbst nicht, solange der Übergang läuft (gemessen 07.12.2026: Rad ab 0,12 s da, Seite scrollt erst nach 1,1–1,5 s).
     Dort bekommt die Seite das Rad wie ein Kasten sofort; Chromium scrollt die Seite selbst und bleibt unberührt. */
  var radWurzel = /Apple/.test(navigator.vendor || '');
  function radKaesten() {
    var o = [], alle = document.body ? document.body.getElementsByTagName('*') : [];
    for (var i = 0; i < alle.length; i++) { var e = alle[i]; if (e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2) { var cs = getComputedStyle(e); if (/(auto|scroll|overlay)/.test(cs.overflowY + ' ' + cs.overflowX)) o.push(e); } }
    return o;
  }
  function rad(ev) {
    var v = window.__schVT; if (!v || ev.target !== html || ev.ctrlKey || ev.defaultPrevented) return;
    var x = ev.clientX, y = ev.clientY, k = null, ka = Infinity, jetzt0 = performance.now();
    function such() { radListe.forEach(function (e) { if (!e.isConnected) return; var r = e.getBoundingClientRect(); if (x < r.left || x > r.right || y < r.top || y > r.bottom) return; var a = r.width * r.height; if (a < ka && sichtbarBei(e, x, y)) { k = e; ka = a; } }); }
    if (radVT !== v || !radListe) { radVT = v; radListe = radKaesten(); radKaesten.t = jetzt0; }
    such();
    /* das Werkzeug baut seinen Inhalt noch auf (der Kasten scrollt erst, wenn er gefüllt ist): höchstens alle 120 ms neu suchen */
    if (!k && jetzt0 - (radKaesten.t || 0) > 120) { radListe = radKaesten(); radKaesten.t = jetzt0; such(); }
    if (!k) { if (!radWurzel) return; k = document.scrollingElement || html; }   /* kein Kasten unter dem Zeiger: die Seite selbst scrollt (in WebKit über die Schicht) */
    var f = ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? k.clientHeight : 1, dy = ev.deltaY * f, dx = ev.deltaX * f;
    if (ev.shiftKey && !dx) { dx = dy; dy = 0; }
    var wurzel = k === document.scrollingElement || k === html;
    var kannY = dy && (dy > 0 ? (wurzel || k.scrollTop < k.scrollHeight - k.clientHeight - 1) : k.scrollTop > 0), kannX = dx && (dx > 0 ? k.scrollLeft < k.scrollWidth - k.clientWidth - 1 : k.scrollLeft > 0);
    if (!kannY && !kannX) return;   /* die Seite selbst nimmt das Rad auch, wenn sie im Moment noch nicht höher als das Fenster ist (Menus baut sie in diesem Augenblick neu): sie gleitet, sobald sie wächst */
    ev.preventDefault();
    if (Math.abs(dy) >= 50 && ev.deltaMode === 0 || ev.deltaMode > 0) {   /* Mausrad in Stufen: weich wie sonst auch, Stufen addieren sich */
      var z = radZiel.get(k); if (!z || z.aus || performance.now() - z.t > 350) { if (z) z.aus = true; z = { y: k.scrollTop, x: k.scrollLeft }; }
      z.y = Math.max(0, wurzel ? z.y + dy : Math.min(k.scrollHeight - k.clientHeight, z.y + dy)); z.x = Math.max(0, Math.min(k.scrollWidth - k.clientWidth, z.x + dx)); z.t = performance.now(); radZiel.set(k, z);
      radGleiten(k, z);
    } else { var z0 = radZiel.get(k); if (z0) z0.aus = true; radZiel.delete(k); k.scrollBy({ top: dy, left: dx, behavior: 'instant' }); }   /* Trackpad: jede kleine Bewegung sofort */
  }
  /* Weiches Gleiten zum Ziel, Bild für Bild von der Schicht geführt: das weiche Scrollen des Browsers begann bei jedem Radschritt neu und kam in WebKit
     während des Übergangs nur alle 100–150 ms voran (07.12.2026). Erster Schritt sofort, rund 170 ms bis 90 % des Wegs wie beim Mausrad sonst auch. */
  function radGleiten(k, z) {
    function schritt(f) {
      var maxY = Math.max(0, k.scrollHeight - k.clientHeight), maxX = Math.max(0, k.scrollWidth - k.clientWidth);
      var gekuerzt = k.scrollTop >= maxY - 1 && z.sy > maxY;   /* die Seite ist kürzer geworden und der Browser hat gekürzt: das ist kein fremdes Scrollen */
      if (z.sy != null && !gekuerzt && (Math.abs(k.scrollTop - z.sy) > 2 || Math.abs(k.scrollLeft - z.sx) > 2)) { z.aus = true; return false; }   /* jemand anders scrollt (Werkzeug, Browser): loslassen */
      if (z.cy == null) { z.cy = k.scrollTop; z.cx = k.scrollLeft; }
      z.cy = Math.min(z.cy, maxY); z.cx = Math.min(z.cx, maxX);
      var ty = Math.min(z.y, maxY), tx = Math.min(z.x, maxX);
      z.cy += (ty - z.cy) * f; z.cx += (tx - z.cx) * f;
      if (Math.abs(ty - z.cy) < 0.5) z.cy = ty; if (Math.abs(tx - z.cx) < 0.5) z.cx = tx;
      k.scrollTop = z.cy; k.scrollLeft = z.cx; z.sy = k.scrollTop; z.sx = k.scrollLeft;
      return !(z.cy === ty && z.cx === tx && z.y <= maxY);   /* weiter, solange das Ziel nicht erreicht ist oder die Seite noch wachsen muss */
    }
    if (z.lauf) return; z.lauf = true;
    var t = performance.now();
    if (!schritt(0.2)) { z.lauf = false; return; }
    (function g() { if (z.aus || performance.now() - z.t > 1500) { z.lauf = false; return; }
      requestAnimationFrame(function () { var n = performance.now(), f = 1 - Math.pow(0.8, Math.max(1, n - t) / 16.7); t = n; if (z.aus || !schritt(f)) { z.lauf = false; return; } g(); }); })();
  }
  function radAn(v) {
    if (!v) return; radVT = null; radListe = null;
    window.addEventListener('wheel', rad, { capture: true, passive: false });
    v.finished.finally(function () { if (window.__schVT && window.__schVT !== v) return; window.removeEventListener('wheel', rad, { capture: true }); radListe = null; }).catch(function (x) { window.__schAbbruch = x && x.message; });
  }
  window.addEventListener('click', function (ev) {
    if (ev.defaultPrevented && !ev.isTrusted) return;
    if (ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    var z = ziel(ev); if (!z) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    /* gemeinsam-F04: in WebKit ohne Übergang, ohne Zuklappen und ohne Marke: die neue Seite lädt sofort und steht wie beim direkten Aufruf */
    /* 14.12.2026: WebKit geht denselben Weg wie Chrome (Marke, Lage der Leiste, Zuklappen des alten Untermenüs); dazu blendet der alte Inhalt aus (sch-wk-raus).
       Bei «weniger Bewegung» wie bisher sofort. */
    if (WEBKIT && still) { if (!z.u.searchParams.has('von')) z.u.searchParams.set('von', hier); vorHalt(); location.assign(z.u.href); return; }
    if (WEBKIT) { if (window.__schWkGeht) return; window.__schWkGeht = 1; setTimeout(function () { window.__schWkGeht = 0; }, 1500);   /* zweiter Klick während des Ausblendens */
      html.classList.remove('sch-wk-ein', 'sch-wk-vor', 'sch-wk-still', 'sch-wk-ganz'); html.classList.add('sch-wk-raus'); if (z.z === 'maison' || hier === 'maison') html.classList.add('sch-wk-ganz'); }
    var dir = REIHE.indexOf(z.z) > REIHE.indexOf(hier) ? 1 : -1;
    try {
      var gemessen = frueh && Date.now() - frueh.t < 3000 && (!frueh.k || frueh.k.isConnected);
      var lk = gemessen ? frueh.k : leistenKasten(leiste()), lsv = lk ? lk.scrollTop : null;
      if (!lk) { var wl = werkliste(leiste()); for (var e1 = wl && wl.liste; e1 && e1 !== document.body; e1 = e1.parentElement) if (e1.scrollTop > 0) { lsv = e1.scrollTop; break; } }   /* auch eine Leiste, die nur per Fokus gescrollt wurde */
      sessionStorage.setItem(KEY, JSON.stringify({ von: hier, zu: z.z, dir: dir, t: Date.now(), ls: lsv !== null ? Math.round(lsv) : null }));
      if (!zuLaeuft()) {   /* beim zweiten Klick gilt die Lage, die der erste vor dem Zuklappen gemessen hat */
        var lg0 = frueh && Date.now() - frueh.t < 3000 ? frueh.l : lage();
        if (lg0 && !(gemessen && lg0 === frueh.l)) { var w0 = massFrisch() ? MASS.w : werkliste(leiste()); if (w0) { Object.keys(w0.e).forEach(function (t) { if (lg0.e[t]) lg0.e[t].tx = texte(w0.e[t]); }); txMerken(w0); } }   /* lage() hat Schrift und Unterzeilen beim Drücken schon gelesen und gemerkt */
        sessionStorage.setItem('sch-lage', JSON.stringify(lg0));
      }
    } catch (x) {}
    if (!z.u.searchParams.has('von')) z.u.searchParams.set('von', hier);
    /* Der Klick führt immer weiter, auch wenn das Zuklappen mitten im Wechsel scheitert (Robert 17:22: Brand book liess sich nicht öffnen) */
    var warten = 0; try { warten = (z.z !== 'maison' && hier !== 'maison') ? zuklappenAlt(z.z) : 0; } catch (x) { altZurueck(); warten = 0; }
    if (WEBKIT) warten = Math.max(warten || 0, 170);   /* der alte Inhalt ist ganz weg, bevor die neue Seite kommt */
    if (warten) setTimeout(function () { vorHalt(); location.assign(z.u.href); }, warten); else { vorHalt(); location.assign(z.u.href); }
  }, true);
})();
/* Entscheidungen Robert 08.12.2026 (Ankreuz-Karten 1 und 5), für alle neun Werkzeuge gleich:
   - Reiterwechsel kürzer: nach einem Klick in eine Reiterleiste läuft der Auftritt des neuen Inhalts in etwa einer halben Sekunde
     (Staffel und Dauer zusammen gestaucht). Der erste Auftritt beim Öffnen bleibt, Seitenleiste, Reiterleiste und Goldknopf bleiben.
   - Wiederkehr ohne Unschärfe (reception-F45): hat ein Stück seinen Auftritt einmal gespielt, kommt es beim Wiederkehren ohne Unschärfe;
     der volle Auftritt mit Unschärfe nur beim ersten Mal. */
(function () {
  if (window.__schEntsch) return; window.__schEntsch = 1;
  var REITER = '[role="tablist"], .dx-tabs, .tabs, .nl-tabs, .dk-tabs, #msNav, .dx-lx-tabs, #reiter';   /* carte-F69: #reiter (Menus) */
  var ZIEL = 500, bis = 0, gesehen = new WeakSet(), gespielt = new WeakSet();
  function ruhig(t) { return !t || !t.closest || t.closest('aside, .wo-rand, .dx-rail, ' + REITER); }
  /* carte-F69 (09.12.2026): auch Bewegungen an ::before/::after (Foto-Zoom in Menus) werden gekürzt; nie die des Seitenübergangs */
  function zeiten(a) { var e = a.effect; if (!e || !e.target || (e.pseudoElement && e.pseudoElement.indexOf('::view-transition') === 0)) return null; var t = e.getComputedTiming(); if (!isFinite(t.activeDuration) || t.iterations === Infinity) return null; return t; }
  function ohneUnschaerfe(a) {
    var e = a.effect, k; try { k = e.getKeyframes(); } catch (x) { return; }
    if (!k.some(function (f) { return f.filter && /blur/.test(f.filter); })) return;
    try { e.setKeyframes(k.map(function (f) { var g = {}; for (var n in f) if (n !== 'filter' && n !== 'computedOffset') g[n] = f[n]; return g; })); } catch (x) {}
  }
  /* Robert 10.12.2026, 00:19 (Chrome, Edit website): beim Kapitelwechsel spielten Kopf, Zeile «As built», Satz und Reiter ihren Auftritt neu (blass, doppelt, unscharf),
     obwohl sie gleich bleiben. Nach einem Reiterklick steht in der Kopfkarte (nächster Vorfahre der Reiterleiste mit Titel, höchstens so hoch wie das Fenster)
     alles sofort am Ziel; nur der grosse Titel behält seinen Auftritt. Der neue Inhalt darunter und die Auftritte beim Scrollen bleiben. */
  var koepfe = null, koepfeT = 0;
  function kopfListe() {
    if (koepfe && performance.now() - koepfeT < 60) return koepfe;
    koepfe = []; koepfeT = performance.now();
    [].forEach.call(document.querySelectorAll(REITER), function (r) {
      if (!r.offsetWidth || r.closest('aside')) return;
      for (var e = r.parentElement, i = 0; e && e !== document.body && i < 8; e = e.parentElement, i++) {
        var h = e.querySelector('h1, h2');
        if (h) { if (e.getBoundingClientRect().height <= innerHeight * 1.1 && koepfe.every(function (k) { return k[0] !== e; })) koepfe.push([e, h]); break; }
      }
    });
    return koepfe;
  }
  function imKopf(z) {
    var l = kopfListe();
    for (var i = 0; i < l.length; i++) if (l[i][0].contains(z)) return !l[i][1].contains(z);
    return false;
  }
  function eine(a, kurz) {
    if (gesehen.has(a)) return; gesehen.add(a);
    var t = zeiten(a); if (!t) return; var ziel = a.effect.target;
    if (kurz && imKopf(ziel)) { try { a.finish(); } catch (x) {} return; }
    if (ruhig(ziel)) return;
    if (gespielt.has(ziel)) {   /* Wiederkehr: ohne Unschärfe */
      if (a.transitionProperty === 'filter') { try { a.finish(); } catch (x) {} } else ohneUnschaerfe(a);
    }
    gespielt.add(ziel); hatGespielt = true;
    if (kurz) { var ges = (t.delay || 0) + t.activeDuration; if (ges > ZIEL + 20) try { a.updatePlaybackRate(ges / ZIEL); } catch (x) { a.playbackRate = ges / ZIEL; } }
  }
  function blick() {
    var kurz = performance.now() < bis;
    document.getAnimations().forEach(function (a) { eine(a, kurz); });
  }
  /* imprimerie-F24, registre-F20/F21, bureau (Runde 2, 09.12.2026): nach einem Reiterklick kein document.getAnimations() mehr in jedem Bild (1,2 s lang; in Print & feed
     240 ms beim Wechsel zu «House pieces», gedrosselt). CSS-Auftritte melden sich selbst (stueck), angesehen wird nur das eine Stück; für Bewegungen per Skript
     (Element.animate) wird die Seite zweimal angesehen: im ersten Bild nach dem Klick und 300 ms später. */
  document.addEventListener('click', function (ev) {
    var r = ev.target && ev.target.closest && ev.target.closest(REITER);
    if (!r || r.closest('aside')) return;
    bis = performance.now() + 1200;
    requestAnimationFrame(function () { requestAnimationFrame(blick); }); setTimeout(blick, 300);
  }, true);
  /* Wiederkehr beim Scrollen: neue Auftritte während des Scrollens ansehen */
  /* gemeinsam-F04 (09.12.2026): nicht während der Ankunft aus einem anderen Werkzeug (die Leiste wird dabei auf ihre alte Lage gescrollt, das Werkzeug baut sich auf:
     document.getAnimations() in jedem Bild kostete dort in WebKit bis 27 ms je Bild) und erst, wenn überhaupt ein Stück seinen Auftritt gespielt hat (vorher gibt es keine Wiederkehr). */
  var hatGespielt = false, de = document.documentElement;
  function gespieltEv(ev) { if (ev.pseudoElement || ruhig(ev.target)) return; hatGespielt = true; document.removeEventListener('animationend', gespieltEv, true); document.removeEventListener('transitionend', gespieltEv, true); }
  document.addEventListener('animationend', gespieltEv, true); document.addEventListener('transitionend', gespieltEv, true);
  /* gemeinsam-F04/F34, registre-F20/F21, imprimerie-F24 (Runde 2, 09.12.2026): beim Scrollen kein document.getAnimations() mehr in jedem Bild (Stil der ganzen Seite,
     250 bis 400 ms je Scrolllauf in Visitors). Ein Stück, das wiederkehrt, meldet seinen Auftritt selbst (transitionrun schon vor der Wartezeit, animationstart);
     angesehen werden nur die Bewegungen dieses einen Stücks. */
  var scrollBis = 0, ladeBis = 0;
  function stueck(ev) {
    if (performance.now() > Math.max(scrollBis, bis, ladeBis) || (ev.pseudoElement && ev.pseudoElement.indexOf('::view-transition') === 0) || !ev.target || !ev.target.getAnimations || ruhig(ev.target)) return;
    /* gesammelt und einmal im selben Bild angesehen (Bildrückrufe laufen nach den Ereignissen der Bewegungen, vor dem Zeichnen): je Stück ein Aufruf, die Stilberechnung einmal */
    var z = ev.target; if (stuecke.indexOf(z) < 0) stuecke.push(z); if (ev.pseudoElement && mitPseudo.indexOf(z) < 0) mitPseudo.push(z);
    if (!stPlan) { stPlan = 1; requestAnimationFrame(stueckeLos); }
  }
  var stuecke = [], stPlan = 0, mitPseudo = [];
  function stueckeLos() {
    stPlan = 0; var l = stuecke, ps = mitPseudo; stuecke = []; mitPseudo = []; var kurz = performance.now() < bis;
    l.forEach(function (z) { if (!z.isConnected) return;
      if (!kurz && !gespielt.has(z)) { gespielt.add(z); hatGespielt = true; return; }   /* erster Auftritt ohne Kürzung: nur merken, nichts abfragen (eine() täte dasselbe) */
      z.getAnimations(ps.indexOf(z) < 0 ? undefined : { subtree: true }).forEach(function (a) { if (a.effect && a.effect.target === z) eine(a, kurz); }); });
  }
  document.addEventListener('animationstart', stueck, true); document.addEventListener('transitionrun', stueck, true);
  addEventListener('scroll', function () { if (!hatGespielt || de.classList.contains('nl-ankunft') || de.classList.contains('sch-vt')) return; scrollBis = performance.now() + 600; }, { capture: true, passive: true });
  /* Erster Auftritt beim Öffnen: Stücke merken, ohne etwas zu ändern */
  /* gemeinsam-F12 (09.12.2026): dafür läuft keine Schleife in jedem Bild mehr (document.getAnimations() 2,5 s lang in jedem Bild, genau während das Werkzeug sich aufbaut).
     Gemerkt wird, wenn ein Auftritt beginnt (animationstart, transitionrun), höchstens einmal je Bild, dazu alle 250 ms für Bewegungen ohne Ereignis; nach 2,5 s ist Schluss. */
  /* Runde 2: CSS-Auftritte über stueck (nur das eine Stück); die ganze Seite nur noch alle 250 ms für Bewegungen per Skript */
  addEventListener('load', function () {
    ladeBis = performance.now() + 2500;
    var uhr = setInterval(blick, 250); blick();
    setTimeout(function () { clearInterval(uhr); }, 2500);
  });
})();
/* Entscheidungen Robert 08.12.2026, Ankreuz-Karte 1 (alle-048 gilt, alle-094 ersetzt): schwebende Leisten (Speicherleiste, Kopfleiste mit «To the top»,
   Meldungen) gleiten beim Runterscrollen weg und kommen beim Hochscrollen wieder, in allen Werkzeugen. Werkzeuge, die das schon selbst tun
   (Control panel .m-oben, Menus .wleist, Sticker editor .sk-leiste), behalten ihr eigenes Gleiten. Bewegt wird nur «translate» per Animation,
   eigene Übergänge der Werkzeuge bleiben unberührt. */
(function () {
  if (window.__schGleiten) return; window.__schGleiten = 1;
  /* bureau-F16 (09.12.2026): «It is online» / «Saved» in Edit website (#ws-quittung) gleitet mit; registre-F08: die Leiste von Visitors steht unten fest und gleitet */
  /* Edit website lässt die eigene Speicherleiste gleiten; seine Meldungen bleiben hier. */
  var UNTEN = 'footer.wo-leiste:not(.wleist, #ws-leiste), .dx-wleist:not(#ws-leiste), .meldung, #ws-quittung, .vx footer.wleist';
  /* carte-F70/F71 (09.12.2026): die ganze Leiste «To the top» (.cg-hochleiste) gleitet, ihr Knopf mit ihr; Knöpfe in Vorschau und Fenstern bleiben stehen.
     Menus (body.lc) lässt Leiste und Kopf selbst gleiten (carte/oben.js) */
  var OBEN = 'body:not(.lc) .cg-hochleiste, .nl-oben, .zo-oben, .mb-hochleiste, .sk-hoch-kopf, .pf-hoch-kopf';
  var weg = false, lage = new WeakMap(), ani = new WeakMap(), neuText = new WeakMap();
  function setze(an) {
    weg = an;
    [[UNTEN, '0 calc(100% + 48px)'], [OBEN, '0 calc(-100% - 64px)']].forEach(function (p) {
      document.querySelectorAll(p[0]).forEach(function (el) {
        if (el.closest('aside')) return;
        if (!el.offsetWidth) return;
        /* Robert 16./17.12.2026 («alle Seiten … ruckelig und wackelig»): kein getComputedStyle mehr beim Richtungswechsel (rechnete den Stil der ganzen Seite neu,
           20–75 ms je Wechsel). Läuft das Gleiten noch, kehrt es einfach um; sonst beginnt es an seinem bekannten Endpunkt. */
        var alt = ani.get(el), ziel = an ? p[1] : '0 0';
        if (alt && alt.playState === 'running' && alt.__schZiel !== ziel) { try { alt.reverse(); alt.__schZiel = ziel; return; } catch (x) {} }
        if (alt && alt.__schZiel === ziel) return;
        var von = alt ? alt.__schZiel || '0 0' : '0 0';
        if (alt) { try { alt.cancel(); } catch (x) {} }
        var a = el.animate([{ translate: von }, { translate: ziel }], { duration: an ? 320 : 380, easing: an ? 'cubic-bezier(.4,0,1,1)' : 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });
        a.__schZiel = ziel;
        ani.set(el, a);
        /* carte-F68 (09.12.2026): kommt in eine weggeglittene Meldung ein neuer Text, steht sie sofort wieder da (vorher blieb die neue Meldung verborgen) */
        if (an && el.matches('.meldung, #ws-quittung') && !neuText.has(el)) { try { var mo = new MutationObserver(function () { var x = ani.get(el); if (x) { try { x.cancel(); } catch (y) {} ani.delete(el); } }); mo.observe(el, { childList: true, characterData: true, subtree: true }); neuText.set(el, mo); } catch (x) {} }
      });
    });
  }
  /* 18.12.2026 (Oberchat, Robert: «weder flüssig …»): der Lauscher merkt sich nur, wer gescrollt hat; gerechnet wird einmal im nächsten Bild.
     Die Höhe jeder Fläche wird höchstens einmal je Sekunde gelesen (am Anfang des Bildes), nie in jedem Scroll-Ereignis. */
  var hoehe = new WeakMap(), gerollt = null, gplan = 0;
  function mass(el) {
    var m = hoehe.get(el || window), jetzt = performance.now();
    if (!m || jetzt - m.t > 1000) { m = { t: jetzt, max: el ? el.scrollHeight - el.clientHeight : document.documentElement.scrollHeight - innerHeight, rand: el ? !!el.closest('aside') : false }; hoehe.set(el || window, m); }
    return m;
  }
  function gleiteJetzt() {
    gplan = 0; var el = gerollt; gerollt = null;
    if (el === false) return;
    var m = mass(el);
    if (el && (m.rand || m.max < 200)) return;
    var y = el ? el.scrollTop : scrollY, k = el || window, alt = lage.get(k);
    if (alt === undefined) { lage.set(k, y); return; }
    var d = y - alt;
    if (y < 80 || y >= m.max - 4) { lage.set(k, y); if (weg) setze(false); return; }
    if (d > 8) { lage.set(k, y); if (!weg) setze(true); }
    else if (d < -8) { lage.set(k, y); if (weg) setze(false); }
  }
  addEventListener('scroll', function (ev) {
    var t = ev.target;
    gerollt = (t === document || t === document.documentElement || t === document.body) ? null : t;
    if (!gplan) gplan = requestAnimationFrame(gleiteJetzt);
  }, { capture: true, passive: true });
  document.addEventListener('focusin', function (e) { if (weg && e.target.closest && e.target.closest(UNTEN + ',' + OBEN)) setze(false); });
  /* Firefox-Durchgang 10.12.2026: ein Rundgang, der auf eine weggeglittene Leiste zeigt, holt sie damit zurück */
  window.schLeistenZeigen = function () { if (weg) setze(false); };
})();

/* Entscheidung Robert 08.12.2026, Ankreuz-Karte 5 (alle-075, registre-F09, livre am Handy, maison Short tour, imprimerie 3):
   Unter 900 px hat jedes Werkzeug eine Schublade mit den anderen Werkzeugen. Werkzeuge mit eigener Schublade
   (Website, Menus, Guests, Brand editor, Sticker editor) behalten ihre; die übrigen bekommen den Knopf «Tools»,
   der die eigene Seitenleiste des Werkzeugs als Schublade von links öffnet. */
(function () {
  if (window.__schSchub) return; window.__schSchub = 1;
  var EIGEN = '.dx-wk.ws-oben__rund, .wo-kopf__ber, button.nl-pill:not([class*=hoch]), .ms-bereiche';
  var mq = matchMedia('(max-width: 900px)');
  var leiste = null, knopf = null, decke = null, auf = false;
  function finde() {
    var best = null;
    document.querySelectorAll('aside').forEach(function (a) {
      if (best) return;
      var n = 0;
      a.querySelectorAll('a[href]').forEach(function (l) { if (/(bureau|carte|reception|registre|imprimerie)\/?([?#]|$)/.test(l.getAttribute('href'))) n++; });
      if (n >= 4) best = a;
    });
    return best;
  }
  var gehoben = [], innen = null;
  function heben() {
    /* liegt die Seitenleiste in einer eigenen Stapelebene (z. B. Control panel), wird diese Ebene nach oben geholt und innen ebenfalls abgedunkelt */
    gehoben = [];
    for (var e = leiste.parentElement; e && e !== document.body; e = e.parentElement) {
      var c = getComputedStyle(e);
      if (c.position !== 'static' && (c.zIndex !== 'auto' || c.isolation === 'isolate')) { gehoben.push([e, e.style.zIndex]); e.style.zIndex = '9000'; }
    }
    if (gehoben.length) {
      if (!innen) { innen = document.createElement('div'); innen.className = 'sch-schub-decke'; innen.addEventListener('click', zu); }
      leiste.parentElement.insertBefore(innen, leiste); innen.classList.add('sch-schub-decke--auf');
    }
  }
  function zu() {
    if (!auf) return; auf = false;
    gehoben.forEach(function (g) { g[0].style.zIndex = g[1]; }); gehoben = [];
    if (innen) innen.classList.remove('sch-schub-decke--auf');
    leiste.classList.remove('sch-schub-auf'); decke.classList.remove('sch-schub-decke--auf');
    knopf.setAttribute('aria-expanded', 'false');
  }
  function oeffne() {
    auf = true;
    leiste.classList.add('sch-schub-auf'); decke.classList.add('sch-schub-decke--auf');
    heben();
    knopf.setAttribute('aria-expanded', 'true');
    try { leiste.animate({ translate: ['-100% 0', '0 0'] }, { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' }); } catch (e) {}
  }
  function bau() {
    if (knopf || document.querySelector(EIGEN)) return;
    leiste = finde(); if (!leiste) return;
    decke = document.createElement('div'); decke.className = 'sch-schub-decke'; decke.addEventListener('click', zu);
    knopf = document.createElement('button'); knopf.type = 'button'; knopf.className = 'sch-schub-kn';
    knopf.setAttribute('aria-expanded', 'false'); knopf.setAttribute('aria-label', 'Tools');
    knopf.innerHTML = '<span aria-hidden="true"></span><b>Tools</b>';
    knopf.addEventListener('click', function () { auf ? zu() : oeffne(); });
    document.body.appendChild(decke);
    /* Der Knopf bekommt seinen Platz im Kopf des Werkzeugs, links vor dem Knopf ganz rechts; nur ohne Kopf schwebt er unten links */
    var rechts = null;
    document.querySelectorAll('header a, header button, nav a, nav button, [class*="oben"] a, [class*="oben"] button, [class*="kopf"] a, [class*="kopf"] button').forEach(function (x) {
      if (x.closest('aside') || x.closest('.cg-hochleiste') || !x.offsetWidth) return;
      var r = x.getBoundingClientRect(); if (r.top > 90 || r.bottom < 0) return;
      if (!rechts || r.right > rechts.getBoundingClientRect().right) rechts = x;
    });
    if (rechts && mq.matches) { knopf.classList.add('sch-schub-kn--kopf'); rechts.parentElement.insertBefore(knopf, rechts.parentElement.firstElementChild); }
    else document.body.appendChild(knopf);
    leiste.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a[href]')) zu(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zu(); });
    (mq.addEventListener ? mq.addEventListener('change', function () { if (!mq.matches) zu(); }) : 0);
  }
  /* carte-F72 (09.12.2026): baut ein Werkzeug seinen Kopf mit eigener Schublade erst später, geht der Knopf «Tools» wieder (vorher zwei Knöpfe).
     Nachgesehen wird 5 s lang alle 500 ms, nur solange der eigene Knopf steht. */
  function nachsehen(n) { if (!knopf || n > 10) return; if (document.querySelector(EIGEN)) { zu(); knopf.remove(); if (decke) decke.remove(); if (innen) innen.remove(); knopf = decke = innen = null; return; } setTimeout(function () { nachsehen(n + 1); }, 500); }
  function start() { setTimeout(function () { bau(); nachsehen(0); }, 300); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
