/* Bildschirmfotos der KINILAW-Website für die Geräte bei «Device» in Visitors (11.12.2026). Handy: Startseite oben, Tablet: Karte, Rechner: Hamburg.
   node look/kinilaw_schirme.js [basis] [ausgabe]   (basis: http://127.0.0.1:9790/website/, ausgabe: /private/tmp/kinilaw-registre-schirme)
   Danach: python3 look/kinilaw_bilder.py geraete <ausgabe> und Blender -b -P look/geraet/tablet_render.py -- <ausgabe>/tablet.png <ausgabe>/tablet-render.png */
const PW = require('playwright'), fs = require('fs'), path = require('path');
const A = process.argv[2] || 'http://127.0.0.1:9790/website/', AUS = process.argv[3] || '/private/tmp/kinilaw-registre-schirme';
const SCHIRME = [
  ['handy', 'index.html', 390, 841, 0],
  ['tablet', 'karte.html', 1366, 1024, Number(process.env.TABLET_Y || 0)],
  ['rechner', 'hamburg.html', 1440, 932, Number(process.env.RECHNER_Y || 0)]];
(async () => {
  fs.mkdirSync(AUS, { recursive: true });
  const b = await PW.chromium.launch();
  for (const [name, seite, w, h, y] of SCHIRME) {
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: name === 'handy', hasTouch: name === 'handy' });
    const p = await c.newPage();
    await p.goto(A + seite, { waitUntil: 'networkidle' }); await p.waitForTimeout(2500);
    if (y) { const H = await p.evaluate(() => document.documentElement.scrollHeight); for (let t = 0; t <= y; t += 300) { await p.evaluate(t => scrollTo(0, t), t); await p.waitForTimeout(120); } await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(2500); }
    await p.screenshot({ path: path.join(AUS, name + '.png') });
    await c.close();
  }
  await b.close(); console.log('Schirme:', AUS);
})();
