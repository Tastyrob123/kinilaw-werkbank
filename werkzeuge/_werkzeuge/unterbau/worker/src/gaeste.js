/* Unterbau · Wege der Gäste (ohne Anmeldung, von der öffentlichen Website): Frage aus dem Chat, Fehlermeldungen.
   Form der gespeicherten Frage und Anfrage wie reception.py formular() (WEGE.md Teil 2, 1.2), abgelegt in den Einträgen
   «reception:fragen» und «reception:anfragen», die Inquiries & chat liest. «Datenbank für Anfragen» ist noch offen (FRAGEN.md):
   heute der Speicher des Hauses im Worker, umstellbar an dieser einen Stelle. */
import { fehler, json, jsonLesen, sauber, GROESSE } from './schutz.js';

const ZONE = 'Asia/Manila';
const SAMMLUNG = 2000;   // gemeinsam-F42: höchstens so viele Fragen und Anfragen (älteste erledigte gehen zuerst)
const THEMEN = [['Opening hours', /\b(open|opening|close|closing|closed|hours?|time|today|tonight|late)\b/],
  ['Breakfast', /breakfast|brekk|brunch|eggs?\b|bagel|pancake/],
  ['Food & menu', /\b(food|menu|eat|dish|vegan|vegetarian|gluten|allerg|burger|curry|pita|dessert|cake|kids? menu|halal|spicy)/],
  ['Coffee & juices', /coffee|latte|espresso|juice|smoothie|matcha|coconut|kombucha|tea\b/],
  ['Beer & bar', /beer|draught|draft|cocktail|martini|wine|alcohol|\bbar\b|happy hour|byo/],
  ['Pool & playground', /pool|billiard|cue|playground|slide|kids|children|family|baby|high chair/],
  ['Events', /event|market|screening|party|live|music|football|sport|game|watch/],
  ['Finding us', /where|address|location|direction|map|parking|park\b|motor|scooter|tricycle|walk/],
  ['Contact & booking', /phone|call|number|book|reserv|table for|whatsapp|contact|email/],
  ['Delivery', /deliver|takeaway|take away|travelgo|grab|foodpanda|order/],
  ['Wifi & payment', /wi-?fi|internet|password|card|cash|gcash|pay|payment|laptop|work/]];
const thema = t => { t = String(t || '').toLowerCase(); for (const [n, re] of THEMEN) if (re.test(t)) return n; return 'Other questions'; };

function zeitImHaus(zone) {
  const d = new Date(), p = {};
  new Intl.DateTimeFormat('en-GB', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' })
    .formatToParts(d).forEach(x => { p[x.type] = x.value; });
  const t = { j: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, mi: +p.minute, s: +p.second };
  const v = Math.round((Date.UTC(t.j, t.m - 1, t.d, t.h, t.mi, t.s) - Math.floor(d.getTime() / 1000) * 1000) / 60000);
  const z = n => String(n).padStart(2, '0'), a = Math.abs(v);
  return `${t.j}-${z(t.m)}-${z(t.d)}T${z(t.h)}:${z(t.mi)}:${z(t.s)}${v < 0 ? '-' : '+'}${z(Math.floor(a / 60))}:${z(a % 60)}`;
}

export async function formular(request, env, haus) {
  const d = await jsonLesen(request, GROESSE.gast);
  if (d.website) return json({ ok: true });   // Falle für Programme: nichts speichern
  const frage = sauber(d.frage, 1200);
  if (frage.length < 2) return fehler(422, 'FORMULAR · Please write your question.', 'formular');
  const name = sauber(d.name, 120), kontakt = sauber(d.kontakt, 160);
  if (kontakt && !/^(?:[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}|\+?[\d\s/().-]{7,24}|@?[A-Za-z0-9._]{2,40})$/.test(kontakt))
    return fehler(422, 'FORMULAR · Please check your phone number, email or Instagram name.', 'formular');
  let seite = String(d.seite || '').slice(0, 160);
  seite = seite.charAt(0) === '/' ? seite.replace(/[^\w./?#=&%-]/g, '') : '';
  const z = zeitImHaus(env.ZEITZONE || ZONE);
  const zufall = [...crypto.getRandomValues(new Uint8Array(3))].map(b => b.toString(16).padStart(2, '0')).join('');
  const fid = `fragen/${z.slice(0, 10)}/${z.slice(11, 19).replace(/:/g, '-')}-${zufall}.json`;
  const f = { zeit: z, frage, thema: thema(frage), name, kontakt, seite, anfrage: '' };
  if (d.probe === true) { f.probe = true; f.beispiel = true; }
  if (name || kontakt) {
    const aid = fid.replace('fragen/', 'anfragen/');
    const a = { zeit: z, art: 'frage', frage, name, kontakt, seite, status: 'neu', antwort: { text: '', fassung: 0 }, frage_id: fid };
    if (f.probe) { a.probe = true; a.beispiel = true; }
    await haus.sammlungSetzen('reception:anfragen', aid, a, SAMMLUNG);
    f.anfrage = aid;
  }
  await haus.sammlungSetzen('reception:fragen', fid, f, SAMMLUNG);
  return json({ ok: true });
}

/* Fehlermeldungen von Seiten (Werkzeug ohne weg.js, Website): letzte 200 je Werkzeug, nur Text */
export async function fehlerMeldung(request, haus, werkzeug) {
  const d = await jsonLesen(request, GROESSE.fehler).catch(e => { if (e instanceof Response && e.status === 415) return {}; throw e; });
  const text = sauber(d.text || d.fehler || JSON.stringify(d).slice(0, 400), 600);
  await haus.anhaengen('fehler:' + werkzeug, { zeit: new Date().toISOString().slice(0, 19), text, wo: sauber(d.wo || d.seite, 200) }, 200);
  return werkzeug === 'studio' ? new Response(null, { status: 204 }) : json({ ok: true });
}
