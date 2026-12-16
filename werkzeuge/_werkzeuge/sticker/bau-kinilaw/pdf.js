/* Sticker bearbeiten · KINILAW · Druckdateien der Bereiche (11.12.2026). Aufruf bei laufendem Werkzeug: node bau-kinilaw/pdf.js [adresse]
   Je Bereich aus bereiche.json eine PDF in haus/pdf/kinilaw-sticker-<bereich>.pdf: jeder Sticker des Bereichs eine Seite, gebaut mit derselben
   Druckausgabe wie «PDF für die Druckerei» im Werkzeug (SKDruck.pdf: 3 mm Beschnitt, Schnittlinie CutContour, Schriften eingebettet).
   Bei The Cat & Gun lagen hier die Druckdateien der gedruckten Bögen; KINILAW-Sticker sind noch nie gedruckt worden. */
const pw = require('/Users/robertreff/Cloud-Haeuser/_pruef-node/node_modules/playwright');
const fs = require('fs'), path = require('path');
const W = path.resolve(__dirname, '..');
const URL = process.argv[2] || 'http://127.0.0.1:9790/_werkzeuge/sticker/';
const bereiche = JSON.parse(fs.readFileSync(path.join(W, 'bereiche.json'), 'utf8')).bereiche;
(async () => {
  const b = await pw.chromium.launch(), p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(URL); await p.waitForFunction(() => window.SKA && SKA.A.arbeit && window.SKDruck, null, { timeout: 30000 });
  await p.evaluate(() => document.fonts.ready);
  fs.mkdirSync(path.join(W, 'haus/pdf'), { recursive: true });
  for (const be of bereiche) {
    const b64 = await p.evaluate(async id => {
      const l = (SKA.A.arbeit.sticker || []).filter(s => s.bereich === id);
      if (!l.length) throw new Error('keine Sticker im Bereich ' + id);
      await SKDruck.ladeLibs();
      const G = await PDFLib.PDFDocument.create();
      for (const s of l) { const ein = await PDFLib.PDFDocument.load(await SKDruck.pdf(s)); for (const pg of await G.copyPages(ein, ein.getPageIndices())) G.addPage(pg); }
      G.setTitle('KINILAW · Sticker'); G.setCreator('Sticker bearbeiten · KINILAW'); G.setProducer('Sticker bearbeiten');
      const u = await G.save({ useObjectStreams: false }); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s);
    }, be.id);
    const ziel = path.join(W, 'haus/pdf', path.basename(be.pdf));
    fs.writeFileSync(ziel, Buffer.from(b64, 'base64')); console.log(ziel, fs.statSync(ziel).size);
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
