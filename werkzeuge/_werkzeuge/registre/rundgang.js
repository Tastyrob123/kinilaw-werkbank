/* Short tour through Visitors · KINILAW (Kopie von rundgang.js der Besucherliste des Culinarium Hannover, abgenommen; nur Kleid, Sprache und Inhalt getauscht).
   Ein Lichtkegel liegt auf dem echten Bedienelement, daneben eine Karte mit zwei, drei Sätzen.
   Kein Start von selbst und kein Schild (Robert 06.12.2026).
   Wieder aufrufen: «Short tour» im Rand oder ?rundgang (startet direkt). Automatische Prüfungen (navigator.webdriver) und eingebettete Ansichten sehen nichts. */
(function () {
  var Q = new URLSearchParams(location.search), ERZWINGEN = Q.has('rundgang');
  /* ?rundgang gilt einmal: aus der Adresse nehmen, sonst startet die Tour bei jedem Neuladen wieder (Vorlage reception/studio/rundgang.js, Abnahme 28.11.2026) */
  if (ERZWINGEN) { try { var Q2 = new URLSearchParams(location.search); Q2.delete('rundgang'); var q2 = Q2.toString(); history.replaceState(history.state, '', location.pathname + (q2 ? '?' + q2 : '') + location.hash); } catch (e) {} }
  if (window.self !== window.top && !ERZWINGEN) return;
  var NAME = (window.WO && WO.name('besuche')) || 'Visitors', KLEIN = NAME;   /* Name nur aus dem Kleid des Hauses */
  /* Prüfung 2 (22.11.2026): die Karten sagen nur, was die gezeigte Ansicht hat. Mit der Antwort von Cloudflare (S.d.besuche_fehlen, registre.js)
     gibt es keine Zeit, keine Taps, keine Orte und keine Liste einzelner Besuche: dafür eigene Sätze («cf»), die Karte 5 fällt weg («nurEinzeln»). */
  function cf() { try { return !!(S && S.d && S.d.besuche_fehlen); } catch (e) { return false; } }
  var G = { name: NAME, schritte: [
    { ziel: ['#ansicht .wkopf .wki'], titel: 'This is ' + KLEIN,
      text: 'Who visited your website: where guests come from, what they look at and who calls Siargao or Hamburg.',
      cf: 'Who visited your website: from which country, from which website, on which device, and which pages they look at.' },
    { ziel: ['#ansicht .wkopf .tabs'], titel: 'Eight views',
      text: 'Visits and Origin, Time and Trend, Pages and On the way, plus «How we count». One click switches the view. The chosen period counts in every view.' },
    { ziel: ['#ansicht .zahlen'], titel: 'Does the website bring guests?',
      text: 'Visits, time on the website and calls. So you see if a post or a new menu brings people to the website.',
      cf: 'Visits and pages viewed, next to the period before. So you see if a post or a new menu brings people to the website. Cloudflare does not count the time per visit or the calls.' },
    { ziel: ['#ansicht .r2', '#ansicht .zwei'], titel: 'Where your guests come from',
      text: 'Places and countries, and which pages are read the longest. Good to know for the next post.',
      cf: 'Countries, the website guests came from, mobile or computer, and which pages are viewed most. Good to know for the next post.' },
    { ziel: ['#ansicht .liste'], titel: 'Every visit on its own', nurEinzeln: true,
      text: 'How a guest moved through the pages. No names, no cookies.' }
  ] };
  var SCHLUESSEL = 'rundgang-catgun-registre';
  function merk() { try { localStorage.setItem(SCHLUESSEL, '1'); } catch (e) { } }
  /* Abnahme 28.11.2026 (Bericht von Menus): der Merker wurde nie gelesen, das Schild kam bei jedem Öffnen. Jetzt nicht mehr, sobald die Tour gelaufen
     oder das Schild mit dem Pfeil geschlossen ist. Die Tour bleibt über «Short tour» in der Kopfkarte und der Seitenleiste jederzeit zu öffnen. */
  function gemerkt() { try { return localStorage.getItem(SCHLUESSEL) === '1'; } catch (e) { return false; } }

  var CSS = '' +
    '.rdg-kegel{position:fixed;left:0;top:0;z-index:2147483000;border-radius:18px;pointer-events:none;' +
      'box-shadow:0 0 0 3px #f0a39c,0 0 0 9px rgba(240,163,156,.35),0 0 40px 10px rgba(240,163,156,.35),0 0 0 200vmax rgba(25,16,11,.76)}' +
    '.rdg-sperre{position:fixed;inset:0;z-index:2147482999}' +
    '.rdg-karte{position:fixed;left:0;top:0;z-index:2147483001;width:370px;max-width:calc(100vw - 32px);box-sizing:border-box;' +
      'padding:24px 26px 22px;border-radius:22px;color:#19100b;background:linear-gradient(180deg,#f6f0e5,#f7f2e8);' +
      'box-shadow:0 1px 0 #ffffff inset,0 0 0 1px rgba(240,163,156,.3),0 30px 60px -24px rgba(25,16,11,.65),0 10px 22px -12px rgba(25,16,11,.45);' +
      'font:15px/1.55 "Catgun Sans","Instrument Sans",system-ui,sans-serif;animation:rdg-auf .42s cubic-bezier(.2,.8,.2,1) both}' +
    '@keyframes rdg-auf{from{transform:translate3d(var(--rx,0),calc(var(--ry,0px) + 9.8px),0)}to{transform:translate3d(var(--rx,0),var(--ry,0),0)}}' +
    '.rdg-karte{transform:translate3d(var(--rx,0),var(--ry,0),0)}' +
    '.rdg-zier{display:flex;align-items:center;gap:10px;font:500 13px/1 "Catgun Mono","DM Mono",ui-monospace,monospace;letter-spacing:.22em;text-transform:uppercase;color:#4d230d}' +
    '.rdg-zier i{flex:1;height:1px;background:linear-gradient(90deg,#f0a39c,rgba(240,163,156,0))}' +
    '.rdg-karte h3{margin:12px 0 6px;font:400 23px/1.2 "Gloock",Georgia,serif;color:#2d1e15!important;letter-spacing:-.01em}' +
    '.rdg-karte p{margin:0;color:rgba(25,16,11,.78)}' +
    '.rdg-fuss{display:flex;align-items:center;gap:14px;margin-top:20px}' +
    '.rdg-karte .rdg-weg{display:flex;gap:5px;flex:1 1 auto;min-width:64px}.rdg-karte .rdg-weg b{display:block;height:3px;flex:1 1 0;min-width:6px;max-width:26px;border-radius:2px;background:rgba(25,16,11,.14)}.rdg-karte .rdg-weg b.da{background:#f0a39c}' +
    '.rdg-karte .rdg-zu{flex:none;margin:0;border:0;background:none;padding:6px 2px;font:500 13px/1 "Catgun Mono","DM Mono",ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:#4d230d;cursor:pointer}' +
    '.rdg-karte .rdg-zu:hover{color:#19100b}' +
    '.rdg-karte .rdg-los{flex:none;margin:0;display:inline-flex;align-items:center;gap:12px;height:42px;padding:0 6px 0 18px;border:0;border-radius:999px;cursor:pointer;' +
      'font:500 13px/1 "Catgun Mono","DM Mono",ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#f6f0e5;' +
      'background:linear-gradient(180deg,#4a403a,#221610 46%,#19100b);box-shadow:0 1px 0 rgba(255,255,255,.26) inset,0 -3px 0 rgba(0,0,0,.5) inset,0 10px 18px -10px rgba(25,16,11,.8)}' +
    '.rdg-karte .rdg-los i{display:grid;margin:0;place-items:center;width:30px;height:30px;border-radius:50%;background:linear-gradient(180deg,#fcf8ef,#f0a39c);' +
      'box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 -2px 0 rgba(0,0,0,.22) inset;transition:transform .2s}' +
    '.rdg-karte .rdg-los svg{width:14px;height:14px;fill:none;stroke:#19100b;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    '.rdg-los:hover i{transform:translateX(2px)}' +
    '.rdg-los:focus-visible,.rdg-zu:focus-visible{outline:2px solid #f0a39c;outline-offset:3px}' +
    '@media (max-width:700px){.rdg-karte{left:16px!important;right:16px;top:auto!important;bottom:16px;width:auto;--rx:0!important;--ry:0!important}}' +
    '@media (prefers-reduced-motion:reduce){.rdg-karte{animation:none}}';
  var PFEIL = '<i><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></i>';
  var lauf = null;

  function sichtbar(sel) {
    var e; try { e = document.querySelector(sel); } catch (x) { return null; }
    if (!e) return null;
    var r = e.getBoundingClientRect();
    if (r.width > 4 && r.height > 4) return e;
    return window.WO && WO.randZiel ? WO.randZiel(e) : null;   /* Handy: Ziel im zugeklappten Rand, das Kleid klappt ihn auf (30.10.2026) */
  }
  function finde(liste) { for (var i = 0; i < liste.length; i++) { var e = sichtbar(liste[i]); if (e) return e; } return null; }
  function scroller() { var f = document.querySelector('#flaeche'); return f && getComputedStyle(f).overflowY === 'auto' ? f : null; }

  function starte(ausloeser) {
    if (lauf) return;
    /* Abnahme 28.11.2026: die Karten beschreiben die Overview (vier Zahlen, Herkunft und Seiten, letzte Besuche). Aus einer anderen Ansicht gestartet
       fehlten Ziele: der Zähler sprang («2 of 5», dann «5 of 5») oder die Tour endete nach «2 of 5», und Karte 4 («Where your guests come from») lag in
       Trend, On the way und How we count auf anderen Tafeln. Darum öffnet die Tour zuerst die Overview. */
    try { if (typeof gehe === 'function' && S.d && S.ansicht !== 'start') gehe('start'); } catch (e) { }
    var ohne = cf(), keine = ohne; try { keine = !einzeln(); } catch (e) { }   /* Abnahme 28.11.2026: auch die echte, leere Ansicht hat keine Liste einzelner Besuche (die Tour endete dort bei «4 of 5» ohne «Let’s go») */
    var schritte = G.schritte.filter(function (x) { return !(keine && x.nurEinzeln); });   /* Cloudflare oder noch nichts gezählt: keine Liste einzelner Besuche, also auch keine Karte dafür */
    if (!finde(schritte[0].ziel)) return;
    if (!document.getElementById('rdg-css')) { var st = document.createElement('style'); st.id = 'rdg-css'; st.textContent = CSS; document.head.appendChild(st); }
    var sperre = document.createElement('div'); sperre.className = 'rdg-sperre';
    var kegel = document.createElement('div'); kegel.className = 'rdg-kegel';
    var karte = document.createElement('div'); karte.className = 'rdg-karte';
    karte.setAttribute('role', 'dialog'); karte.setAttribute('aria-modal', 'true'); karte.setAttribute('aria-label', 'Short tour ' + G.name);
    var vorher = ausloeser || document.activeElement;
    var hintergrund = document.body.querySelectorAll(':scope > :not(script, style, template, [inert])');
    hintergrund.forEach(function (el) { el.setAttribute('inert', ''); });
    document.body.appendChild(sperre); document.body.appendChild(kegel); document.body.appendChild(karte);
    var nr = 0, ziel = null, gerueckt = false;
    lauf = { };

    function lege() {
      if (!ziel || !ziel.isConnected) ziel = finde(schritte[nr].ziel);
      if (!ziel) return;
      var r = ziel.getBoundingClientRect(), pad = 8, vw = innerWidth, vh = innerHeight;
      var x = Math.max(4, r.left - pad), y = Math.max(4, r.top - pad);
      var b = Math.min(vw - 8, r.right + pad) - x, h = Math.min(vh - 8, Math.min(Math.max(r.bottom, r.top + (schritte[nr].min || 0)), r.top + (schritte[nr].max || 1e5)) + pad) - y;
      if (vw <= 700) {   /* Handy (Oberchef 30.10.2026): die Karte überdeckt nie das Markierte; ein Ziel höher als das freie Feld wird bis über die Karte markiert */
        var kt = vh - (parseFloat(getComputedStyle(karte).bottom) || 16) - karte.offsetHeight - 18;
        if (y < kt && y + h > kt) {   /* der Rahmen endet an einer Zeilengrenze, nie mitten durch eine Zeile, einen Knopf oder einen Eintrag (Oberchef 30.10.2026) */
          var schnitt = kt, rs = [], alle = ziel.querySelectorAll('*'), rg = document.createRange(), tw = document.createTreeWalker(ziel, NodeFilter.SHOW_TEXT), tn;
          for (var j = 0; j < alle.length; j++) { var er = alle[j].getBoundingClientRect(); if (er.height > 0 && er.height < 100) rs.push(er); }
          while ((tn = tw.nextNode())) { if (!tn.nodeValue.trim()) continue; rg.selectNodeContents(tn); var cr = rg.getClientRects(); for (var q = 0; q < cr.length; q++) rs.push(cr[q]); }
          for (var d = 0; d < 12; d++) {
            var neu = schnitt;
            for (j = 0; j < rs.length; j++) if (rs[j].top < neu - 2 && rs[j].bottom > neu + 3) neu = rs[j].top - 3;
            if (neu === schnitt) break; schnitt = neu;
          }
          h = Math.max(40, schnitt - y);
        }
      }
      kegel.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      kegel.style.width = Math.max(0, b) + 'px'; kegel.style.height = Math.max(0, h) + 'px';
      if (vw <= 700) return;
      karte.style.width = '';
      var kw = karte.offsetWidth, kh = karte.offsetHeight, abst = 22, kx, ky;
      if (x + b + abst + kw <= vw - 16) { kx = x + b + abst; ky = y; }
      else if (x - abst - kw >= 16) { kx = x - abst - kw; ky = y; }
      else if (y + h + abst + kh <= vh - 16) { kx = x; ky = y + h + abst; }
      else if (y - abst - kh >= 16) { kx = x; ky = y - abst - kh; }
      else if (x - abst - 16 >= 240) { karte.style.width = (x - abst - 16) + 'px'; kw = karte.offsetWidth; kh = karte.offsetHeight; kx = 16; ky = y; }   /* Tor 30.10.2026: grosses Ziel, die Karte steht links daneben über dem Rand, nie auf dem Gezeigten */
      else if (!gerueckt && h + abst + kh + 110 < vh) { gerueckt = true; (scroller() || window).scrollBy({ top: r.top - 96, behavior: 'instant' }); return lege(); }
      else { kx = vw - kw - 24; ky = vh - kh - 24; }
      kx = Math.min(Math.max(16, kx), vw - kw - 16); ky = Math.min(Math.max(16, ky), vh - kh - 16);
      karte.style.setProperty('--rx', kx + 'px'); karte.style.setProperty('--ry', ky + 'px');
    }

    function zeige(n, rueck) {
      while (n >= 0 && n < schritte.length && !finde(schritte[n].ziel)) n += rueck ? -1 : 1;   /* fehlt ein Ziel (Handy, leere Ansicht), weiter zum nächsten */
      if (n < 0 || n >= schritte.length) return ende();
      nr = n; gerueckt = false; var s = schritte[n], letzt = n === schritte.length - 1;
      ziel = finde(s.ziel);
      if (window.WO && WO.randZurueck) WO.randZurueck(ziel);   /* Schritt ausserhalb des Rands: der Rundgang klappt ihn wieder zu */
      var r = ziel.getBoundingClientRect();
      if (r.top < 70 || r.bottom > innerHeight - 20) ziel.scrollIntoView({ block: r.height > innerHeight * .7 ? 'start' : 'center', behavior: 'instant' });
      var weg = ''; for (var i = 0; i < schritte.length; i++) weg += '<b' + (i <= n ? ' class="da"' : '') + '></b>';
      karte.innerHTML = '<div class="rdg-zier"><span>' + G.name + ' · ' + (n + 1) + ' of ' + schritte.length + '</span><i></i></div>' +
        '<h3>' + s.titel + '</h3><p>' + ((ohne && s.cf) || s.text) + '</p>' +
        '<div class="rdg-fuss"><div class="rdg-weg" aria-hidden="true">' + weg + '</div>' +
        (letzt ? '' : '<button type="button" class="rdg-zu">Skip</button>') +
        '<button type="button" class="rdg-los">' + (letzt ? 'Let’s go' : 'Next') + PFEIL + '</button></div>';
      karte.style.animation = 'none'; void karte.offsetWidth; karte.style.animation = '';
      var handy = function () { if (window.WO && WO.rdgHandy) WO.rdgHandy(ziel, karte); };   /* Handy: Ziel ins freie Feld zwischen Kopf und Karte (30.10.2026) */
      handy(); lege(); setTimeout(function () { handy(); lege(); }, 450); setTimeout(lege, 1300);   /* nach den Auftritten: Zeilengrenze neu messen */
      var zu = karte.querySelector('.rdg-zu'); if (zu) zu.onclick = ende;
      var los = karte.querySelector('.rdg-los'); los.onclick = function () { letzt ? ende() : zeige(n + 1); };
      try { los.focus({ preventScroll: true }); } catch (e) { }
    }

    function taste(e) {
      if (e.key === 'Escape') { e.preventDefault(); ende(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); nr < schritte.length - 1 ? zeige(nr + 1) : ende(); }
      else if (e.key === 'ArrowLeft' && nr > 0) { e.preventDefault(); zeige(nr - 1, true); }
      else if (e.key === 'Tab') {
        var knoepfe = Array.from(karte.querySelectorAll('button'));
        var aktiv = knoepfe.indexOf(document.activeElement);
        var weiter = e.shiftKey ? (aktiv <= 0 ? knoepfe.length - 1 : aktiv - 1) : (aktiv + 1) % knoepfe.length;
        e.preventDefault(); knoepfe[weiter].focus();
      }
    }
    var takt = 0; function neu() { if (!takt) takt = requestAnimationFrame(function () { takt = 0; lege(); }); }
    var zuletzt = '', wacht = setInterval(function () {   /* der Kegel folgt seinem Ziel, solange es sich bewegt oder wächst */
      if (!ziel) return; var r = ziel.getBoundingClientRect(), k = [r.left, r.top, r.width, r.height].map(Math.round).join();
      if (k !== zuletzt) { zuletzt = k; neu(); }
    }, 120);
    function ende() {
      if (window.WO && WO.randZurueck) WO.randZurueck(null);
      merk(); lauf = null;
      removeEventListener('resize', neu); removeEventListener('scroll', neu, true); document.removeEventListener('keydown', taste, true);
      clearInterval(wacht); sperre.remove(); kegel.remove(); karte.remove();
      hintergrund.forEach(function (el) { el.removeAttribute('inert'); });
      if (vorher && vorher !== document.body) vorher.focus({ preventScroll: true });
      if (document.activeElement === document.body) {
        var reiter = document.querySelector('#ansicht .tabs [aria-current]');
        if (reiter) reiter.focus();
      }
    }
    addEventListener('resize', neu); addEventListener('scroll', neu, true); document.addEventListener('keydown', taste, true);
    zeige(0);
  }

  /* Erst fliegt die Seite herein, dann erscheint das Schild: gewartet wird, bis keine endliche Animation mehr läuft (mindestens 2,5 s, höchstens 6 s), dann noch eine Pause. */
  function wenn_bereit(dann) {
    var t0 = Date.now();
    (function blick() {
      if (finde(G.schritte[0].ziel) && document.readyState === 'complete' && !document.documentElement.classList.contains('auftakt')) return nach_auftritt(dann);
      if (Date.now() - t0 < 12000) setTimeout(blick, 250);
    })();
  }
  function nach_auftritt(dann) {
    var t0 = performance.now(), ruhe = 0;
    (function blick() {
      var laeuft = (document.getAnimations ? document.getAnimations() : []).some(function (a) {
        try { return a.playState === 'running' && isFinite(a.effect.getComputedTiming().endTime); } catch (e) { return false; }
      });
      ruhe = laeuft ? 0 : ruhe + 1;
      var seit = performance.now() - t0;
      if ((ruhe >= 3 && seit > 2500) || seit > 6000) return setTimeout(dann, 700);
      setTimeout(blick, 200);
    })();
  }
  var angesetzt = false;
  function vielleicht() {
    if (lauf || angesetzt) return;
    if (navigator.webdriver && !ERZWINGEN) return;
    if (!ERZWINGEN && gemerkt()) return;
    angesetzt = true;
    if (ERZWINGEN) wenn_bereit(starte);   /* kein weisses Schild mehr (Robert 06.12.2026: «Eigentlich brauche ich die Shorttour-Buttons gar nicht»); die Tour startet über «Short tour» in der Seitenleiste, im Kopf oder ?rundgang */
  }

  /* «Kurzer Rundgang» als Weg im Rand, damit er sich jederzeit wieder öffnen lässt. */
  function weg_im_rand() {
    var wege = document.querySelector('#rand .wege');
    if (!wege || wege.querySelector('.rdg-wieder')) return;
    var a = document.createElement('a'); a.href = '#'; a.className = 'rdg-wieder'; a.textContent = 'Short tour';
    a.onclick = function (e) { e.preventDefault(); starte(a); };
    var haus = wege.querySelector('.rand__haus');
    wege.insertBefore(a, haus);
  }
  function los() {
    vielleicht();
    new MutationObserver(weg_im_rand).observe(document.body, { childList: true, subtree: true });
    weg_im_rand();
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', los) : los();
  window.rundgang = starte;
})();
