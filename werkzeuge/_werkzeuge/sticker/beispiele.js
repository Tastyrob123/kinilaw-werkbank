/* Sticker editor · Probedaten zum Anschauen (Robert 05.12.2026: «Generell überall noch mehr Testdaten, dass man es besser versteht. Das ist jetzt für Sie
   zum Anschauen. Dann will ich die Probedaten rauslöschen und dann kann sie damit arbeiten.»)

   Was dazukommt, einmal, als Entwurf gespeichert: ein eigener Bereich «Example · Your own stickers» mit sechs eigenen Beispiel-Stickern, sechs Fotos des
   Hauses unter «Photos» (wie hochgeladen), zwei Beispiele unter den Favoriten. Jedes Stück trägt "beispiel": true und «Example» im Namen.
   Nur Belegtes (KINILAW 11.12.2026): Öffnungszeiten Siargao 10–21 Uhr und Hamburg 11–22 Uhr (Kontrollpanel, Beispielwerte), Hamburg Gänsemarkt (P06),
   KINILAW, Siargao · Hamburg, «Roher Fisch · sofort gegessen», «Roher Fisch · Calamansi · Kokosessig» (Sätze im Fundus), das Zeichen K,
   Farben aus dem Markenbuch, Fotos der Website. Namen auf Deutsch («Beispiel · …»), weil sie Daten sind und nicht durch die Oberfläche übersetzt werden.

   Einmal heisst: nur wenn der gespeicherte Stand noch kein Feld "beispiele" hat und in diesem Browser keine ungespeicherten Änderungen liegen.
   Entfernen: python3 beispiele_entfernen.py (setzt "beispiele": "entfernt", danach kommen sie nie wieder). */
