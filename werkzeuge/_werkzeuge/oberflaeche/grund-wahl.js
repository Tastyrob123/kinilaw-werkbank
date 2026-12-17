/* KINILAW · Hintergrund-Fassungen zum Ansehen (Robert 16.12.2026). Nur der Grund hinter den Tafeln wechselt; Tafeln, Knöpfe,
   Schrift und Farben der Tafeln bleiben. Das Tor (tor/tor.py) bindet diese Datei nur ein, wenn die Adresse ?wahl trägt (danach für die
   Sitzung über das Cookie tor-wahl, damit der Wechsel in ein anderes Werkzeug die Fassung behält). Nichts davon ist eingebaut:
   ohne ?wahl sieht jedes Werkzeug aus wie heute. Umschalten mit ← → oder den Pfeilen in der Zählertafel.
   Aufbau übernommen aus der TIDE-Fassung (grund-wahl.js, 16.12.2026), die Welten sind für KINILAW (Siargao · Hamburg) neu.
   Alle Welten bleiben dunkel genug für die helle Schrift, die direkt auf dem Grund steht. Muster liegen fest im Grund,
   kein Weichzeichner, nichts bewegt sich. */
(function () {
  if (window.__grundWahl || window.top !== window) return; window.__grundWahl = 1;   // nur im Hauptfenster, nie in eingebetteten Vorschauen
  try { document.cookie = 'tor-wahl=1; path=/; SameSite=Strict'; } catch (e) {}

  const svg = (w, h, inhalt) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${inhalt}</svg>`)}")`;
  /* Bananenblatt: Mittelrippe und schräge Seitenrippen, sehr leise */
  const BLATT = svg(120, 120, `<path d='M60 0V120' stroke='rgba(170,200,140,.07)' stroke-width='1.2' fill='none'/><path d='M60 10L4 50M60 40L4 80M60 70L4 110M60 10L116 50M60 40L116 80M60 70L116 110' stroke='rgba(170,200,140,.045)' stroke-width='1' fill='none'/>`);
  /* Basalt: feines Korn */
  const KORN = svg(9, 9, `<circle cx='2' cy='3' r='.6' fill='rgba(255,255,255,.05)'/><circle cx='6.5' cy='7' r='.5' fill='rgba(0,0,0,.25)'/>`);

  const F = [
    { name: 'Heute · Chili (gewählt 16.12.2026)' },
    { name: 'Lagune · tiefes Türkis, Wasserlicht oben', grund: '#04201f', licht: 'rgba(40,140,130,.34)', tief: '#010c0c',
      bild: f => `radial-gradient(70% 50% at 50% 0%, rgba(120,200,180,.12), transparent 70%), radial-gradient(120% 80% at 50% 0%, ${f.licht}, transparent 70%), linear-gradient(180deg, ${f.grund} 35%, ${f.tief})` },
    { name: 'Kalamansi · Dunkelgrün, Limettenlicht oben links', grund: '#0c170c', licht: 'rgba(150,170,60,.30)', tief: '#040904',
      bild: f => `radial-gradient(70% 60% at 10% 0%, ${f.licht}, transparent 70%), radial-gradient(120% 80% at 50% 0%, rgba(40,80,40,.30), transparent 70%), linear-gradient(180deg, ${f.grund} 35%, ${f.tief})` },
    { name: 'Siargao bei Nacht · Nachtblau, Mondlicht oben rechts', grund: '#081221', licht: 'rgba(60,90,140,.34)', tief: '#02060d',
      bild: f => `radial-gradient(45% 40% at 88% 0%, rgba(200,210,230,.12), transparent 70%), radial-gradient(120% 80% at 50% 0%, ${f.licht}, transparent 70%), linear-gradient(180deg, ${f.grund} 35%, ${f.tief})` },
    { name: 'Abend am Strand · Nachtblau oben, Glut am Boden', grund: '#0b1424', licht: 'rgba(60,80,124,.30)', tief: '#3a1c10',
      bild: f => `radial-gradient(120% 60% at 50% 0%, ${f.licht}, transparent 70%), linear-gradient(180deg, #0a1322 0%, #151a2c 40%, #2b1c22 72%, #3c1d0f 100%)` },
    { name: 'Chili · tiefes Rot, warmes Licht oben', grund: '#1e0a0b', licht: 'rgba(150,48,44,.32)', tief: '#0b0304' },
    { name: 'Kokosfaser · warmes Braun mit feinen Fasern', grund: '#1b120a', licht: 'rgba(190,140,90,.20)', tief: '#080502',
      bild: f => `repeating-linear-gradient(28deg, rgba(220,180,130,.025) 0 1px, transparent 1px 7px), repeating-linear-gradient(-62deg, rgba(0,0,0,.12) 0 1px, transparent 1px 9px), radial-gradient(120% 80% at 50% 0%, ${f.licht}, transparent 70%), linear-gradient(180deg, ${f.grund} 35%, ${f.tief})` },
    { name: 'Basalt · Anthrazit mit feinem Korn', grund: '#141414', licht: 'rgba(140,140,140,.16)', tief: '#070707',
      bild: f => `${KORN}, radial-gradient(120% 80% at 50% 0%, ${f.licht}, transparent 70%), linear-gradient(180deg, ${f.grund} 35%, ${f.tief})` },
    { name: 'Bananenblatt · Dunkelgrün mit Blattrippen', grund: '#0a1610', licht: 'rgba(80,130,80,.26)', tief: '#030805',
      bild: f => `${BLATT}, radial-gradient(120% 80% at 50% 0%, ${f.licht}, transparent 70%), linear-gradient(180deg, ${f.grund} 35%, ${f.tief})` },
    { name: 'Kupfer-Raster · Espresso mit feinem Kupfergitter', grund: '#170f0a', licht: 'rgba(201,163,127,.16)', tief: '#080504',
      bild: f => `repeating-linear-gradient(0deg, rgba(201,163,127,.05) 0 1px, transparent 1px 56px), repeating-linear-gradient(90deg, rgba(201,163,127,.05) 0 1px, transparent 1px 56px), radial-gradient(120% 80% at 50% 0%, ${f.licht}, transparent 70%), linear-gradient(180deg, ${f.grund} 35%, ${f.tief})` },
    { name: 'Hamburger Hafen · Schiefergrau, Hafenlicht unten', grund: '#151b21', licht: 'rgba(100,120,140,.26)', tief: '#090c10',
      bild: f => `radial-gradient(55% 45% at 90% 100%, rgba(214,150,70,.18), transparent 70%), radial-gradient(120% 80% at 50% 0%, ${f.licht}, transparent 70%), linear-gradient(180deg, ${f.grund} 35%, ${f.tief})` },
  ];
  const stil = f => {
    const bild = f.bild ? f.bild(f) : `radial-gradient(120% 80% at 50% 0%, ${f.licht}, transparent 70%), linear-gradient(180deg, ${f.grund} 35%, ${f.tief})`;
    const G = `background-color: ${f.grund} !important; background-image: ${bild} !important; background-size: auto !important; background-repeat: repeat !important; background-position: 0 0 !important;`;   /* nicht cover/no-repeat der Fotos von heute übernehmen */
    const B = ['.bg', '.nl-bg', '.dx-bg', '.dk-bg', '.vx-bg', '.nl-grund'];
    /* hohe Gewichtung, weil einzelne Werkzeuge ihren Grund mit !important und langen Wählern setzen */
    return `
html:root, html:root body, html:root body.startoffen.startoffen, html:root body.vx.vx, html:root body.nl.nl, html:root body.ma.ma { ${G} background-attachment: fixed !important; }
html:root body::before, html:root body.startoffen.startoffen::before { background: radial-gradient(110% 70% at 50% 0%, ${f.licht}, transparent 72%) !important; opacity: .55 !important; }
${B.map(k => `html:root body ${k}${k}`).join(', ')} { ${G} }
${B.map(k => `html:root body ${k} *`).join(', ')} { visibility: hidden !important; }
html:root body .nl-grund.nl-grund::before, html:root body .nl-grund.nl-grund::after { display: none !important; }
html:root body #start.start.start.start { ${G} }
html:root body [data-gw-tafel] { background-color: #1b120c !important; }
html:root body .dx-band > .dx-band__v.dx-band__v { background: radial-gradient(110% 70% at 50% 0%, transparent, rgba(0,0,0,.38) 80%) !important; }
html:root body #start.start.start.start::before { background: radial-gradient(110% 70% at 50% 0%, ${f.licht}, transparent 72%) !important; }`;
  };

  function los() {
    /* jede Fassung als <template data-wahl> in der Seite, der Grund trägt data-wahl="grund" */
    if (!document.querySelector('template[data-wahl-grund]')) F.forEach((f, i) => {
      const t = document.createElement('template'); t.dataset.wahlGrund = i; t.dataset.grundName = f.name;
      if (f.grund) t.innerHTML = `<style data-wahl-stil>${stil(f)}</style>`;
      document.body.appendChild(t);
    });
    document.documentElement.dataset.grundWahl = '';   // eigener Name, damit nichts mit data-wahl der Werkzeuge kollidiert (Sticker-Ebenen)
    const ort = document.createElement('style'); ort.id = 'grundWahlStil'; document.head.appendChild(ort);
    const tafel = document.createElement('div'); tafel.id = 'grundWahl';
    tafel.innerHTML = '<button type="button" data-grund-r="-1" aria-label="Vorherige Fassung">←</button><span></span><button type="button" data-grund-r="1" aria-label="Nächste Fassung">→</button>';
    const s = document.createElement('style');
    s.textContent = `#grundWahl{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:6px;padding:6px;border-radius:999px;background:rgba(25,16,11,.94);box-shadow:0 10px 30px rgba(0,0,0,.45),inset 0 0 0 1px rgba(201,163,127,.3);font:500 13px/1 var(--wo-sans,system-ui),system-ui,sans-serif;letter-spacing:.03em;color:#f6f0e5}
#grundWahl{max-width:calc(100vw - 16px)}#grundWahl span{padding:0 12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
#grundWahl button{width:34px;height:34px;border-radius:50%;border:0;cursor:pointer;background:rgba(201,163,127,.18);color:#f6f0e5;font:15px/1 system-ui,sans-serif}
#grundWahl button:hover{background:rgba(201,163,127,.32)}
@media (max-width:600px){#grundWahl{bottom:10px;max-width:calc(100vw - 16px)}#grundWahl span{padding:0 4px;white-space:normal;text-align:center;line-height:1.25;font-size:13px}}`;
    document.head.appendChild(s); document.body.appendChild(tafel);

    let i = 0;
    try { const m = /[?&]wahl=(\d+)/.exec(location.search); i = m ? +m[1] - 1 : +(sessionStorage.getItem('kinilaw-grund-wahl') || 0); } catch (e) {}
    if (!(i >= 0 && i < F.length)) i = 0;
    const zeige = n => {
      i = (n + F.length) % F.length;
      const t = document.querySelector(`template[data-wahl-grund="${i}"]`);
      ort.textContent = t && t.content.querySelector('style') ? t.content.querySelector('style').textContent : '';
      tafel.querySelector('span').textContent = `${F[i].name} · ${i + 1} / ${F.length} · ← →`;
      try { sessionStorage.setItem('kinilaw-grund-wahl', String(i)); } catch (e) {}
    };
    tafel.addEventListener('click', e => { const b = e.target.closest('button[data-grund-r]'); if (b) zeige(i + +b.dataset.grundR); });
    addEventListener('keydown', e => {
      if (e.defaultPrevented || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;   // Pfeile, die ein Werkzeug schon nutzt, bleiben beim Werkzeug
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const z = e.target; if (z && (z.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(z.tagName))) return;
      if (document.querySelector('#ueber .auswahl')) return;   // Druck & Instagram: Pfeile schieben das gewählte Teil
      if (z && z.closest && z.closest('[role="dialog"],dialog,[aria-modal="true"]')) return;
      e.preventDefault(); zeige(i + (e.key === 'ArrowRight' ? 1 : -1));
    });
    zeige(i);
    /* Die Tafeln sind durchscheinend und nähmen sonst die Farbe des Grundes an; jede äusserste durchscheinende Tafel bekommt darum den
       Espresso-Grund von heute als eigenen Boden, damit sie in ihrer Farbe bleibt. */
    const durch = c => { const m = /rgba\([^)]*,\s*([\d.]+)\)/.exec(c); return m && +m[1] > .02 && +m[1] < .92; };   // ganz durchsichtige Flächen sind keine Tafeln
    const markiere = () => {
      for (const e of document.querySelectorAll('body *')) {
        if (e.hasAttribute('data-gw-tafel') || e.closest('#grundWahl')) continue;
        const c = getComputedStyle(e); if (parseFloat(c.borderTopLeftRadius) < 10 || c.position === 'fixed') continue;
        const R = e.getBoundingClientRect(); if (R.width < 100 || R.height < 50) continue;
        if (!(durch(c.backgroundColor) || (c.backgroundImage !== 'none' && durch(c.backgroundImage)) || c.backdropFilter !== 'none')) continue;
        if (e.parentElement && e.parentElement.closest('[data-gw-tafel]')) continue;
        e.setAttribute('data-gw-tafel', '');
      }
    };
    let warte = 0; const bald = () => { clearTimeout(warte); warte = setTimeout(markiere, 250); };
    markiere(); addEventListener('load', bald); new MutationObserver(bald).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) los(); else addEventListener('DOMContentLoaded', los);
})();
