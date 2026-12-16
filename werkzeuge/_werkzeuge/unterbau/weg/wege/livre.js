  /* Brand book (livre), livre-F62: api/stand und api/bild wie livre.py, gerechnet im Browser. Die Originale liegen beim Haus unter
     /kinilaw-werkbank/werkzeuge/_werkzeuge/livre/originale/ (hinter der Anmeldung; worker/werkzeuge/originale-vorbereiten.mjs, Liste index.json {foto: datei}). Gibt es die Liste
     nicht, antworten beide Wege 404 wie bisher: das Brand book schneidet dann aus der Website-Fassung (browserBild) und sagt das im Fotofenster.
     Der Rest (ZIP, Farben, Zeichen, Style guide) entsteht ohnehin im Browser. */
  (function () {
    var ORIG = '/kinilaw-werkbank/werkzeuge/_werkzeuge/livre/originale/', PAPIER = '#f7f1e5', SCHLUESSEL = 'kinilaw';   // Vorsilbe wie livre/haus-livre.js (datei)
    var FORMATE = { instagram: [1080, 1350], story: [1080, 1920], web: [2000, null], druck: [null, null] };
    var liste = null;
    var holen = function (rel) { return D.echtFetch(D.absolut(rel), { cache: 'no-store', credentials: 'same-origin' }); };
    function originale() {
      if (!liste) { liste = holen(ORIG + 'index.json').then(function (r) { return r.ok ? r.json() : null; }, function () { return null; }); liste.then(function (x) { if (!x) liste = null; }); }
      return liste;
    }
    function fundus() {
      return holen('/kinilaw-werkbank/werkzeuge/_werkzeuge/fundus/stand.json').then(function (r) { return r.ok ? r.json() : null; }, function () { return null; }).then(function (d) {
        if (d) return d;
        return holen('/kinilaw-werkbank/werkzeuge/_werkzeuge/fundus/fundus.json').then(function (r) { if (!r.ok) throw D.fehler(503, 'fundus', 'FUNDUS · The brand store is missing.'); return r.json(); });
      });
    }
    var fotos = function (d) { return (d.fotos || []).filter(function (f) { return !f.aus; }); };
    var ohneListe = function () { return D.fehler(404, 'weg', 'ROUTE · Unknown request.'); };
    D.route('GET', /^\/(_werkzeuge\/livre|marke)\/api\/stand$/, function () {
      return originale().then(function (o) {
        if (!o) return ohneListe();
        return fundus().then(function (d) {
          var f = fotos(d);
          return {
            fotos: f.length, haus: f.filter(function (x) { return x.herkunft !== 'hochgeladen'; }).length, hochgeladen: f.filter(function (x) { return x.herkunft === 'hochgeladen'; }).length,
            farben: (d.farben || []).filter(function (x) { return !x.aus; }).length, schriften: (d.schriften || []).filter(function (x) { return !x.aus; }).length,
            kennung: d.kennung || '', datum: D.heute().split('-').reverse().join('.'),
            ohne_original: f.filter(function (x) { return !o[x.id]; }).map(function (x) { return x.id; })
          };
        });
      });
    });
    /* JPEG aus dem Canvas trägt keine Auflösung: für «Print» 300 dpi in den JFIF-Kopf schreiben (wie livre.py dpi=(300, 300)) */
    function mitDpi(blob) {
      return blob.arrayBuffer().then(function (buf) {
        var b = new Uint8Array(buf);
        if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF && b[3] === 0xE0 && b[6] === 0x4A && b[7] === 0x46 && b[8] === 0x49 && b[9] === 0x46) { b[13] = 1; b[14] = 1; b[15] = 44; b[16] = 1; b[17] = 44; }
        return new Blob([b], { type: 'image/jpeg' });
      });
    }
    D.route('GET', /^\/(_werkzeuge\/livre|marke)\/api\/bild$/, function (a) {
      return originale().then(function (o) {
        if (!o) return ohneListe();
        var k = a.suche.get('k') || '', g = a.suche.get('f') || 'web';
        if (!FORMATE[g]) throw D.fehler(400, 'format', 'FORMAT · Unknown size.');
        var x = parseFloat(a.suche.get('x')), y = parseFloat(a.suche.get('y'));
        if (isNaN(x)) x = 0.5;
        if (isNaN(y)) y = 0.5;
        x = Math.min(1, Math.max(0, x)); y = Math.min(1, Math.max(0, y));
        return fundus().then(function (d) {
          var f = fotos(d).filter(function (z) { return z.id === k; })[0];
          if (!f) throw D.fehler(400, 'bild', 'BILD · This photo does not exist.');
          var mitOrig = !!o[k] && /^[A-Za-z0-9._-]+$/.test(o[k]);
          var web = f.gross || f.klein || '';
          var quelle = mitOrig ? ORIG + o[k] : /^\/assets\//.test(web) ? web : /^dateien\/[A-Za-z0-9._-]+$/.test(web) ? '/kinilaw-werkbank/werkzeuge/_werkzeuge/fundus/' + web : '';
          if (!quelle) throw D.fehler(400, 'quelle', 'QUELLE · The photo is not on the website.');
          return holen(quelle).then(function (r) {
            if (!r.ok) throw D.fehler(400, 'quelle', mitOrig ? 'QUELLE · Das Original ist gerade nicht erreichbar.' : 'QUELLE · The photo is not on the website.');
            return r.blob();
          }).then(function (b) {
            return createImageBitmap(b, { imageOrientation: 'from-image' }).catch(function () { return createImageBitmap(b); });
          }).then(function (bild) {
            var w = bild.width, h = bild.height, sx = 0, sy = 0, sw = w, sh = h, W = w, H = h, guete = 0.9, name = SCHLUESSEL + '-' + k, klein = false;
            if (g === 'web') { var s = Math.min(1, 2000 / Math.max(w, h)); W = Math.round(w * s); H = Math.round(h * s); guete = 0.86; }
            else if (g === 'druck') guete = 0.95;
            else {
              W = FORMATE[g][0]; H = FORMATE[g][1];
              if (w / h > W / H) { sw = Math.round(h * W / H); sx = Math.round((w - sw) * x); } else { sh = Math.round(w * H / W); sy = Math.round((h - sh) * y); }
              klein = sw < W;
            }
            var c = document.createElement('canvas'); c.width = W; c.height = H;
            var cx = c.getContext('2d'); cx.fillStyle = PAPIER; cx.fillRect(0, 0, W, H); cx.imageSmoothingQuality = 'high'; cx.drawImage(bild, sx, sy, sw, sh, 0, 0, W, H);
            if (bild.close) bild.close();
            var datei = g === 'druck' ? name + '-' + (mitOrig ? '' : 'website-size-') + 'print-' + W + 'x' + H + '.jpg'
              : g === 'web' ? name + '-web-' + W + 'x' + H + '.jpg' : name + '-' + g + '-' + W + 'x' + H + (klein ? '-upscaled' : '') + '.jpg';
            return new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', guete); }).then(function (jpg) {
              c.width = c.height = 0;
              if (!jpg) throw D.fehler(500, 'bild', 'BILD · Das Foto liess sich in diesem Browser nicht erstellen.');
              return g === 'druck' ? mitDpi(jpg) : jpg;
            }).then(function (jpg) {
              return new Response(jpg, { status: 200, headers: { 'Content-Type': 'image/jpeg', 'Content-Disposition': 'attachment; filename="' + datei + '"' } });
            });
          });
        });
      });
    });
  })();