(function () {
  'use strict';
  const FOTOS = [['b08', 'Beispiel · Foto des Hauses'], ['b14', 'Beispiel · Foto des Hauses'], ['b19', 'Beispiel · Foto des Hauses'],
    ['b01', 'Beispiel · Foto des Hauses'], ['b09', 'Beispiel · Foto des Hauses'], ['b16', 'Beispiel · Foto des Hauses']];
  const BEREICH = { id: 'b-beispiel', name: 'Beispiel · Ihre eigenen Sticker', beispiel: true };

  function bogen(f, text, oben, farbe) {
    const r = Math.min(f.b, f.h) / 2 * .8, gr = r * .13;
    return { id: SK.neueId(), typ: 'bogen', name: oben ? 'Words on the edge' : 'Words on the bottom edge', text, cx: f.b / 2, cy: f.h / 2, r: Math.round((oben ? r : r + gr * .7) * 100) / 100,
      oben, start: 25, gr: Math.round(gr * 100) / 100, schrift: { rolle: 'lauf' }, schnitt: 500, sperr: .18, farbe };
  }
  async function zeichen(id, f, farbe, mitText) {
    const k = f.art === 'blase' ? f.h * .762 : f.h, probe = await SK.zeichenEbene(id, 0, 0, 10), verh = probe.bb[3] / probe.bb[2];
    const breite = mitText ? Math.min(f.b, k) * .2 : Math.min(f.b * .5, k * .5 / verh), y = mitText ? k * .2 : k / 2 - breite * verh / 2;
    const e = await SK.zeichenEbene(id, f.b / 2 - breite / 2, y, breite); e.teile = {}; (SK.teileVon(e.roh) || []).forEach(t => { e.teile[t.k] = farbe; }); return e;
  }
  function sticker(name, art, grund, schrift, titel, zeile) {
    const d = SK.vorlage(art, { grund: { f: grund }, schriftFarbe: { f: schrift }, titel, zeile, bereich: BEREICH.id, name: 'Beispiel · ' + name });
    d.ebenen = d.ebenen.filter(e => !(e.typ === 'text' && !String(e.text || '').trim()));
    d.beispiel = true; return d;
  }
  async function bauen() {
    /* KINILAW 11.12.2026: Worte werden mit der Schrift des Hauses auf die Breite eingepasst (SK.einpassen), darum erst die Schriften laden */
    try { await Promise.race([Promise.all(['800 10px "Archivo Expanded"', '500 10px "Instrument Sans"'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 2500))]); } catch (e) { }
    const l = [];
    let d = sticker('Öffnungszeiten Siargao', 'kreis', 'tablea', 'kokos', '10–21 Uhr', 'Siargao'); d.ebenen.push(bogen(d.form, 'KINILAW', true, { f: 'kokos' })); l.push(d);
    d = sticker('Öffnungszeiten Hamburg', 'oval', 'hafenblau', 'kokos', '11–22 Uhr', 'Hamburg Gänsemarkt'); l.push(d);
    d = sticker('Kinilaw', 'kreis', 'calamansi', 'tablea', 'Kinilaw', 'Roher Fisch · sofort gegessen'); d.ebenen.push(bogen(d.form, 'SIARGAO · HAMBURG', false, { f: 'tablea' })); l.push(d);
    d = sticker('Kokosessig', 'eckig', 'kokos', 'tablea', 'Kokosessig', 'Roher Fisch · Calamansi'); l.push(d);
    d = sticker('Siargao · Hamburg', 'streifen', 'kokospalme', 'kokos', 'Siargao · Hamburg', ''); l.push(d);
    d = sticker('Zeichen K', 'kreis', 'kokos', 'tablea', '', ''); try { d.ebenen.push(await zeichen('zeichen-k', d.form, { f: 'tablea' }, false)); } catch (e) { } l.push(d);
    const jetzt = Date.now(); l.forEach((x, i) => { x.herkunft = 'neu'; x.geaendert = jetzt - i * 3600e3; });
    const fotos = await Promise.all(FOTOS.map(([k, name]) => new Promise(ok => {
      const adresse = `/kinilaw-werkbank/werkzeuge/assets/bild/${k}-1200.webp`, im = new Image();
      im.onload = () => ok({ b: 'beispiel-' + k, w: im.naturalWidth, h: im.naturalHeight, adresse, name, beispiel: true });
      im.onerror = () => ok(null); im.src = adresse;
    })));
    return { bereich: BEREICH, sticker: l, fotos: fotos.filter(Boolean) };
  }
  /* Einmal einsetzen und als Entwurf speichern */
  const WER = 'Sticker editor (examples)';
  async function einmal() {
    const A = SKA.A; if (!A || !A.basis || A.basis.beispiele || A.wiederhergestellt || SKA.ungespeichert()) return false;
    /* neu-2 (Nachprüfung 08.12.2026): «Original state» holt einen Stand ohne Feld "beispiele" zurück. Ohne diese Sperre setzte jedes Laden die Beispiele
       neu ein und speicherte einen Entwurf. Die Beispiele kommen nur, solange das Protokoll noch nichts von Julie und keine früheren Beispiele kennt. */
    try { const pr = await SKA.protokoll(); if (pr.some(x => x.wer === WER || (x.was === 'entwurf' && !/^Sticker editor/.test(x.wer || '')) || ['verworfen', 'zurueckgeholt', 'veroeffentlicht'].includes(x.was))) return false; }
    catch (e) { return false; }
    let b; try { b = await bauen(); } catch (e) { console.warn('Beispiele', e); return false; }
    SKA.aendere(a => {
      a.beispiele = 'gesetzt';
      a.bereiche = (a.bereiche || []).filter(x => x.id !== b.bereich.id).concat([b.bereich]);
      a.sticker = b.sticker.concat(a.sticker.filter(x => !x.beispiel));
      a.fotos = b.fotos.concat((a.fotos || []).filter(x => !x.beispiel));
      const g = a.galerie = a.galerie || { fav: [], hinten: [] }; g.fav = [b.sticker[0].id, b.sticker[2].id].concat((g.fav || []).filter(i => !String(i).startsWith('beispiel')));
    });
    try { await SKA.speichern(WER); } catch (e) { console.warn('Beispiele speichern', e); }
    return true;
  }
  window.SKBeispiele = { bauen, einmal };
})();
