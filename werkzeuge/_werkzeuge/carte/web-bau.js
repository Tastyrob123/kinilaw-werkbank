/* Speisekarten · KINILAW — Website-Seiten und Gerichte ohne Server (carte-F28; KINILAW 11.12.2026).
   Zeile für Zeile wie web.py (menue, _karte_seite, _start_seite, _ort_seite) und gerichte.py (liste, stellen, aendern, setze, preis_form),
   damit online dieselben fertigen Seiten entstehen wie am Rechner des Hauses. Reine Funktionen ohne DOM und ohne Netz: läuft im Browser (carte.js) und im
   Worker (unterbau/worker/src/wege/carte.js importiert diese Datei). Setzt globalThis.CarteWeb.
     CarteWeb.bau(karten, grundKarten, seiten) → { seiten: {datei: html}, warn: [text] }   karten/grundKarten: {kennung: Daten}, seiten: {datei: html von heute}
     CarteWeb.menue(karten), .geaendert(alt, neu), .G (Gerichte: liste, alle, stellen, aendern, setze, preis_form, preis_text, NORM, schreibweise) */
(function (wurzel) {
  'use strict';
  const KARTEN = ['siargao', 'hamburg'];
  const SEITEN = ['karte.html', 'index.html', 'siargao.html', 'hamburg.html'];
  const WAEHRUNG = { siargao: ['₱ ', ''], hamburg: ['', ' €'] };
  const BILD_NEU = 'bilder/PR-73.jpg';

  // ---------------------------------------------------------------- Python-Hilfen (html.escape, html.unescape, str.strip, str.split, re.escape)
  const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
  const BENANNT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', middot: '·', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', hellip: '…', eacute: 'é', egrave: 'è', agrave: 'à', ntilde: 'ñ', uuml: 'ü', ouml: 'ö', auml: 'ä', times: '×', deg: '°', copy: '©', reg: '®', trade: '™', bull: '•', rarr: '→', larr: '←', peso: '₱', shy: '\u00ad', euro: '€' };
  const unescape = s => String(s).replace(/&(#[0-9]+|#[xX][0-9a-fA-F]+|[A-Za-z][A-Za-z0-9]*);?/g, (m, n) => {
    if (n[0] === '#') { const c = n[1] === 'x' || n[1] === 'X' ? parseInt(n.slice(2), 16) : parseInt(n.slice(1), 10); try { return String.fromCodePoint(c); } catch (x) { return m; } }
    return Object.prototype.hasOwnProperty.call(BENANNT, n) ? BENANNT[n] : m;
  });
  const strip = s => String(s).replace(/^\s+|\s+$/g, '');
  const split = s => String(s).split(/\s+/).filter(Boolean);
  const reEsc = s => String(s).replace(/[.*+?^${}()|[\]\\\/-]/g, '\\$&');
  const istEl = x => !!x && typeof x === 'object' && x.fn === 'el' && !x.aus;
  function rfind(h, sub, start, end) { const i = h.lastIndexOf(sub, end - sub.length); return i >= start ? i : -1; }
  function index(h, sub, ab) { const i = h.indexOf(sub, ab); if (i < 0) throw new Error('substring not found'); return i; }

  // ---------------------------------------------------------------- Baum der Karte lesen (web.py _klasse, _text, _alle, _eins, karte, menue)
  function klasse(n) { const m = /\sclass="([^"]*)"/.exec(n.a[1] || ''); return m ? split(m[1]) : []; }
  function text(x) { if (typeof x === 'string') return x; if (istEl(x)) return x.a.slice(2).map(text).join(''); return ''; }
  function alle(n, kl) { const aus = []; (function geh(x) { if (!istEl(x)) return; if (klasse(x).includes(kl)) { aus.push(x); return; } x.a.slice(2).forEach(geh); })(n); return aus; }
  function eins(n, kl) { const r = alle(n, kl); return r.length ? strip(text(r[0])) : ''; }
  function karte(d) {
    const rub = [];
    const geh = x => {
      if (!istEl(x)) return;
      const kl = klasse(x);
      if (kl.includes('sb-h')) { rub.push({ name: strip(text(x)), eintraege: [] }); return; }
      if (kl.includes('sb-g')) {
        const art = kl.includes('sb-schritt') ? 'schritt' : kl.includes('sb-saeure') ? 'saeure' : 'p', zeile = alle(x, 'sb-zeile')[0] || x;
        const g = { art, nr: eins(zeile, 'sb-nr'), name: eins(zeile, 'sb-pn'), preis: eins(zeile, 'sb-preis'), sorte: eins(x, 'sb-sorte'), beschreibung: eins(x, 'sb-t'), herkunft: eins(zeile, 'sb-herk') };
        if ((g.name || g.nr) && rub.length) rub[rub.length - 1].eintraege.push(g);
        return;
      }
      x.a.slice(2).forEach(geh);
    };
    (d.seiten || []).forEach(s => { if (!s.aus) s.a.slice(1).forEach(geh); });
    return { rubriken: rub };
  }
  function menue(karten) {
    return { name: 'KINILAW', quelle: 'Speisekarten (KINILAW), Karten Siargao und Hamburg',
      karten: KARTEN.filter(z => karten[z]).map(z => Object.assign({ kennung: z, name: karten[z].name || z }, karte(karten[z]))) };
  }

  // ---------------------------------------------------------------- Seiten der Website (web.py _gerichte … BAUER)
  const n = t => strip(unescape(String(t == null ? '' : t)).replace(/\u00ad/g, '').replace(/\s+/g, ' ')).toUpperCase();
  const schluessel = g => g.nr || 'name:' + n(g.name);
  function gerichte_(m) {
    const g = {}, schale = {}; let schritte = null, saeuren = null;
    for (const k of m.karten) {
      const st = [], sa = [];
      for (const r of k.rubriken) for (const x of r.eintraege) {
        if (x.art === 'schritt') st.push(x);
        else if (x.art === 'saeure') sa.push(x);
        else if (!x.nr && n(r.name) === 'DIE EIGENE SCHALE') schale[k.kennung] = x.preis;
        else { const s = schluessel(x); if (!g[s]) g[s] = Object.assign({}, x, { rubrik: r.name, preise: {} }); g[s].preise[k.kennung] = x.preis; }
      }
      if (st.length && schritte === null) schritte = st;
      if (sa.length && saeuren === null) saeuren = sa;
    }
    return { gerichte: g, schale, schritte: schritte || [], saeuren: saeuren || [] };
  }
  const preis = (z, p) => { const w = WAEHRUNG[z] || ['', '']; return w[0] + p + w[1]; };
  function preiszeile(preise, tag) {
    tag = tag || 'p';
    if (!Object.values(preise).some(Boolean)) return '';
    const b = Object.entries(preise).filter(([, p]) => p).map(([z, p]) => '<b>' + e(z.toUpperCase()) + ' ' + e(preis(z, p)) + '</b>').join('');
    return '<' + tag + ' class="gang__s gang__preis">' + b + '</' + tag + '>';
  }
  const NR_RE = /<p class="(gang__nr|kachel__nr)"><span>(.*?)<\/span>(.*?)<\/p>/;
  const gesetzterText = t => strip(t.replace(/\u00ad/g, '').replace(/\s+/g, ' '));
  function ersetzeText(block, muster, alt, neu) {
    if (gesetzterText(alt) === gesetzterText(neu)) return block;
    return block.replace(muster, (x, a, b, c) => a + e(neu) + c);
  }
  function gerichtAnpassen(block, g0, g) {
    block = ersetzeText(block, /(<p class="(?:gang|kachel)__nr"><span>[^<]*<\/span>)(.*?)(<\/p>)/, g0.sorte, g.sorte);
    block = ersetzeText(block, /(<h[23][^>]*>)(.*?)(<\/h[23]>)/, g0.name, g.name);
    block = ersetzeText(block, /(<p class="(?:lead|kachel__was)">)(.*?)(<\/p>)/, g0.beschreibung, g.beschreibung);
    if (gesetzterText(g0.name) !== gesetzterText(g.name)) block = block.replace(/alt="([^"]*?) [^"]*"/, (x, a) => 'alt="' + a + ' ' + e(g.name) + '"');
    return block;
  }
  function liste_(h, art, ger, grund, mitPreis, rubrikNeu) {
    const re = new RegExp('<article class="' + art + '(?: [^"]*)?"[^>]*>[\\s\\S]*?</article>', 'g'), tr = [];
    let x; while ((x = re.exec(h))) tr.push({ s: x.index, e: x.index + x[0].length, t: x[0] });
    if (!tr.length) return h;
    const aus = [], da = new Set();
    for (const y of tr) {
      let b = y.t;
      const m = NR_RE.exec(b), k = m ? m[2] : '';
      const g = ger[k], g0 = grund[k];
      if (!g) continue;
      da.add(k);
      b = gerichtAnpassen(b, g0 || g, g);
      if (mitPreis) b = b.slice(0, b.lastIndexOf('</div></article>')) + preiszeile(g.preise) + '</div></article>';
      aus.push(b);
    }
    if (rubrikNeu != null) {
      const vorlage = tr[tr.length - 1].t;
      for (const k of Object.keys(ger)) {
        const g = ger[k];
        if (da.has(k) || k in grund || n(g.rubrik) !== n(rubrikNeu)) continue;
        let b = vorlage;
        b = b.replace(/<img src="[^"]*" alt="[^"]*"/, () => '<img src="' + BILD_NEU + '" alt="' + e(strip(g.nr + ' ' + g.name)) + '"');
        b = b.replace(/(<p class="(?:gang|kachel)__nr"><span>)[^<]*(<\/span>).*?(<\/p>)/, (z, a, c, d) => a + e(g.nr) + c + e(g.sorte) + d);
        b = b.replace(/(<h[23][^>]*>).*?(<\/h[23]>)/, (z, a, c) => a + e(g.name) + c);
        b = b.replace(/(<p class="(?:lead|kachel__was)">).*?(<\/p>)/, (z, a, c) => a + e(g.beschreibung) + c);
        b = b.replace(/<p class="gang__s"><b>[^<]*<\/b>[^<]*<\/p>/g, '');
        b = b.replace(/<p class="gang__s gang__preis">.*?<\/p>/g, '');
        if (mitPreis) b = b.slice(0, b.lastIndexOf('</div></article>')) + preiszeile(g.preise) + '</div></article>';
        aus.push(b);
      }
    }
    for (let i = 0; i < aus.length; i++) {
      aus[i] = aus[i].replace(/style="--i:\d+"/, 'style="--i:' + i + '"');
      if (art === 'gang') aus[i] = aus[i].replace(/^<article class="gang(?: gang--um)?"/, '<article class="gang' + (i % 2 ? ' gang--um' : '') + '"');
    }
    return h.slice(0, tr[0].s) + aus.join('') + h.slice(tr[tr.length - 1].e);
  }
  function abschnitt(h, kl) {
    const m = new RegExp('<section class="[^"]*\\b' + reEsc(kl) + '\\b[^"]*"').exec(h);
    if (!m) return null;
    return [m.index, index(h, '</section>', m.index) + '</section>'.length];
  }
  function inAbschnitt(h, kl, f) {
    const ab = abschnitt(h, kl);
    if (!ab) throw new Error('section ' + kl + ' not found');
    return h.slice(0, ab[0]) + f(h.slice(ab[0], ab[1])) + h.slice(ab[1]);
  }
  function jeKarte(m, z) {
    const k = m.karten.find(x => x.kennung === z), aus = {};
    for (const r of (k || {}).rubriken || []) for (const g of r.eintraege) {
      if ((g.art === 'p' && g.nr) || (g.art === 'p' && n(r.name) !== 'DIE EIGENE SCHALE')) { const p = {}; p[z] = g.preis; aus[schluessel(g)] = Object.assign({}, g, { rubrik: r.name, preise: p }); }
    }
    return aus;
  }
  const nurRubrik = (ger, rub) => { const a = {}; for (const k of Object.keys(ger)) if (n(ger[k].rubrik) === rub) a[k] = ger[k]; return a; };
  function reihe(b, re, neu, alt, f) {
    const st = [...b.matchAll(re)];
    if (!st.length || st.length !== alt.length) return b;
    const alteNamen = new Map(alt.map((x,i) => [n(x.name), i]));
    const aus = neu.map((x, i) => {
      const j = alteNamen.get(n(x.name)) ?? Math.min(i, alt.length - 1);
      return f(st[j][0], x, alt[j]).replace(/style="--i:\d+"/, 'style="--i:' + i + '"');
    });
    const ende = st[st.length - 1];
    return b.slice(0, st[0].index) + aus.join('') + b.slice(ende.index + ende[0].length);
  }
  function karteSeite(m, g0, h) {
    const G = gerichte_(m), G0 = gerichte_(g0);
    h = inAbschnitt(h, 'gaenge', b => liste_(b, 'gang', G.gerichte, G0.gerichte, true, 'Die Karte'));
    h = inAbschnitt(h, 'nur-si', b => liste_(b, 'kachel', nurRubrik(G.gerichte, 'NUR AUF SIARGAO'), G0.gerichte, true, 'Nur auf Siargao'));
    h = inAbschnitt(h, 'schale', b => {
      if (G.schritte.length !== G0.schritte.length) b = b.replace('Sechs Schritte. ', '');
      const p = preiszeile(G.schale, 'span');
      if (p) b = b.replace(/(<div class="kopfzeile"><h2[^>]*>[^<]*<\/h2><p class="text">)(.*?)(<\/p>)/, (z, a, c, d) => a + c + p + d);
      return reihe(b, /<div class="schritt" style="--i:\d+"><h3>(.*?)<\/h3><p>(.*?)<\/p><\/div>/g, G.schritte, G0.schritte, (blk, nn, a) => {
        blk = ersetzeText(blk, /(<h3>)(.*?)(<\/h3>)/, a.name, nn.name);
        return ersetzeText(blk, /(<\/h3><p>)(.*?)(<\/p>)/, a.beschreibung, nn.beschreibung);
      });
    });
    const andereAnzahl = G.saeuren.length !== G0.saeuren.length;
    if (andereAnzahl) h = h.replace('fünf Säuren, ', G.saeuren.length ? 'Säuren, ' : '');
    return inAbschnitt(h, 'saeuren', b => {
      if (!G.saeuren.length && G0.saeuren.length) return '';
      if (andereAnzahl) b = b.replace('>Fünf Säuren</h2>', '>Säuren</h2>')
        .replace(' An jedem Ort stehen dieselben fünf auf der Karte, von der mildesten bis zur schärfsten.', '');
      return reihe(b, /<div class="saeure" style="--i:\d+">.*?<\/p><p>.*?<\/p><\/div>/g, G.saeuren, G0.saeuren, (blk, nn, a) => {
        blk = ersetzeText(blk, /(<h3>)(.*?)(<\/h3>)/, a.name, nn.name);
        blk = ersetzeText(blk, /(<p class="saeure__ort">)(.*?)(<\/p>)/, a.herkunft, nn.herkunft);
        return ersetzeText(blk, /(<\/p><p>)(.*?)(<\/p><\/div>)$/, a.beschreibung, nn.beschreibung);
      });
    });
  }
  function startSeite(m, g0, h) { const G = gerichte_(m), G0 = gerichte_(g0); return liste_(h, 'kachel', nurRubrik(G.gerichte, 'DIE KARTE'), G0.gerichte, false); }
  const ortSeite = (z, kl) => (m, g0, h) => {
    const G = jeKarte(m, z), G0 = jeKarte(g0, z);
    return inAbschnitt(h, kl, b => liste_(b, 'kachel', nurRubrik(G, z === 'siargao' ? 'NUR AUF SIARGAO' : 'DIE KARTE'), G0, false));
  };
  const BAUER = { 'karte.html': karteSeite, 'index.html': startSeite, 'siargao.html': ortSeite('siargao', 'nur-si'), 'hamburg.html': ortSeite('hamburg', 'hkarte') };

  // ---------------------------------------------------------------- Grundseite der Menüseite (carte-F70, 10.12.2026; web.py _grundseite, _mit_grund)
  // Die Menüseite ändert nur, was sich seit dem Grundstand an einem Gericht geändert hat, und braucht dafür die Seite der Website. Online ist die «Seite von heute»
  // nach einem Veröffentlichen die gebaute Seite: Wurde danach eine frühere Fassung zurückgeholt (gleich dem Grundstand), blieb die Änderung auf menu.html stehen.
  // Darum trägt jede gebaute Menüseite, die von der Seite der Website abweicht, deren ursprüngliche Stellen als Kommentar vor </body>; vor jedem Bau wird daraus
  // die Seite der Website zurückgesetzt. Passt der Kommentar nicht mehr zur Seite (z. B. in Edit website geändert), gilt die Seite, wie sie ist.
  const GRUND_RE = /<!--carte-grund ([^<>]*)-->\n?/;
  const stuecke = h => h.split(/(?=<article |<\/article>|<div class="schritt" |<div class="saeure" |<span class="gang__s gang__preis">|<\/section>)/).filter(Boolean);
  function fnv(s) { const b = new TextEncoder().encode(s); let x = 0x811c9dc5; for (let i = 0; i < b.length; i++) { x ^= b[i]; x = Math.imul(x, 0x01000193) >>> 0; } return x; }
  const GE = { '%': '%25', '-': '%2D', '<': '%3C', '>': '%3E' }, GU = { '25': '%', '2D': '-', '3C': '<', '3E': '>' };
  function grundseite(h) {
    const x = GRUND_RE.exec(h);
    if (!x) return h;
    const ohne = h.slice(0, x.index) + h.slice(x.index + x[0].length);
    let d; try { d = JSON.parse(x[1].replace(/%(25|2D|3C|3E)/g, (y, c) => GU[c])); } catch (er) { return ohne; }
    const t = stuecke(ohne);
    if (!d || !Array.isArray(d.h) || t.length !== d.n) return ohne;
    for (const [i, k, f] of d.h) if (fnv(t.slice(i, i + k).join('')) !== f) return ohne;
    for (let j = d.h.length - 1; j >= 0; j--) { const [i, k, , alt] = d.h[j]; t.splice(i, k, alt); }
    return t.join('');
  }
  function mitGrund(grund, neu) {
    if (grund === neu) return neu;
    const a = stuecke(grund), b = stuecke(neu);
    let p = 0; while (p < a.length && p < b.length && a[p] === b[p]) p++;
    let s = 0; while (s < a.length - p && s < b.length - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
    const A = a.slice(p, a.length - s), B = b.slice(p, b.length - s), N = A.length, M = B.length, Z = M + 1, L = new Int32Array((N + 1) * Z);
    for (let i = N - 1; i >= 0; i--) for (let j = M - 1; j >= 0; j--) L[i * Z + j] = A[i] === B[j] ? L[(i + 1) * Z + j + 1] + 1 : Math.max(L[(i + 1) * Z + j], L[i * Z + j + 1]);
    const st = []; let i = 0, j = 0;
    while (i < N || j < M) {
      if (i < N && j < M && A[i] === B[j]) { i++; j++; continue; }
      const i0 = i, j0 = j;
      while ((i < N || j < M) && !(i < N && j < M && A[i] === B[j])) { if (j < M && (i === N || L[i * Z + j + 1] >= L[(i + 1) * Z + j])) j++; else i++; }
      st.push([p + j0, j - j0, fnv(B.slice(j0, j).join('')), A.slice(i0, i).join('')]);
    }
    const marke = '<!--carte-grund ' + JSON.stringify({ n: b.length, h: st }).replace(/[%<>-]/g, c => GE[c]) + '-->\n', k = neu.lastIndexOf('</body>');
    return k < 0 ? neu + marke : neu.slice(0, k) + marke + neu.slice(k);
  }

  function bau(karten, grundKarten, seiten) {
    const m = menue(karten), g0 = menue(grundKarten || {}), aus = {}, warn = [];
    for (const datei of SEITEN) {
      if (seiten[datei] == null) { if (datei === 'karte.html') throw new Error('website build stopped: the menu page of the website has changed its layout'); continue; }
      const h = grundseite(seiten[datei]);
      try { const neu = BAUER[datei](m, g0, h); aus[datei] = mitGrund(h, neu); }
      catch (x) {
        if (datei === 'karte.html') throw new Error('website build stopped: the menu page of the website has changed its layout');
        aus[datei] = h; warn.push(datei + ': the page has a different layout, its lists stay as they are');
      }
    }
    return { seiten: aus, warn: [...new Set(warn)], menue: m };
  }
  const geaendert = (alt, neu) => SEITEN.filter(s => neu[s] != null && alt[s] !== neu[s]);

  // ---------------------------------------------------------------- Gerichte (gerichte.py)
  const NORM = t => strip(String(t == null ? '' : t).replace(/\s+/g, ' ')).toUpperCase();
  function gericht(nn) {
    const zeile = alle(nn, 'sb-zeile')[0] || nn;
    const vari = alle(nn, 'sb-var').map(v => [eins(v, 'sb-vn'), eins(v, 'sb-preis')]);
    return { name: eins(zeile, 'sb-pn'), nr: eins(zeile, 'sb-nr'), marken: split(eins(zeile, 'sb-k')), preis: eins(zeile, 'sb-preis'), varianten: vari.filter(x => x[0] || x[1]), beschreibung: eins(nn, 'sb-t') };
  }
  function liste(z, d) {
    const aus = [], st = { rubrik: '', unter: '' };
    (d.seiten || []).forEach((s, i) => {
      if (s.aus) return;
      const geh = (x, pfad, seite) => {
        if (!istEl(x)) return;
        const kl = klasse(x);
        if (kl.includes('sb-h')) { st.rubrik = strip(text(x)); st.unter = ''; return; }
        if (kl.includes('sb-zw')) { st.unter = strip(text(x)); return; }
        if (kl.includes('sb-g')) { const g = gericht(x); if (g.name || g.preis || g.varianten.length) aus.push(Object.assign({ id: z + '|' + pfad, karte: z, karte_name: d.name || z, seite, pfad, rubrik: st.rubrik, unter: st.unter }, g)); return; }
        x.a.slice(2).forEach((y, j) => geh(y, pfad + '.a.' + (j + 2), seite));
      };
      s.a.slice(1).forEach((y, j) => geh(y, 'seiten.' + i + '.a.' + (j + 1), i + 1));
    });
    return aus;
  }
  const alleG = karten => Object.keys(karten).flatMap(z => liste(z, karten[z]));
  function knoten(d, pfad) { let x = d; for (const t of pfad.split('.')) x = /^\d+$/.test(t) ? x[+t] : x[t]; return x; }
  function setzeText(el, t) {
    const traeger = x => {
      if (!x || typeof x !== 'object' || x.fn !== 'el') return null;
      if (x.a.slice(2).some(y => typeof y === 'string')) return x;
      for (const y of x.a.slice(2)) { const r = traeger(y); if (r) return r; }
      return x.a.length === 2 ? x : null;
    };
    const tr = traeger(el); if (!tr) return false;
    const rest = tr.a.slice(2).filter(y => typeof y !== 'string');
    tr.a.splice(2, tr.a.length - 2, t, ...rest);
    return true;
  }
  function preisForm(v) {
    const t = strip(String(v == null ? '' : v)).replace(/^\s*(?:₱|€|php|eur)\s*|\s*(?:php|₱|€|eur)\s*$/gi, '');
    const einsP = x => { const mm = /^(\d{1,5})(?:[.,](\d{1,2}))?$/.exec(strip(x)); if (!mm) return null; return mm[2] && parseInt(mm[2], 10) ? mm[1] + ',' + mm[2].padEnd(2, '0') : mm[1]; };
    const tl = t.split('/').map(einsP);
    return tl.some(x => x === null) ? t : tl.join(' / ');
  }
  function setze(d, pfad, neu) {
    const nn = knoten(d, pfad), zeile = alle(nn, 'sb-zeile')[0] || nn, fertig = [];
    if (neu.name != null) { const el = alle(zeile, 'sb-pn'); if (el.length && setzeText(el[0], strip(String(neu.name)))) fertig.push('name'); }
    if (neu.preis != null) { const el = alle(zeile, 'sb-preis'); if (el.length && setzeText(el[0], preisForm(neu.preis))) fertig.push('preis'); }
    if (neu.beschreibung != null) { const el = alle(nn, 'sb-t'); if (el.length && setzeText(el[0], strip(String(neu.beschreibung)))) fertig.push('beschreibung'); }
    if (neu.varianten && neu.varianten.length) {
      alle(nn, 'sb-var').forEach((v, i) => {
        const x = neu.varianten[i]; if (!x) return;
        if (x[0] != null && alle(v, 'sb-vn').length) setzeText(alle(v, 'sb-vn')[0], strip(String(x[0])));
        if (x[1] != null && alle(v, 'sb-preis').length) setzeText(alle(v, 'sb-preis')[0], preisForm(x[1]));
      });
      fertig.push('varianten');
    }
    return fertig;
  }
  const WEBSEITEN = [['karte.html', 'Karte'], ['index.html', 'Start'], ['siargao.html', 'Siargao'], ['hamburg.html', 'Hamburg']];
  const preisText = g => g.preis || g.varianten.filter(v => v[1]).map(v => v[1]).join(' / ');
  const gleich = (g, k) => NORM(g.name) === k;   // KINILAW: dasselbe Gericht auf beiden Karten mit eigenem Preis (₱, €); der Preis zählt nicht
  function stehtAuf(h, name) {
    const w = NORM(name).replace(/\s*\/\s*/g, '/'), w2 = w.replace(/\s*\(\s*[\d.]+%\s*\)$/, '');
    const re = />([^<>]+)</g; let x;
    while ((x = re.exec(h))) {
      const t = NORM(unescape(x[1])).replace(/\s*\/\s*/g, '/'), t2 = t.replace(/\s*\([^()]*\)$/, '');
      if (t === w || t === w2 || t2 === w || t2 === w2 || [w, w2].some(y => new RegExp('(^|, )' + reEsc(y) + '(, | AND |$)').test(t))) return true;
    }
    return false;
  }
  function stellen(karten, name, seiten, preis) {
    const k = NORM(name), ag = alleG(karten);
    const treffer = k ? ag.filter(g => gleich(g, k, preis)) : [];
    const andere = ag.filter(g => k && NORM(g.name) === k && !treffer.includes(g)).map(g => ({ karte: g.karte, karte_name: g.karte_name, seite: g.seite, rubrik: g.rubrik, preis: preisText(g), id: g.id }));
    const st = treffer.map(g => ({ art: 'pdf', karte: g.karte, karte_name: g.karte_name, seite: g.seite, rubrik: g.rubrik, preis: preisText(g), varianten: g.varianten, id: g.id, text: g.karte_name + '-PDF, Seite ' + g.seite }));
    if (treffer.length && seiten) for (const [datei, tt] of WEBSEITEN) { const h = seiten[datei]; if (h && stehtAuf(h, name)) st.push({ art: 'website', seite: datei, titel: tt, text: 'Website: ' + tt }); }
    return { name, n: st.length, stellen: st, andere, text: st.map(s => s.text).join(', ') };
  }
  function aendern(karten, name, neu, nur, ohne, preis) {
    const k = NORM(name), aus = {};
    for (const z of Object.keys(karten)) {
      if (z === ohne) continue;
      let nd = null;
      for (const g of liste(z, karten[z])) {
        if (!gleich(g, k, preis) || (nur && nur.length && !nur.includes(g.id))) continue;
        if (!nd) nd = JSON.parse(JSON.stringify(karten[z]));
        const ohneP = Object.assign({}, neu); delete ohneP.preis;
        setze(nd, g.pfad, preis == null || NORM(preisText(g)) === NORM(preis) ? neu : ohneP);
      }
      if (nd) aus[z] = nd;
    }
    return aus;
  }
  function schreibweise(h) {   // carte.py _web_schreibweise(): Schreibweise der Gerichte auf karte.html
    const aus = {}, re = /<h[23][^>]*>(.*?)<\/h[23]>/g; let x;
    while ((x = re.exec(h || ''))) { const t = strip(unescape(x[1].replace(/<[^>]+>/g, '')).replace(/\u00ad/g, '')); if (t) { const s = NORM(t).replace(/\s*\/\s*/g, '/'); if (!(s in aus)) aus[s] = t; } }
    return aus;
  }
  function gerichteListe(karten, menuHtml) {
    const w = schreibweise(menuHtml);
    return { gerichte: alleG(karten).map(g => Object.assign({}, g, { preis_text: preisText(g), anzeige: w[NORM(g.name).replace(/\s*\/\s*/g, '/')] || g.name })) };
  }

  wurzel.CarteWeb = { KARTEN, SEITEN, menue, bau, geaendert, G: { liste, alle: alleG, stellen, aendern, setze, preis_form: preisForm, preis_text: preisText, NORM, schreibweise, gerichteListe } };
})(typeof globalThis !== 'undefined' ? globalThis : this);
