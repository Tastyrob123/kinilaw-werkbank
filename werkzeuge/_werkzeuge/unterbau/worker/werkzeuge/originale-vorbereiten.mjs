/* Unterbau · Originale des Brand book für den Worker (livre-F62): legt <assets>/_werkzeuge/livre/originale/ an (nicht im Git).
     <datei>      die Originale der Fotos (Instagram des Hauses, _quelle/instagram/bilder), so wie sie sind, höchstens 25 MiB je Datei
     index.json   {foto: datei} für jedes Foto aus website/bilder.json, dessen Original da ist
   Der Worker liefert sie nur hinter der Anmeldung aus (alles unter /_werkzeuge/). weg.js (weg/wege/livre.js) rechnet daraus «Print», «Web» und die Formate.
   Für das Haus mit haus-vorbereiten.mjs --originale. Robert hat am 09.12.2026 zugestimmt («Ja, aufs Konto», livre.py Zeile 35): die Originale
   dürfen in den Speicher des Cloudflare-Kontos von KINILAW, hinter der Anmeldung. Hochgeladen wird trotzdem erst auf sein Wort.
   node werkzeuge/originale-vorbereiten.mjs <assets-ordner> [quelle] */
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { homedir } from 'node:os';

const PROJ = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..');
const STANDARD = [join(PROJ, '_quelle', 'instagram', 'bilder'), join(homedir(), 'Desktop', 'Website-Projekte', 'KINILAW Siargao', '_quelle', 'instagram', 'bilder')];

export function originaleVorbereiten(assets, quelle) {
  const q = quelle || STANDARD.find(p => existsSync(p));
  const ziel = join(assets, '_werkzeuge', 'livre', 'originale');
  if (!q || !existsSync(q)) {   // ohne Originale (KINILAW, livre/OFFEN-KINILAW.md Punkt 2): Liste «null», weg.js antwortet wie ohne Liste, nur ohne 404 in der Konsole
    mkdirSync(ziel, { recursive: true }); writeFileSync(join(ziel, 'index.json'), 'null');
    return { zahl: 0, grund: 'Ordner der Originale fehlt' };
  }
  const bilder = JSON.parse(readFileSync(join(PROJ, 'website', 'bilder.json'), 'utf8'));
  mkdirSync(ziel, { recursive: true });
  const index = {};
  for (const [id, b] of Object.entries(bilder)) {
    const src = b && b.src;
    if (!src || !/^[A-Za-z0-9._-]+$/.test(src)) continue;
    const p = join(q, src);
    if (!existsSync(p) || statSync(p).size > 25 * 1024 * 1024) continue;
    copyFileSync(p, join(ziel, src));
    index[id] = src;
  }
  writeFileSync(join(ziel, 'index.json'), JSON.stringify(index));
  return { zahl: Object.keys(index).length, quelle: q };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) { console.error('Assets-Ordner angeben.'); process.exit(1); }
  const r = originaleVorbereiten(process.argv[2], process.argv[3]);
  console.log('Originale:', r.zahl, r.quelle || r.grund);
}
