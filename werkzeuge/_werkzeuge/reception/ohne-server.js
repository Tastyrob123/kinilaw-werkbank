/* ohne-server.js · Guests startet auch ohne Server-Teil (Regel R25, stamm/sicher/SICHER.md; Prüfung 07.12.2026, reception-F26).
   GEBAUT von _bau/ohne_server_bau.py aus _bau/ohne-server-kern.js, den festen Beispielen (steckbrief.json, daten/wissen/stand.json) und den Wegen
   von Guests aus dem Unterbau (unterbau/weg/wege/00-allgemein.js, reception.js). Nicht von Hand ändern, sondern neu bauen.

   Wann: Liegt Guests nur als Dateien online (GitHub Pages, Cloudflare Pages ohne Worker) oder antwortet der Server-Teil nicht, schaltet reception.js
   dieses Stück ein (RE_OHNE.einschalten). Dann beantworten die Wege im Browser dieselben Adressen (api/…) wie reception.py; gespeichert wird über
   TS_SICHER.speicher im Browser (wirft nie, gesperrt oder voll läuft es im Arbeitsspeicher weiter). Die Beispiele stehen fest in dieser Datei,
   es wird beim Start nichts nachgeladen. Ändern sich die Beispiele, verwirft der Browser den alten Stand (Marke).
   Online mit Worker (window.HAUS_UNTERBAU, weg.js) und lokal mit Server bleibt es aus. */
(function () {
  'use strict';
  if (window.RE_OHNE) return;
  var BSP = {"steckbrief":{"stand":"2026-12-11","quellen":"KINILAW-Website (website/*.html, sichtbarer Text) und Kontrollpanel OFFEN.md (Beispielwerte Öffnungszeiten und Telefon)","kontakt":{"telefon":"Siargao +63 917 555 0142 · Hamburg +49 40 555 014 20"},"bereiche":[{"bereich":"Öffnungszeiten","gruppen":[{"gruppe":"Siargao und Hamburg","zeilen":[{"fid":"zeiten","was":"Öffnungszeiten","angabe":"Siargao: 10–21 Uhr · Hamburg: 11–22 Uhr","beleg":"Siargao · 10–21 Uhr","mehr":["Hamburg · 11–22 Uhr"],"quelle":"Kontrollpanel OFFEN.md","woerter":["offen","geöffnet","öffnungszeiten","öffnen","schliessen","geschlossen","uhr","uhrzeit","wann","zeit","zeiten","heute","abend","open","opening","hours","close","closing","time","today","tonight","siargao","hamburg"],"braucht":["offen","geöffnet","öffnungszeiten","öffnen","öffnet","schliessen","schliesst","geschlossen","uhr","uhrzeit","wann","zeit","zeiten","open","opening","hours","close","closing","closed","time","when","until"]}]}]},{"bereich":"Standorte","gruppen":[{"gruppe":"Zwei Orte","zeilen":[{"fid":"siargao","was":"Siargao","angabe":"Der erste Laden steht auf Siargao, vor der Nordostküste von Mindanao. Gegessen wird hier vor allem am Tisch.","beleg":"Der erste Laden steht auf Siargao, vor der Nordostküste von Mindanao. Gegessen wird hier vor allem am Tisch.","mehr":[],"quelle":"Website siargao.html","woerter":["siargao","insel","philippinen","wo","standort","standorte","ort","liegen","island","philippines","where","location"],"link":{"text":"Siargao","href":"/kinilaw-werkbank/werkzeuge/siargao.html"}},{"fid":"hamburg","was":"Hamburg","angabe":"Der zweite Laden steht zentral am Gänsemarkt. Zum Mitnehmen, geliefert oder an einem der zehn bis zwölf Plätze.","beleg":"Der zweite Laden steht zentral am Gänsemarkt. Zum Mitnehmen, geliefert oder an einem der zehn bis zwölf Plätze.","mehr":[],"quelle":"Website hamburg.html","woerter":["hamburg","gänsemarkt","wo","standort","standorte","ort","liegen","mitnehmen","liefern","plätze","where","location","takeaway","delivery"],"link":{"text":"Hamburg","href":"/kinilaw-werkbank/werkzeuge/hamburg.html"}},{"fid":"telefon","was":"Telefon","angabe":"Siargao: +63 917 555 0142 · Hamburg: +49 40 555 014 20","beleg":"+63 917 555 0142","mehr":["+49 40 555 014 20"],"quelle":"Kontrollpanel OFFEN.md","woerter":["telefon","telefonnummer","nummer","anrufen","anruf","erreichen","kontakt","phone","call","number","contact"],"braucht":["telefon","telefonnummer","nummer","anrufen","anruf","erreichen","kontakt","phone","call","number","contact"]}]}]},{"bereich":"Die Karte","gruppen":[{"gruppe":"Sechs Gerichte","zeilen":[{"fid":"gerichte","was":"Die Gerichte","angabe":"Sechs Gerichte, an jedem Ort gleich gebaut. Der Fisch kommt aus der Region: auf Siargao vom Morgenmarkt, in Hamburg aus Nord- und Ostsee.","beleg":"Sechs Gerichte, an jedem Ort gleich gebaut. Der Fisch kommt aus der Region: auf Siargao vom Morgenmarkt, in Hamburg aus Nord- und Ostsee.","mehr":[],"quelle":"Website karte.html","woerter":["karte","speisekarte","gerichte","gericht","essen","speisen","angebot","menu","food","dishes"],"link":{"text":"Zur Karte","href":"/kinilaw-werkbank/werkzeuge/karte.html"}},{"fid":"karte","was":"Auf der Karte","angabe":"Auf der Karte:\n- K01 CLOUD 9 · Tuba: Kokosessig, Ingwer, Calamansi, auf Knoblauchreis.\n- K02 JACKING HORSE · Sinuglaw: Roher Fisch und Schweinebauch vom Grill.\n- K03 ÖVELGÖNNE · Gata: In Kokosmilch, auf schwarzem Klebreis.\n- K04 LANDUNGSBRÜCKEN · Kilawen: Gegarte Meeresfrüchte in Zuckerrohressig.\n- K05 ROCK ISLAND · Puso: Bananenblüte in Nipa-Essig, pflanzlich.\n- K06 TUASON · Kurat: Auf der Haut abgeflammt, mit der schärfsten Säure.","beleg":"Die Karte","mehr":[],"quelle":"Website karte.html","woerter":["karte","speisekarte","gerichte","menu","dishes"],"link":{"text":"Zur Karte","href":"/kinilaw-werkbank/werkzeuge/karte.html"}},{"fid":"pflanzlich","was":"Pflanzlich","angabe":"Auf der Karte:\n- K05 ROCK ISLAND · Puso: Bananenblüte in Nipa-Essig, pflanzlich.","beleg":"Bananenblüte in Nipa-Essig, pflanzlich.","mehr":[],"quelle":"Website karte.html","woerter":["pflanzlich","vegan","vegetarisch","vegetarier","veganer","fleischlos","ohne","bananenblüte","vegetarian","plant","veggie"],"link":{"text":"Zur Karte","href":"/kinilaw-werkbank/werkzeuge/karte.html"}},{"fid":"namen","was":"Die Namen","angabe":"Die Namen kommen von Wellen auf Siargao und Orten in Hamburg.","beleg":"Die Namen kommen von Wellen auf Siargao und Orten in Hamburg.","mehr":[],"quelle":"Website karte.html","woerter":["namen","name","heissen","heisst","wellen","names"],"braucht":["namen","name","heissen","heisst","benannt","names","called"]}]},{"gruppe":"Nur auf Siargao","zeilen":[{"fid":"siargao-karte","was":"Nur auf Siargao","angabe":"Neben den sechs Gerichten stehen auf Siargao eigene Gerichte mit Fisch von dort.\n- S01 DEL CARMEN · Bangus: Bauch vom Milchfisch in Nipa-Säure, mit grüner Mango und Atchara. Benannt nach dem Mangrovenwald von Del Carmen.\n- S02 MAGPUPUNGKO · Pusit: Tintenfisch, kurz blanchiert, in Kokos-Säure, auf Kamote mit Ananas vom Grill. Benannt nach den Felsenbecken bei Pilar.\n- P3 LUMPIA-KELCH · Zum Teilen: Drei Kelche aus ausgebackenem Lumpia-Teig, gefüllt mit Bananenblüte in Nipa-Säure und reifer Mango.","beleg":"Neben den sechs Gerichten stehen auf Siargao eigene Gerichte mit Fisch von dort.","mehr":[],"quelle":"Website karte.html","woerter":["siargao","nur","eigene","teilen","lumpia","bangus","pusit","tintenfisch","milchfisch","only"],"link":{"text":"Siargao","href":"/kinilaw-werkbank/werkzeuge/siargao.html"}}]}]},{"bereich":"Die eigene Schale","gruppen":[{"gruppe":"Sechs Schritte","zeilen":[{"fid":"schale","was":"Die eigene Schale","angabe":"Sechs Schritte. Basis, Fisch, Säure, Crunch und Kraut gehören in jede Schale.\n- Basis: Knoblauchreis, schwarzer Klebreis, Kamote vom Grill oder grüne Papaya mit Gurke.\n- Kilaw: Fisch aus dem Fang des Tages, gegarte Meeresfrüchte oder Bananenblüte.\n- Säure: TUBA, GATA, ILOKO, NIPA oder KURAT, passend zum Fisch.\n- Vom Grill: Schweinebauch, Tokwa oder Ananas.\n- Frisch: Bis zu zwei aus Gurke, grüner Mango, reifer Mango, Avocado und Atchara.\n- Abschluss: Ein Crunch, ein Kraut und auf Wunsch ein Öl.","beleg":"Sechs Schritte. Basis, Fisch, Säure, Crunch und Kraut gehören in jede Schale.","mehr":[],"quelle":"Website karte.html","woerter":["eigene","schale","selbst","zusammenstellen","build","own","bowl","basis","toppings"],"link":{"text":"Zur Karte","href":"/kinilaw-werkbank/werkzeuge/karte.html"},"braucht":["schale","schalen","eigene","selbst","zusammenstellen","kombinieren","aussuchen","basis","toppings","build","own","bowl","bowls"]}]}]},{"bereich":"Säuren & Zutaten","gruppen":[{"gruppe":"Von den Philippinen","zeilen":[{"fid":"saeuren","was":"Fünf Säuren","angabe":"Jede kommt aus einer anderen Gegend der Philippinen. An jedem Ort stehen dieselben fünf auf der Karte, von der mildesten bis zur schärfsten.\n- GATA · Mindanao: Kokosmilch, Kokosessig, Calamansi, Ingwer, Zitronengras\n- TUBA · Visayas: Kokosessig, Calamansi, Kokoswasser, Ingwer, rote Zwiebel\n- NIPA · Bulacan: Nipa-Essig, grüne Mango, Biasong, Ingwer, rote Zwiebel\n- ILOKO · Nord-Luzon: Zuckerrohressig, Calamansi, Zwiebel, Knoblauch, Siling labuyo\n- KURAT · Iligan: Pinakurat, gewürzter Kokosessig, mit Calamansi und Knoblauch","beleg":"Jede kommt aus einer anderen Gegend der Philippinen. An jedem Ort stehen dieselben fünf auf der Karte, von der mildesten bis zur schärfsten.","mehr":[],"quelle":"Website karte.html","woerter":["säure","säuren","sauer","essig","mild","scharf","schärfste","acid","vinegar","sour","spicy"],"link":{"text":"Zur Karte","href":"/kinilaw-werkbank/werkzeuge/karte.html"}},{"fid":"kaennchen","was":"Die Säure am Tisch","angabe":"Die Säure kommt im Kännchen dazu und wird am Tisch angegossen.","beleg":"Die Säure kommt im Kännchen dazu und wird am Tisch angegossen.","mehr":[],"quelle":"Website karte.html","woerter":["säure","kännchen","angiessen","angegossen","tisch","sauce"]},{"fid":"zutaten","was":"Neun Zutaten von den Philippinen","angabe":"An jedem Ort dieselben. Sie machen den grössten Teil jedes Gerichts aus, alles ausser dem Fisch.\n- Calamansi\n- Kokosessig und Tuba\n- Kokosmilch\n- Ingwer\n- Siling labuyo\n- Rote Zwiebel\n- Biasong und Dayap\n- Grüne Mango\n- Ube und Kamote","beleg":"An jedem Ort dieselben. Sie machen den grössten Teil jedes Gerichts aus, alles ausser dem Fisch.","mehr":[],"quelle":"Website karte.html","woerter":["zutaten","zutat","philippinen","calamansi","kokos","ingwer","mango","ube","kamote","ingredients"]}]}]},{"bereich":"Fisch","gruppen":[{"gruppe":"Aus der Region","zeilen":[{"fid":"fisch-siargao","was":"Fisch auf Siargao","angabe":"Fisch und Meeresfrüchte kommen auf Siargao vom Markt, je nach Fang.\n- Gelbflossen-Thun\n- Tanigue\n- Talakitok\n- Malasugi\n- Bangus\n- Garnelen\n- Tintenfisch\n- Seeigel","beleg":"Fisch und Meeresfrüchte kommen auf Siargao vom Markt, je nach Fang.","mehr":[],"quelle":"Website siargao.html","woerter":["fisch","meeresfrüchte","markt","fang","thun","thunfisch","garnelen","seeigel","siargao","fish","seafood","tuna"],"braucht":["fisch","fische","meeresfrüchte","markt","fang","thun","thunfisch","garnelen","seeigel","tintenfisch","fish","seafood","tuna"]},{"fid":"fisch-hamburg","was":"Fisch in Hamburg","angabe":"Aus Nord- und Ostsee und aus Aquakultur der Region. Krabben gegart.\n- Makrele\n- Hering\n- Dorsch\n- Steinbutt\n- Lachsforelle\n- Nordseekrabben","beleg":"Aus Nord- und Ostsee und aus Aquakultur der Region. Krabben gegart.","mehr":[],"quelle":"Website index.html","woerter":["fisch","nordsee","ostsee","aquakultur","makrele","hering","dorsch","steinbutt","lachsforelle","krabben","hamburg","fish"],"braucht":["fisch","fische","nordsee","ostsee","aquakultur","makrele","hering","dorsch","steinbutt","lachsforelle","krabben","nordseekrabben","fish"]},{"fid":"gefroren","was":"Vorher gefroren","angabe":"24 Stunden wird Fisch für den Rohverzehr vorher gefroren, nach der Pflicht der EU. −20 Grad Celsius mindestens. Erst danach wird er roh angemacht.","beleg":"24 Stunden wird Fisch für den Rohverzehr vorher gefroren, nach der Pflicht der EU.","mehr":["−20 Grad Celsius mindestens. Erst danach wird er roh angemacht."],"quelle":"Website hamburg.html","woerter":["gefroren","gefrieren","tiefgefroren","roh","sicher","eu","frozen","raw","safe"]},{"fid":"region","was":"Fisch aus der Region","angabe":"Fisch wird nicht importiert.","beleg":"Fisch wird nicht importiert.","mehr":[],"quelle":"Website hamburg.html","woerter":["importiert","import","region","regional","herkunft","woher","imported"]}]}]},{"bereich":"Geschichte","gruppen":[{"gruppe":"Kinilaw","zeilen":[{"fid":"kilaw","was":"Was ist Kinilaw?","angabe":"So sagt man es in den Visayas, der Inselgruppe in der Mitte der Philippinen. Kinilaw ist das Gericht dazu: roher Fisch, angemacht mit Essig und Zitrus, gegessen, solange er innen roh und kühl ist.","beleg":"So sagt man es in den Visayas, der Inselgruppe in der Mitte der Philippinen. Kinilaw ist das Gericht dazu: roher Fisch, angemacht mit Essig und Zitrus, gegessen, solange er innen roh und kühl ist.","mehr":[],"quelle":"Website geschichte.html","woerter":["kinilaw","kilaw","bedeutet","bedeutung","heisst","roh","gericht","meaning"],"link":{"text":"Die Geschichte","href":"/kinilaw-werkbank/werkzeuge/geschichte.html"}},{"fid":"belegt","was":"Belegt seit Jahrhunderten","angabe":"Auf den Philippinen wird Kinilaw seit Jahrhunderten so gegessen: roh, mit Säure angemacht, sofort.\n- Butuan, 10.–13. Jh.: In Butuan auf Mindanao liegen gewürfelte Fischgräten neben Hälften der Tabon-tabon-Frucht.\n- Wörterbuch 1613: Das erste Wörterbuch der Region verzeichnet das Wort.\n- Fernandez und Alegre 1991: Fernandez und Alegre schreiben «Kinilaw: A Philippine Cuisine of Freshness».","beleg":"Auf den Philippinen wird Kinilaw seit Jahrhunderten so gegessen: roh, mit Säure angemacht, sofort.","mehr":[],"quelle":"Website geschichte.html, Website index.html","woerter":["geschichte","alt","jahrhunderte","butuan","wörterbuch","history","old"],"link":{"text":"Die Geschichte","href":"/kinilaw-werkbank/werkzeuge/geschichte.html"}},{"fid":"so","was":"So wird Kinilaw gegessen","angabe":"- Roh: Der Fisch des Tages wird roh in Würfel geschnitten, kurz bevor er an den Tisch geht.\n- Sauer: Essig, Calamansi, Ingwer und rote Zwiebel kommen dazu. Die Säure gart den Fisch nur an der Oberfläche.\n- Sofort: Gegessen wird gleich danach. Innen ist der Fisch noch roh und kühl.","beleg":"So wird Kinilaw gegessen","mehr":[],"quelle":"Website geschichte.html","woerter":["gegessen","sofort","roh","sauer","würfel","eat","raw"]},{"fid":"sinuglaw","was":"Sinuglaw und Kilawin","angabe":"Sinuglaw verbindet Kinilaw mit Schweinebauch vom Grill. Bei Kilawin wird das Fleisch vorher gegart.","beleg":"Sinuglaw verbindet Kinilaw mit Schweinebauch vom Grill. Bei Kilawin wird das Fleisch vorher gegart.","mehr":[],"quelle":"Website geschichte.html","woerter":["sinuglaw","kilawin","kilawen","schweinebauch","fleisch","pork","meat"]},{"fid":"ceviche","was":"Kinilaw und Ceviche","angabe":"- Herkunft: Philippinen, vor allem Visayas und Mindanao (Ceviche: Peru, Pazifikküste)\n- Säure: Essig aus Kokos, Nipa oder Zuckerrohr, dazu Calamansi (Ceviche: Saft der Limette)\n- Gegessen: Sofort nach dem Anmachen (Ceviche: Nach kurzer Marinade)","beleg":"Roher Fisch und Säure","mehr":[],"quelle":"Website geschichte.html","woerter":["ceviche","unterschied","peru","vergleich","difference"],"link":{"text":"Die Geschichte","href":"/kinilaw-werkbank/werkzeuge/geschichte.html"}}]}]},{"bereich":"KINILAW","gruppen":[{"gruppe":"Über KINILAW","zeilen":[{"fid":"haus","was":"KINILAW","angabe":"Roher Fisch in Kokosessig und Calamansi, sofort gegessen, wie auf den Philippinen. Auf Siargao und in Hamburg.","beleg":"Roher Fisch in Kokosessig und Calamansi, sofort gegessen, wie auf den Philippinen. Auf Siargao und in Hamburg.","mehr":[],"quelle":"Website index.html","woerter":["kinilaw","restaurant","konzept","was","über","about","concept"]},{"fid":"schichten","was":"Drei Schichten","angabe":"KINILAW ist so gebaut, dass es an jedem weiteren Ort gleich funktioniert.\n- Kern: An jedem Ort gleich: die Marke, die Technik mit rohem Fisch und Säure, der Aufbau der Schalen, die Küche, der Service.\n- Ursprung: An jedem Ort gleich und der grösste Teil jedes Gerichts: Säure, Sud, Würze und Toppings von den Philippinen.\n- Region: Je Ort verschieden: Fisch und Meeresfrüchte aus Region und Saison, Gemüse und Kräuter von dort. Fisch wird nicht importiert.","beleg":"KINILAW ist so gebaut, dass es an jedem weiteren Ort gleich funktioniert.","mehr":[],"quelle":"Website index.html","woerter":["schichten","kern","ursprung","region","gleich","system"]},{"fid":"tisch-siargao","was":"Am Tisch auf Siargao","angabe":"Der Fisch kommt auf warmem Reis oder kalter Papaya, die Säure im Kännchen dazu und wird am Tisch angegossen.","beleg":"Der Fisch kommt auf warmem Reis oder kalter Papaya, die Säure im Kännchen dazu und wird am Tisch angegossen.","mehr":[],"quelle":"Website siargao.html","woerter":["tisch","sitzen","hier","reis","papaya","siargao","dine"],"braucht":["tisch","sitzen","hier essen","dine","reis","papaya","serviert"]},{"fid":"mitnahme","was":"Mitnahme und Lieferung","angabe":"In Hamburg liegt der Schwerpunkt auf Mitnahme und Lieferung. Wer bleibt, sitzt an einem der zehn bis zwölf Plätze.","beleg":"In Hamburg liegt der Schwerpunkt auf Mitnahme und Lieferung. Wer bleibt, sitzt an einem der zehn bis zwölf Plätze.","mehr":[],"quelle":"Website hamburg.html","woerter":["mitnahme","mitnehmen","lieferung","liefern","abholen","plätze","sitzplätze","hamburg","takeaway","delivery","seats"]},{"fid":"raum-siargao","was":"Der Raum auf Siargao","angabe":"Ein offenes Haus mit Bögen zum Garten. Am Abend leuchten die Wellenleuchten über den Tischen. Bögen und Nischen in warmem Kalkputz, Rattan und Geflecht, Olivenbäume und Monstera. Dazu dunkles Holz und grober, kantiger Naturstein.","beleg":"Ein offenes Haus mit Bögen zum Garten. Am Abend leuchten die Wellenleuchten über den Tischen.","mehr":["Bögen und Nischen in warmem Kalkputz, Rattan und Geflecht, Olivenbäume und Monstera. Dazu dunkles Holz und grober, kantiger Naturstein."],"quelle":"Website siargao.html","woerter":["raum","garten","draussen","einrichtung","nipa","dach","siargao","garden","outside"],"braucht":["raum","räume","garten","draussen","einrichtung","dach","aussehen","room","garden","outside","inside"]},{"fid":"raum-hamburg","was":"Der Raum in Hamburg","angabe":"Bögen in Kalkputz, Tresen aus Teak, Olivenbäume, hinter den Fenstern Backstein.","beleg":"Bögen in Kalkputz, Tresen aus Teak, Olivenbäume, hinter den Fenstern Backstein.","mehr":[],"quelle":"Website hamburg.html","woerter":["raum","tresen","einrichtung","hamburg","drinnen","inside"],"braucht":["raum","räume","tresen","einrichtung","drinnen","aussehen","room","inside"]}]}]}]},"stand":{"zeit":"2026-12-11T15:55:06+08:00","fassung":0,"notiz":"Erste Veröffentlichung: Antworten der Website","daten":{"team":{},"eintraege":[],"nachgetragen":[],"karten":[{"titel":"Öffnungszeiten","zeile":"Siargao und Hamburg","frage":"Wann haben Sie geöffnet?"},{"titel":"Die Karte","zeile":"Sechs Gerichte","frage":"Was steht auf der Karte?"},{"titel":"Kinilaw","zeile":"Roh essen","frage":"Was ist Kinilaw?"},{"titel":"Fisch","zeile":"Aus der Region","frage":"Woher kommt der Fisch?"}]}}};
  var LS = null;
  try { if (window.TS_SICHER && TS_SICHER.speicher) LS = TS_SICHER.speicher('kinilaw-reception-ohne:'); } catch (e) { LS = null; }
  var MEM = {};
  function sk(k) { return 'kinilaw-reception-ohne:' + k; }
  function ablage(k) { if (MEM[k] !== undefined) return MEM[k]; var v = null; try { v = LS ? LS.getItem(sk(k)) : null; } catch (e) { v = null; } return v; }
  /* Prüfung 07.12.2026 reception-N2: während eines Schreibwegs merkt sich JOURNAL den alten Wert jedes Schlüssels. Behält der Browser die Änderung nicht
     (Speicher voll oder gesperrt, TS_SICHER meldet dauerhaft() = false), wird alles zurückgesetzt und der Weg antwortet mit STORAGE statt «Saved». */
  var JOURNAL = null, SCHREIBFEHLER = false, SCHREIBEN = Promise.resolve();
  function ablegen(k, v) {
    if (JOURNAL && !(k in JOURNAL)) JOURNAL[k] = k in MEM ? MEM[k] : (function () { try { return LS ? LS.getItem(sk(k)) : null; } catch (e) { return null; } })();
    MEM[k] = v; try { if (LS) { if (v === null) LS.removeItem(sk(k)); else LS.setItem(sk(k), v); } } catch (e) { /* nie blockieren */ }
    if (JOURNAL && !dauerhaft()) SCHREIBFEHLER = true;
  }
  function dauerhaft() { try { return !!(LS && LS.dauerhaft()); } catch (e) { return false; } }
  function zurueck(j, b) {
    Object.keys(j).forEach(function (k) {
      var v = j[k]; MEM[k] = v;
      try { if (LS) { if (v === null) LS.removeItem(sk(k)); else LS.still(sk(k), v); } } catch (e) { /* */ }
    });
    Object.keys(b).forEach(function (r) { if (b[r] === undefined) delete BLOBS[r]; else BLOBS[r] = b[r]; });
  }
  function allesWeg() { MEM = {}; try { if (LS) LS.leeren(); } catch (e) { /* */ } }

  // Marke der Beispiele: passt sie nicht (neuer Stand des Werkzeugs), gilt der alte Stand im Browser nicht mehr
  function kennung(d, laenge) {
    var s = JSON.stringify(sortiert(d === undefined ? null : d)), h1 = 0x811c9dc5, h2 = 0x01000193, h3 = 0x2545f491, h4 = 0x9e3779b9;
    for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619); h2 = Math.imul(h2 ^ c, 2246822507); h3 = Math.imul(h3 ^ c, 3266489909); h4 = Math.imul(h4 ^ c, 668265263); }
    return [h1, h2, h3, h4].map(function (h) { return ('0000000' + (h >>> 0).toString(16)).slice(-8); }).join('').slice(0, laenge || 16);
  }
  function sortiert(x) { if (Array.isArray(x)) return x.map(sortiert); if (x && typeof x === 'object') { var o = {}; Object.keys(x).sort().forEach(function (k) { o[k] = sortiert(x[k]); }); return o; } return x; }
  var MARKE = kennung(BSP, 12);
  function markePruefen() { if (ablage('marke') !== MARKE) { allesWeg(); ablegen('marke', MARKE); } }

  // ------------------------------------------------------------------ Schnittstelle wie weg.js (window.HAUS_WEG), Speicher im Browser
  var echtFetch = null, BASIS = '';
  function kopie(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }
  function lies(k) { var v = ablage('e:' + k); if (v == null) return undefined; try { return JSON.parse(v); } catch (e) { return undefined; } }   // unlesbar: wie leer, die Beispiele kommen neu
  function schreib(k, wert) { ablegen('e:' + k, wert === undefined ? null : JSON.stringify(wert)); return true; }
  function weg(k) { ablegen('e:' + k, null); }
  var BLOBS = {};
  function dataZuBlob(d) {
    var m = /^data:([^;,]*)(;base64)?,(.*)$/.exec(d || ''); if (!m) return new Blob([]);
    var roh = m[2] ? atob(m[3]) : decodeURIComponent(m[3]), a = new Uint8Array(roh.length);
    for (var i = 0; i < roh.length; i++) a[i] = roh.charCodeAt(i);
    return new Blob([a], { type: m[1] || 'application/octet-stream' });
  }
  function alsDataUrl(blob) { return new Promise(function (ok, nein) { var r = new FileReader(); r.onload = function () { ok(r.result); }; r.onerror = nein; r.readAsDataURL(blob); }); }
  var BLOB_JOURNAL = null;
  function dateiAblegen(rel, blob, art) {
    if (BLOB_JOURNAL && !(rel in BLOB_JOURNAL)) BLOB_JOURNAL[rel] = BLOBS[rel];
    if (!(blob instanceof Blob)) blob = typeof blob === 'string' && /^data:/.test(blob) ? dataZuBlob(blob) : new Blob([blob], { type: art || 'application/octet-stream' });
    BLOBS[rel] = blob;
    return alsDataUrl(blob).then(function (d) { ablegen('f:' + rel, d); return true; }, function () { return true; });
  }
  function dateiHolen(rel) {
    if (BLOBS[rel]) return Promise.resolve(BLOBS[rel]);
    var d = ablage('f:' + rel);
    return Promise.resolve(d ? (BLOBS[rel] = dataZuBlob(d)) : null);
  }
  function dateiWeg(rel) { if (BLOB_JOURNAL && !(rel in BLOB_JOURNAL)) BLOB_JOURNAL[rel] = BLOBS[rel]; delete BLOBS[rel]; ablegen('f:' + rel, null); return Promise.resolve(true); }
  function antwort(daten, status, art) {
    status = status || 200;
    if (status === 204) return new Response(null, { status: 204 });
    if (daten instanceof Blob) return new Response(daten, { status: status, headers: { 'Content-Type': daten.type || art || 'application/octet-stream' } });
    if (typeof daten === 'string') return new Response(daten, { status: status, headers: { 'Content-Type': art || 'text/plain; charset=utf-8' } });
    return new Response(JSON.stringify(daten == null ? {} : daten), { status: status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
  }
  function fehler(status, stichwort, text, mehr) { var d = { ok: false, fehler: text, stichwort: stichwort }; for (var k in mehr || {}) d[k] = mehr[k]; return antwort(d, status); }
  function setzeStand(rel, daten) { schreib('stand:' + rel, daten); }
  function hashBytes(blob, laenge) {
    return blob.arrayBuffer().then(function (buf) {
      if (!(window.crypto && crypto.subtle)) { var u = new Uint8Array(buf), s = ''; for (var i = 0; i < u.length; i += 997) s += u[i]; return kennung(s + u.length, 40); }
      return crypto.subtle.digest('SHA-1', buf).then(function (d) { return Array.prototype.map.call(new Uint8Array(d), function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); });
    }).then(function (h) { return h.slice(0, laenge || 40); });
  }
  function z2(n) { return ('0' + n).slice(-2); }
  function jetzt() { var d = new Date(); return d.getFullYear() + '-' + z2(d.getMonth() + 1) + '-' + z2(d.getDate()) + 'T' + z2(d.getHours()) + ':' + z2(d.getMinutes()) + ':' + z2(d.getSeconds()); }
  function heute() { return jetzt().slice(0, 10); }
  /* Wege ab /kinilaw-werkbank/werkzeuge/_werkzeuge/reception/, auch wenn das Werkzeug unter einer Unteradresse liegt (z. B. GitHub Pages /<repo>/…) */
  var STAMM = '/kinilaw-werkbank/werkzeuge/_werkzeuge/reception/';
  function relativ(url) { var p = url.pathname; try { p = decodeURIComponent(p); } catch (e) { /* */ } var i = p.indexOf(STAMM); return i > 0 ? p.slice(i) : p; }
  function absolut(rel) { return BASIS + rel; }
  /* feste Beispiele statt Nachladen: steckbrief.json und der veröffentlichte Grundstand */
  function bspFetch(rel) {
    if (rel === STAMM + 'steckbrief.json') return Promise.resolve(antwort(kopie(BSP.steckbrief)));
    if (rel === STAMM + 'daten/wissen/stand.json') return Promise.resolve(antwort(kopie(BSP.stand)));
    return null;
  }
  var routen = [];
  function route(methode, muster, fn) { routen.push({ m: methode, re: muster, fn: fn }); }
  function hinweis() { /* der Hinweis steht im Werkzeug (reception.js) */ }
  var D = {
    aktiv: true, kurz: 'kinilaw', basis: '', speicher: true, online: false,
    route: route, durchlassen: function () {}, antwort: antwort, fehler: fehler, stand: function (rel, ersatz) { var s = lies('stand:' + rel); return Promise.resolve(s !== undefined ? kopie(s) : kopie(ersatz)); },
    setzeStand: setzeStand, lies: lies, schreib: schreib, weg: weg, kopie: kopie, hinweis: hinweis, T: function (de, en) { return en; },
    dateiAblegen: dateiAblegen, dateiHolen: dateiHolen, dateiWeg: dateiWeg, alsDataUrl: alsDataUrl, dataZuBlob: dataZuBlob, dateien: function () { return Object.keys(BLOBS); },
    kennung: kennung, hashBytes: hashBytes, jetzt: jetzt, heute: heute, sortiert: sortiert,
    absolut: absolut, relativ: relativ, echtFetch: function (u, o) { var b = bspFetch(relativ(new URL(u, location.href))); return b || echtFetch(u, o); },
    schluessel: function () { return []; }, bereit: function () { return Promise.resolve(); }, senden: function () { return Promise.resolve({ ok: true }); },
    zuruecksetzen: function () { allesWeg(); return Promise.resolve(); }
  };

  function wegFetch(eingabe, optionen) {
    var anf;
    try { anf = (typeof Request !== 'undefined' && eingabe instanceof Request) ? eingabe : new Request(eingabe, optionen); }
    catch (e) { return echtFetch(eingabe, optionen); }
    var url = new URL(anf.url, location.href);
    if (url.origin !== location.origin) return echtFetch(eingabe, optionen);
    var methode = (anf.method || 'GET').toUpperCase(), rel = relativ(url), r = null, treffer = null;
    for (var i = 0; i < routen.length; i++) if ((routen[i].m === methode || (routen[i].m === 'GET' && methode === 'HEAD')) && (treffer = routen[i].re.exec(rel))) { r = routen[i]; break; }
    if (!r) {
      if (methode === 'GET') { var s = lies('stand:' + rel); if (s !== undefined) return Promise.resolve(antwort(s)); }
      return echtFetch(eingabe, optionen);
    }
    var schreibt = !(methode === 'GET' || methode === 'HEAD');
    var lesen = schreibt ? anf.text() : Promise.resolve('');
    var j = {}, bj = {};
    var ausfuehren = function () { return lesen.then(function (t) {
      if (schreibt) { JOURNAL = j; BLOB_JOURNAL = bj; SCHREIBFEHLER = false; }
      var json = null; if (t) { try { json = JSON.parse(t); } catch (e) { /* */ } }
      var a = { methode: methode, pfad: rel, url: url, suche: url.searchParams, rumpf: t || '', json: json, formular: null, blob: null, treffer: treffer, kopf: anf.headers };
      return Promise.resolve().then(function () { return r.fn(a); }).then(function (erg) { return erg instanceof Response ? erg : antwort(erg); },
        function (e) { if (e instanceof Response) return e; try { console.warn('[ohne-server]', methode, rel, e); } catch (x) { /* */ } return fehler(500, 'weg', String(e && e.message || e)); })
        .then(function (res) {
          if (!schreibt) return res;
          JOURNAL = null; BLOB_JOURNAL = null;
          if (!res.ok || SCHREIBFEHLER) zurueck(j, bj);
          if (res.ok && SCHREIBFEHLER) {
            return antwort({ ok: false, stichwort: 'STORAGE', fehler: 'STORAGE · Not saved. This browser does not keep changes (its storage is full or blocked). Your text is still here: copy it before you leave the page.' }, 507);
          }
          return res;
        });
    }); };
    if (!schreibt) return ausfuehren();
    var naechster = SCHREIBEN.then(ausfuehren);
    SCHREIBEN = naechster.catch(function () {});
    return naechster;
  }

  function wegeLaden() {
    /* ---- Kopie aus unterbau/weg/wege/00-allgemein.js ---- */
  /* Allgemein: Fehlermelder der Werkzeuge (api/fehler, /studio/api/fehler) nehmen an und verwerfen, wie ein Server, der nur mitschreibt. */
  D.route('POST', /^\/studio\/api\/fehler$/, function () { return D.antwort(null, 204); });
  D.route('POST', /^\/_werkzeuge\/[a-z-]+\/api\/(fehler|fehler_leeren)$/, function () { return { ok: true }; });
  D.route('POST', /^\/api\/fehler$/, function () { return { ok: true }; });

/* ---- Kopie aus unterbau/weg/wege/reception.js ---- */
  /* Guests (reception) und der Chat der Gäste auf der Website: reception.py im Browser nachgebaut (29.11.2026).
     Ein Speicher für Werkzeug und Website (gleiche Adresse): Fragen aus dem Website-Chat (POST /reception/api/formular, Standard-ZIEL von chat.js)
     liegen unter «reception:fragen» / «reception:anfragen» und erscheinen im Werkzeug. «Publish» legt chat/antworten.json mit D.setzeStand ab;
     der Website-Chat liest ab dann diesen Stand. Fotos liegen im Demo-Cache unter api/bild?id=<id> (Vorschau) und nach «Publish» unter
     chat/bilder/<id>.jpg (Website-Chat). Kein Versand: der Antworttext an einen Gast wird nur gespeichert, wie am Server.
     Ausgangsdaten: steckbrief.json und daten/wissen/stand.json des statischen Stands (Ersatz: api/wissen und api/ueberblick). */
  (function () {
    var R = '/kinilaw-werkbank/werkzeuge/_werkzeuge/reception/';
    var NAME = "KINILAW", PERSON = "", ZONE = "Asia/Manila" || 'Asia/Manila';
    var JULIE = "Vom Haus beantwortet";
    var THEMEN = [["Öffnungszeiten", new RegExp("offen|geöffnet|öffn|schliess|geschlossen|\\buhr|wann|heute|feiertag|weihnacht|heiligabend|silvester|ostern|\\bopen|opening|\\bclos|\\bhours?\\b|\\btime\\b|today|tonight|\\blate\\b")],
      ["Kinder & Hunde", new RegExp("kind|baby|famili|hochstuhl|hund|tier|kids|children|child|family|high ?chair|dog|pet")],
      ["Ernährung & Allergien", new RegExp("vegan|vegetar|fleischlos|pflanzlich|gluten|laktose|allerg|nuss|nüsse|halal|unverträglich|vegetarian|allerg|nut")],
      ["Fisch", new RegExp("fisch|thun|lachs|garnel|krabb|meeresfr|\\broh\\b|\\brohe|gefror|fish|tuna|salmon|seafood|\\braw\\b|frozen")],
      ["Säuren & Zutaten", new RegExp("säure|sauer|essig|calamansi|kokos|ingwer|scharf|zutat|acid|vinegar|coconut|ginger|spicy|ingredient")],
      ["Zahlung & WLAN", new RegExp("wlan|wi-?fi|internet|passwort|mit karte|kartenzahlung|bargeld|bezahl|zahlen|gutschein|paypal|credit|card|cash|\\bpay|voucher|gift")],
      ["Karte & Gerichte", new RegExp("karte|gericht|essen|schale|bowl|preis|kost|teuer|portion|menu|dish|food|price|eat")],
      ["Geschichte", new RegExp("geschicht|kinilaw|kilaw|ceviche|bedeut|herkunft|history|meaning")],
      ["Standorte", new RegExp("\\bwo\\b|adresse|anschrift|standort|hausnummer|strasse|straße|anfahrt|parken|parkpl|gänsemarkt|where|address|location|direction|parking")],
      ["Kontakt & Reservierung", new RegExp("telefon|anruf|nummer|reserv|buchen|tisch für|personen|gruppe|kontakt|mail|whatsapp|phone|call|book|table for|contact|email")],
      ["Mitnahme & Lieferung", new RegExp("liefer|bestell|mitnehm|mitnahme|abhol|to ?go|lieferando|wolt|deliver|takeaway|take away|order")]];

    function Fehler(m) { this.m = m; }
    function raus(m) { throw new Fehler(m); }

    // ---------------------------------------------------------------- Zeit wie der Server (Zeitzone des Hauses, ISO mit Versatz)
    function z2(n) { return ('0' + n).slice(-2); }
    function teile(ms) {
      var d = new Date(ms);
      try {
        var p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' })
          .formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
        var t = { j: +p.year, m: +p.month, t: +p.day, h: +p.hour % 24, mi: +p.minute, s: +p.second };
        t.versatz = Math.round((Date.UTC(t.j, t.m - 1, t.t, t.h, t.mi, t.s) - Math.floor(ms / 1000) * 1000) / 60000);
        return t;
      } catch (e) {
        return { j: d.getFullYear(), m: d.getMonth() + 1, t: d.getDate(), h: d.getHours(), mi: d.getMinutes(), s: d.getSeconds(), versatz: -d.getTimezoneOffset() };
      }
    }
    function iso(t) {
      var v = Math.abs(t.versatz);
      return t.j + '-' + z2(t.m) + '-' + z2(t.t) + 'T' + z2(t.h) + ':' + z2(t.mi) + ':' + z2(t.s) + (t.versatz < 0 ? '-' : '+') + z2(Math.floor(v / 60)) + ':' + z2(v % 60);
    }
    function zeit() { return iso(teile(Date.now())); }
    function heute() { return zeit().slice(0, 10); }
    function zeitVor(tage, h, m) {   // _zeit_vor: vor «tage» Tagen um h:m, nie in der Zukunft
      var jetzt = teile(Date.now()), t = teile(Date.now() - tage * 864e5);
      t.h = h; t.mi = m; t.s = 0; t.versatz = jetzt.versatz;
      if (iso(t) > iso(jetzt)) { t = teile(Date.now() - (tage + 1) * 864e5); t.h = h; t.mi = m; t.s = 0; t.versatz = jetzt.versatz; }
      return iso(t);
    }
    function hex(n) { var s = ''; while (s.length < n) s += Math.floor(Math.random() * 16).toString(16); return s; }

    // ---------------------------------------------------------------- Eingaben wie reception.py
    function text(x, n) { return String(x == null ? '' : x).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '').trim().slice(0, n); }
    function datum(x) {
      x = String(x == null ? '' : x).trim();
      if (!x) return null;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(x)) raus('DATE · Please pick a date from the calendar.');
      var j = +x.slice(0, 4), m = +x.slice(5, 7), t = +x.slice(8, 10), d = new Date(Date.UTC(j, m - 1, t));
      if (!j || d.getUTCFullYear() !== j || d.getUTCMonth() !== m - 1 || d.getUTCDate() !== t) raus('DATE · This date does not exist.');
      return x;
    }
    function woerter(x) {
      if (typeof x === 'string') x = x.split(/[,;\n]+/);
      if (!Array.isArray(x)) return [];
      return x.slice(0, 40).map(function (w) { return text(w, 40).toLowerCase(); }).filter(Boolean);
    }
    function fassungVon(d) { return typeof d.fassung === 'number' && Math.floor(d.fassung) === d.fassung ? d.fassung : null; }
    function themaVon(t) {
      t = String(t || '').toLowerCase();
      for (var i = 0; i < THEMEN.length; i++) if (THEMEN[i][1].test(t)) return THEMEN[i][0];
      return 'Other questions';
    }

    // ---------------------------------------------------------------- Ausgangsdaten (einmal je Seite)
    var basisLaden = null, SB = null, STAND0 = null;
    function holeJson(rel) { return D.echtFetch(D.absolut(rel), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
    function basis() {
      if (!basisLaden) basisLaden = Promise.all([
        holeJson(R + 'steckbrief.json').catch(function () { return holeJson(R + 'api/wissen').then(function (w) { return { bereiche: w.steckbrief || [], kontakt: w.kontakt || {} }; }); }),
        holeJson(R + 'daten/wissen/stand.json').catch(function () {
          return Promise.all([holeJson(R + 'api/wissen'), holeJson(R + 'api/ueberblick').catch(function () { return {}; })]).then(function (x) {
            return x[1].stand_zeit ? { zeit: x[1].stand_zeit, notiz: '', daten: { team: x[0].team || {}, eintraege: x[0].eintraege || [], nachgetragen: x[0].nachgetragen || [] } } : null;
          }).catch(function () { return null; });
        })
      ]).then(function (x) { SB = x[0] || { bereiche: [], kontakt: {} }; SB.bereiche = SB.bereiche || []; SB.kontakt = SB.kontakt || {}; STAND0 = x[1]; },
        function (e) { basisLaden = null; throw e; });
      return basisLaden;
    }

    // ---------------------------------------------------------------- Ablage (Demo-Speicher)
    function lies(k, std) { var v = D.lies('reception:' + k); return v === undefined ? std : v; }
    function schreib(k, v) { D.schreib('reception:' + k, v); }
    function sammlung(art) { return lies(art, {}); }
    function gueltig(id, art) { return new RegExp('^' + art + '/\\d{4}-\\d{2}-\\d{2}/[\\w.-]+\\.json$').test(id || '') && Object.prototype.hasOwnProperty.call(sammlung(art), id); }
    function alle(art) {
      var s = sammlung(art);
      return Object.keys(s).sort().reverse().map(function (id) { var d = D.kopie(s[id]); d.id = id; return d; });
    }
    function setze(id, d) { var art = id.split('/')[0], s = sammlung(art); var x = D.kopie(d); delete x.id; s[id] = x; schreib(art, s); }
    function loesche(id) { var art = id.split('/')[0], s = sammlung(art); delete s[id]; schreib(art, s); }
    function status() { return lies('status', {}); }

    function beispiele() {   // wie reception.py beispiele(): einmal anlegen, Marke «reception:beispiele»
      if ((lies('beispiele', {}) || {}).stand === 2) return;
      [[[0, 9, 12], 'Haben Sie WLAN? Kann ich mit dem Laptop arbeiten?', '', 'gast@example.com'],
       [[0, 7, 40], 'Gibt es Gerichte ohne Gluten?', '', ''],
       [[1, 18, 5], 'Darf ich meinen Hund mitbringen?', '', '+63 900 000 0000'],
       [[1, 12, 30], 'Kann ich mit Karte zahlen?', '', ''],
       [[2, 16, 45], 'Gibt es Parkplätze in der Nähe?', '', ''],
       [[3, 10, 15], 'Wie ist die genaue Adresse am Gänsemarkt?', '', 'gast@example.com']].forEach(function (b) {
        var z = zeitVor(b[0][0], b[0][1], b[0][2]), stamm = z.slice(0, 10) + '/' + z.slice(11, 19).replace(/:/g, '-') + '-beispiel.json';
        var fid = 'fragen/' + stamm;
        var f = { zeit: z, frage: b[1], thema: themaVon(b[1]), name: b[2], kontakt: b[3], seite: '/kinilaw-werkbank/werkzeuge/index.html', beispiel: true, anfrage: '' };
        if (b[3]) {
          var aid = 'anfragen/' + stamm;
          setze(aid, { zeit: z, art: 'frage', frage: b[1], name: b[2], kontakt: b[3], seite: '/kinilaw-werkbank/werkzeuge/index.html', status: b[0][0] === 0 ? 'neu' : 'gelesen', antwort: { text: '', fassung: 0 }, frage_id: fid, beispiel: true });
          f.anfrage = aid;
        }
        setze(fid, f);
      });
      schreib('beispiele', { stand: 2, zeit: zeit() });
    }

    // ---------------------------------------------------------------- Wissen: Entwurf, Stand, Verlauf
    var KARTEN_START = [{"titel": "Öffnungszeiten", "zeile": "Siargao und Hamburg", "frage": "Wann haben Sie geöffnet?"}, {"titel": "Die Karte", "zeile": "Sechs Gerichte", "frage": "Was steht auf der Karte?"}, {"titel": "Kinilaw", "zeile": "Roh essen", "frage": "Was ist Kinilaw?"}, {"titel": "Fisch", "zeile": "Aus der Region", "frage": "Woher kommt der Fisch?"}], CHAT_START = "Öffnungszeiten, die Karte, die Säuren, der Fisch, die beiden Orte.";
    function leer() { return { fassung: 0, team: {}, eintraege: [], nachgetragen: [], aenderungen: [], karten: D.kopie(KARTEN_START) }; }
    function karten(daten) { var k = (daten || {}).karten; return Array.isArray(k) ? k : D.kopie(KARTEN_START); }
    function kartenListe(daten) { return karten(daten).map(function (k) { return [k.titel, k.zeile || '', k.frage]; }); }
    function bereicheListe(e) { var l = SB.bereiche.map(function (b) { return b.bereich; }); (e || entwurf()).eintraege.forEach(function (x) { if (x.bereich && l.indexOf(x.bereich) < 0 && x.bereich !== 'Your answers') l.push(x.bereich); }); return l; }
    function stand() { var s = lies('stand', undefined); return s === undefined ? D.kopie(STAND0) : s; }
    function entwurf() {
      var e = lies('entwurf', null);
      if (!e) { e = leer(); var st = stand(); if (st) { var d = D.kopie(st.daten || {}); for (var k in d) e[k] = d[k]; } }
      var l = leer(); for (var k2 in l) if (e[k2] === undefined || e[k2] === null) e[k2] = l[k2];
      return e;
    }
    function inhalt(e) { return { team: e.team, eintraege: e.eintraege, nachgetragen: e.nachgetragen, karten: karten(e) }; }
    function merke(e, art, titel, bereich) { e.aenderungen = [{ zeit: zeit(), art: art, titel: String(titel).slice(0, 160), bereich: bereich || '' }].concat(e.aenderungen || []).slice(0, 80); }
    function speichere(e, fassung, art, titel, bereich) {
      if (fassung !== null && fassung !== (e.fassung || 0)) raus('CONFLICT · Someone changed the answers in another window. Your text is still here. Copy it, reload and add it again.');
      e.fassung = (e.fassung || 0) + 1;
      merke(e, art, titel, bereich);
      schreib('entwurf', e);
      return e.fassung;
    }
    function zeilen() { var l = []; SB.bereiche.forEach(function (b) { (b.gruppen || []).forEach(function (g) { (g.zeilen || []).forEach(function (z) { l.push({ b: b, z: z }); }); }); }); return l; }
    function flach(daten) {
      daten = daten || {};
      var team = daten.team || {}, aus = [];
      zeilen().forEach(function (x) {
        var z = x.z, t = team[z.fid] || {};
        var a = { id: 'f:' + z.fid, bereich: x.b.bereich, frage: z.was, antwort: t.angabe || z.angabe, woerter: z.woerter || [], bis: t.bis || null, aus: !!t.aus };
        if (z.link) a.link = z.link;
        if (z.braucht) a.braucht = z.braucht;
        aus.push(a);
      });
      (daten.eintraege || []).forEach(function (x) {
        var a = { id: 'e:' + x.wid, bereich: x.bereich || NAME, frage: x.titel || '', antwort: x.text || '', woerter: x.woerter || [], bis: x.bis || null, aus: !!x.aus };
        if (x.bild) a.bild = 'bilder/' + x.bild + '.jpg';
        aus.push(a);
      });
      (daten.nachgetragen || []).forEach(function (x) {
        if (x.beispiel) return;
        aus.push({ id: 'n:' + x.nid, bereich: JULIE, frage: x.frage || '', antwort: x.antwort || '', woerter: x.woerter || [], bis: x.bis || null, aus: !!x.aus });
      });
      return aus.filter(function (a) { return !a.aus; }).map(function (a) { delete a.aus; if (!a.bis) delete a.bis; return a; });
    }
    function gleich(a, b) { return JSON.stringify(D.sortiert(a)) === JSON.stringify(D.sortiert(b)); }
    function unterschiede() {
      var alt = {}, neu = {}, l = [];
      flach((stand() || {}).daten || leer()).forEach(function (a) { alt[a.id] = a; });
      var neuListe = flach(entwurf());
      neuListe.forEach(function (a) { neu[a.id] = a; });
      neuListe.forEach(function (a) {
        var v = alt[a.id];
        if (!v || !gleich(a, v)) l.push({ id: a.id, art: v ? 'geaendert' : 'neu', frage: a.frage,
          nachher: a.antwort, nachher_bis: a.bis || null, vorher: v ? v.antwort : '', vorher_bis: v && v.bis || null });
      });
      Object.keys(alt).forEach(function (i) { if (!neu[i]) l.push({ id: i, art: 'weg', frage: alt[i].frage, vorher: alt[i].antwort, vorher_bis: alt[i].bis || null, nachher: '' }); });
      var ka = karten((stand() || {}).daten), kn = karten(entwurf()), fr = function (k) { return k.map(function (x) { return x.frage; }).join(' · ') || 'none'; };
      if (!gleich(ka, kn)) l.push({ id: 'karten', art: 'geaendert', frage: 'Suggestions in the chat', vorher: fr(ka), nachher: fr(kn) });
      return l;
    }
    function wissen() {
      var e = entwurf(), h = heute();
      e.eintraege.forEach(function (x) { x.abgelaufen = !!(x.bis && x.bis < h); });
      return { steckbrief: SB.bereiche, kontakt: SB.kontakt, team: e.team, eintraege: e.eintraege, nachgetragen: e.nachgetragen, verlauf: (e.aenderungen || []).slice(0, 20),
        fassung: e.fassung, heute: h, bereiche: bereicheListe(e), karten: karten(e) };
    }
    function verlaufListe() {
      var v = lies('verlauf', {}), s = stand();
      return { stand: s ? { zeit: s.zeit, notiz: s.notiz || '', zahl: flach(s.daten).length } : null,
        verlauf: Object.keys(v).sort().reverse().slice(0, 30).map(function (vid) { return { vid: vid, zeit: v[vid].zeit, notiz: v[vid].notiz || '', zahl: flach(v[vid].daten || {}).length }; }),
        ursprung: flach(leer()).length };
    }
    function ueberblick() {
      var an = alle('anfragen'), fr = alle('fragen'), erl = status().fragen_erledigt || [], e = entwurf(), s = stand();
      return { anfragen_neu: an.filter(function (a) { return a.status === 'neu'; }).length, anfragen_offen: an.filter(function (a) { return a.status !== 'erledigt'; }).length,
        anfragen_gesamt: an.length, fragen_gesamt: fr.length, ohne_antwort: fr.filter(function (f) { return erl.indexOf(f.id) < 0; }).length,
        letzte_frage: fr.length ? fr[0].zeit : '', nachgetragen_gesamt: e.nachgetragen.length,
        entwurf: unterschiede().length, stand_zeit: s ? s.zeit : '', fassung: e.fassung, antworten: flach(e).length };
    }
    function mit(a, b) { for (var k in b) a[k] = b[k]; return a; }

    // ---------------------------------------------------------------- Fotos
    function bildWeg(bid) { return R + 'api/bild?id=' + bid; }
    function bildDa(bid) { return /^[0-9a-f]{16}$/.test(bid || '') ? D.dateiHolen(bildWeg(bid)) : Promise.resolve(null); }
    function bild(d) {
      var roh = String(d.daten || ''), m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=\s]+)$/.exec(roh);
      if (!m) raus('PHOTO · This file is not a photo. Please choose a JPG, PNG or WebP photo.');
      var b;
      try { var s = atob(m[2].replace(/\s+/g, '')); b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); }
      catch (e) { raus('PHOTO · This photo could not be read.'); }
      if (b.length > 6 * 1024 * 1024) raus('PHOTO · This photo is too large, even after making it smaller.');
      var sig = function (o, t) { for (var j = 0; j < t.length; j++) if (b[o + j] !== t.charCodeAt(j)) return false; return true; };
      if (!((b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) || (b[0] === 0x89 && sig(1, 'PNG\r\n\x1a\n')) || (sig(0, 'RIFF') && sig(8, 'WEBP')))) raus('PHOTO · This file is not a photo. Please choose a JPG, PNG or WebP photo.');
      var blob = new Blob([b], { type: 'image/' + m[1] });
      return D.hashBytes(blob, 16).then(function (bid) { return D.dateiAblegen(bildWeg(bid), blob, 'image/jpeg').then(function () { return { bild: bid }; }); });
    }

    // ---------------------------------------------------------------- Veröffentlichen und Zurückholen
    var laeuft = false;
    function veroeffentlichen(notiz, fassung) {
      if (laeuft) raus('BUSY · Publishing is already running. Please wait a moment.');
      laeuft = true;
      return Promise.resolve().then(function () {
        var e = entwurf();
        if (Number.isInteger(fassung) && fassung !== e.fassung) raus('CONFLICT · The answers were changed in another window. Reload to see the changes, then publish.');
        if (!unterschiede().length && stand()) raus('NOTHING · Nothing changed, nothing published.');
        var liste = flach(e), z = zeit();
        var daten = { haus: NAME, zeitzone: ZONE, start: CHAT_START, stand: z, kontakt: SB.kontakt, antworten: liste, karten: kartenListe(e) };
        var fotos = liste.filter(function (a) { return a.bild; });
        return Promise.all(fotos.map(function (a) { return bildDa(a.bild.slice(7, -4)); })).then(function (bl) {
          if (bl.some(function (x) { return !x; })) raus('PHOTO · A photo of an answer is missing. Please add it again.');
          return Promise.all(fotos.map(function (a, i) { return D.dateiAblegen(R + 'chat/' + a.bild, bl[i], 'image/jpeg'); }));
        }).then(function () {
          if (entwurf().fassung !== e.fassung) raus('CONFLICT · The answers were changed in another window. Reload to see the changes, then publish.');
          D.setzeStand(R + 'chat/antworten.json', daten);   // liest der Website-Chat (chat.js) ab jetzt
          var alt = stand();
          if (alt) {
            var v = lies('verlauf', {}), vid = String(alt.zeit).replace(/:/g, '-').slice(0, 19);
            if (Number.isSafeInteger(alt.fassung)) vid += '-' + String(alt.fassung).padStart(16, '0');
            v[vid] = alt;
            schreib('verlauf', v);
          }
          schreib('stand', { zeit: z, fassung: e.fassung, notiz: text(notiz, 300), daten: D.kopie(inhalt(e)) });
          return { ok: true, zahl: liste.length, zeit: z };
        });
      }).then(function (x) { laeuft = false; return x; }, function (f) { laeuft = false; throw f; });
    }
    function zurueckholen(vid, fassung) {
      var e = entwurf(), daten, titel;
      if (vid === 'ursprung') { daten = leer(); titel = 'Original state'; }
      else if (vid === 'stand') { var s = stand(); if (!s) raus('HISTORY · Nothing has been published yet.'); daten = s.daten; titel = 'Published state'; }
      else {
        if (!/^[0-9T-]{19}(?:-[0-9]{16})?$/.test(vid || '')) raus('HISTORY · This version does not exist.');
        var v = lies('verlauf', {})[vid];
        if (!v) raus('HISTORY · This version does not exist.');
        daten = v.daten; titel = 'Version of ' + String(v.zeit).slice(0, 16).replace('T', ' ');
      }
      ['team', 'eintraege', 'nachgetragen'].forEach(function (k) { e[k] = D.kopie(daten[k] || leer()[k]); });
      e.karten = D.kopie(karten(daten));
      speichere(e, fassung, 'zurueck', titel);
      return { ok: true, fassung: e.fassung };
    }

    // ---------------------------------------------------------------- GET
    function get(was) {
      beispiele();
      if (was === 'ueberblick') return ueberblick();
      if (was === 'anfragen') return mit({ anfragen: alle('anfragen') }, ueberblick());
      if (was === 'fragen') {
        var erl = status().fragen_erledigt || [];
        var fr = alle('fragen').map(function (f) { f.erledigt = erl.indexOf(f.id) >= 0; f.belegt = false; f.gruppe = themaVon(f.frage); return f; });
        return mit({ fragen: fr, nachgetragen: entwurf().nachgetragen }, ueberblick());
      }
      if (was === 'wissen') return wissen();
      if (was === 'entwurf_antworten') return { antworten: flach(entwurf()), kontakt: SB.kontakt, karten: kartenListe(entwurf()) };
      if (was === 'unterschiede') return { liste: unterschiede(), stand_zeit: (stand() || {}).zeit || '', fassung: entwurf().fassung };
      if (was === 'verlauf') return verlaufListe();
      raus('REQUEST · Unknown view.');
    }

    // ---------------------------------------------------------------- POST
    function formular(d) {   // die Frage eines Gastes aus dem Chat der Website (chat/chat.js) oder aus «Try the chat»
      if (d.website) return { ok: true };
      var frage = text(d.frage, 1200);
      if (frage.length < 2) raus('FORM · Bitte schreiben Sie Ihre Frage.');
      var name = text(d.name, 120), kontakt = text(d.kontakt, 160);
      if (kontakt && !/^(?:[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}|\+?[\d\s/().-]{7,24}|@?[A-Za-z0-9._]{2,40})$/.test(kontakt)) raus('FORM · Bitte prüfen Sie Telefonnummer, E-Mail oder Instagram-Namen.');
      var seite = String(d.seite || '').slice(0, 160);
      seite = seite.charAt(0) === '/' ? seite.replace(/[^\w./?#=&%-]/g, '') : '';
      var z = zeit(), fid = 'fragen/' + z.slice(0, 10) + '/' + z.slice(11, 19).replace(/:/g, '-') + '-' + ('00000' + Math.floor(Math.random() * Math.pow(36, 6)).toString(16)).slice(-6) + '.json';
      var f = { zeit: z, frage: frage, thema: themaVon(frage), name: name, kontakt: kontakt, seite: seite, anfrage: '' };
      if (d.probe === true) { f.probe = true; f.beispiel = true; }
      if (name || kontakt) {
        var aid = fid.replace('fragen/', 'anfragen/');
        var a = { zeit: z, art: 'frage', frage: frage, name: name, kontakt: kontakt, seite: seite, status: 'neu', antwort: { text: '', fassung: 0 }, frage_id: fid };
        if (f.probe) { a.probe = true; a.beispiel = true; }
        setze(aid, a);
        f.anfrage = aid;
      }
      setze(fid, f);
      return { ok: true };
    }
    function post(was, d) {
      beispiele();
      var e, x, f, neu, id, st;
      if (was === 'formular') return formular(d);
      if (was === 'anfrage') {
        id = d.id;
        if (!gueltig(id, 'anfragen')) raus('REQUEST · This inquiry no longer exists.');
        var a = sammlung('anfragen')[id];
        a.antwort = a.antwort || { text: '', fassung: 0 };
        if (typeof d.antwort_text === 'string') {
          if (typeof d.fassung === 'number' && Math.floor(d.fassung) === d.fassung && d.fassung !== (a.antwort.fassung || 0)) raus('CONFLICT · This reply was changed in another window. Your text is still here. Copy it, reload and add it again.');
          a.antwort = { text: text(d.antwort_text, 5000), fassung: (a.antwort.fassung || 0) + 1, geaendert: zeit() };
        }
        if (['neu', 'gelesen', 'erledigt'].indexOf(d.status) >= 0) a.status = d.status;
        setze(id, a);
        return mit(ueberblick(), { ok: true, antwort_fassung: a.antwort.fassung || 0 });
      }
      if (was === 'weg') {
        id = String(d.id || '');
        var art = id.split('/')[0];
        if ((art !== 'anfragen' && art !== 'fragen') || !gueltig(id, art)) raus('REQUEST · This entry no longer exists.');
        x = sammlung(art)[id];
        loesche(id);
        var partner = art === 'anfragen' ? x.frage_id : x.anfrage;
        if (partner && gueltig(partner, art === 'anfragen' ? 'fragen' : 'anfragen') && d.beide === true) loesche(partner);
        return mit({ ok: true }, ueberblick());
      }
      if (was === 'frage') {
        id = String(d.id || '');
        if (!gueltig(id, 'fragen')) raus('REQUEST · This question no longer exists.');
        st = status();
        var l = (st.fragen_erledigt || []).filter(function (y) { return y !== id; });
        if (d.erledigt === undefined || d.erledigt) l.push(id);
        st.fragen_erledigt = l.sort();
        schreib('status', st);
        return mit({ ok: true }, ueberblick());
      }
      if (was === 'nachtragen') {
        var frage = text(d.frage, 300), antwort = text(d.antwort, 5000);
        if (frage.length < 2) raus('INPUT · Please write the question.');
        if (antwort.length < 2) raus('INPUT · Please write the answer.');
        e = entwurf();
        x = d.nid ? e.nachgetragen.filter(function (y) { return y.nid === d.nid; })[0] : null;
        neu = !x;
        if (neu) { x = { nid: hex(10), zeit: zeit() }; e.nachgetragen.push(x); }
        mit(x, { frage: frage, antwort: antwort, woerter: woerter(d.woerter), bis: datum(d.bis), geaendert: zeit() });
        if ('aus' in d) x.aus = d.aus === true;
        var quelle = d.quelle && gueltig(d.quelle, 'fragen') ? d.quelle : '';
        if (quelle) x.quelle = quelle;
        f = speichere(e, fassungVon(d), neu ? 'nachgetragen' : 'geaendert', frage, JULIE);
        if (quelle) {   // wie reception.py reception-F29: erst nach dem Speichern gilt die Frage als beantwortet (bei KONFLIKT bleibt sie offen)
          st = status();
          var s2 = (st.fragen_erledigt || []).slice(); if (s2.indexOf(quelle) < 0) s2.push(quelle);
          st.fragen_erledigt = s2.sort();
          schreib('status', st);
        }
        return mit({ ok: true, nid: x.nid, fassung: f }, ueberblick());
      }
      if (was === 'nachtragen_weg') {
        e = entwurf();
        x = e.nachgetragen.filter(function (y) { return y.nid === d.nid; })[0];
        if (!x) raus('INPUT · This answer no longer exists.');
        e.nachgetragen.splice(e.nachgetragen.indexOf(x), 1);
        f = speichere(e, fassungVon(d), 'entfernt', x.frage, JULIE);
        return mit({ ok: true, fassung: f }, ueberblick());
      }
      if (was === 'wissen_fakt') {
        var fid = d.fid, z = (zeilen().filter(function (y) { return y.z.fid === fid; })[0] || {}).z, artW;
        if (!z) raus('INPUT · This line no longer exists.');
        e = entwurf();
        if (d.zurueck) { delete e.team[fid]; artW = 'zurueck'; }
        else {
          var t = D.kopie(e.team[fid] || {}), warAus = !!t.aus;
          if (typeof d.angabe === 'string') {
            var ang = text(d.angabe, 5000);
            if (ang.length < 2) raus('INPUT · Please write what the chat should say, or choose «Hide».');
            if (ang === z.angabe) delete t.angabe; else t.angabe = ang;
          }
          if ('bis' in d) t.bis = datum(d.bis);
          if ('aus' in d) t.aus = d.aus === true;
          Object.keys(t).forEach(function (k) { if (t[k] === null || t[k] === undefined || t[k] === false || t[k] === '' || t[k] === 0) delete t[k]; });
          artW = t.aus && !warAus ? 'aus' : warAus && !t.aus ? 'an' : 'geaendert';
          if (Object.keys(t).length) { t.zeit = zeit(); e.team[fid] = t; } else delete e.team[fid];
        }
        f = speichere(e, fassungVon(d), artW, z.was);
        return mit({ ok: true, fassung: f }, ueberblick());
      }
      if (was === 'wissen_eintrag') {
        var titel = text(d.titel, 200), inhaltT = text(d.text, 5000);
        if (titel.length < 2) raus('INPUT · Please write a title, the way a guest would ask.');
        if (inhaltT.length < 2) raus('INPUT · Please write what the chat should know.');
        var bereich = text(d.bereich, 40).replace(/\s+/g, ' ').trim() || NAME;   // wie reception.py: neue Bereiche sind erlaubt
        if (['your answers', 'answered by julie'].indexOf(bereich.toLowerCase()) >= 0) raus('INPUT · Please choose another name for the area.');
        if (bereich.length < 2) raus('INPUT · Please write a name for the new area.');
        var bekannt = {}; bereicheListe().forEach(function (b) { bekannt[b.toLowerCase()] = b; }); bereich = bekannt[bereich.toLowerCase()] || bereich;
        var bid = d.bild;
        return (bid ? bildDa(bid) : Promise.resolve(true)).then(function (da) {
          if (bid && !da) raus('PHOTO · This photo is missing. Please add it again.');
          var e2 = entwurf();
          var y = d.wid ? e2.eintraege.filter(function (q) { return q.wid === d.wid; })[0] : null, ist = !y;
          if (ist) { y = { wid: hex(10), zeit: zeit() }; e2.eintraege.push(y); }
          mit(y, { bereich: bereich, titel: titel, text: inhaltT, woerter: woerter(d.woerter), bis: datum(d.bis), bild: bid || null, geaendert: zeit() });
          if ('aus' in d) y.aus = d.aus === true;
          var f2 = speichere(e2, fassungVon(d), ist ? 'neu' : 'geaendert', titel, bereich);
          return mit({ ok: true, wid: y.wid, fassung: f2 }, ueberblick());
        });
      }
      if (was === 'wissen_eintrag_weg') {
        e = entwurf();
        x = e.eintraege.filter(function (y) { return y.wid === d.wid; })[0];
        if (!x) raus('INPUT · This entry no longer exists.');
        e.eintraege.splice(e.eintraege.indexOf(x), 1);
        f = speichere(e, fassungVon(d), 'entfernt', x.titel, x.bereich || '');
        return mit({ ok: true, fassung: f }, ueberblick());
      }
      if (was === 'bild') return bild(d);
      if (was === 'veroeffentlichen') return veroeffentlichen(d.notiz || '', fassungVon(d)).then(function (r) { return mit(r, ueberblick()); });
      if (was === 'zurueckholen') return mit(zurueckholen(String(d.vid || ''), fassungVon(d)), ueberblick());
      if (was === 'karten') {   // Vorschläge im Chat wie reception.py: höchstens acht, je Titel und Frage
        var roh = d.karten;
        if (!Array.isArray(roh) || roh.length > 8) raus('INPUT · At most eight suggestions.');
        var kl = roh.map(function (k) { k = k && typeof k === 'object' ? k : {}; var t = text(k.titel, 40), zl = text(k.zeile, 40), fr = text(k.frage, 200);
          if (t.length < 2 || fr.length < 2) raus('INPUT · Each suggestion needs a title and the question a guest asks.'); return { titel: t, zeile: zl, frage: fr }; });
        e = entwurf();
        var altK = karten(e);
        e.karten = kl;
        f = speichere(e, fassungVon(d), kl.length > altK.length ? 'neu' : kl.length < altK.length ? 'entfernt' : 'geaendert', 'Suggestions in the chat');
        return mit({ ok: true, fassung: f, karten: kl }, ueberblick());
      }
      raus('REQUEST · Unknown action.');
    }

    // ---------------------------------------------------------------- «Download all data» (pruefung.html, api/export): ZIP wie export_zip() des Servers, im Browser gebaut
    var CRC = (function () { var t = [], c; for (var n = 0; n < 256; n++) { c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
    function crc32(a) { var c = 0xffffffff; for (var i = 0; i < a.length; i++) c = CRC[(c ^ a[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
    function zip(dateien) {   // [{name, daten: Uint8Array}] → Blob, ungepackt (ZIP «stored»)
      var teile = [], verz = [], ort = 0, d = new Date();
      var zt = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), dt = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
      function kopf(len) { var b = new DataView(new ArrayBuffer(len)); return b; }
      dateien.forEach(function (f) {
        var name = new TextEncoder().encode(f.name), c = crc32(f.daten), n = f.daten.length;
        var l = kopf(30); l.setUint32(0, 0x04034b50, true); l.setUint16(4, 20, true); l.setUint16(6, 0x0800, true); l.setUint16(8, 0, true); l.setUint16(10, zt, true); l.setUint16(12, dt, true);
        l.setUint32(14, c, true); l.setUint32(18, n, true); l.setUint32(22, n, true); l.setUint16(26, name.length, true); l.setUint16(28, 0, true);
        teile.push(l.buffer, name, f.daten);
        var z = kopf(46); z.setUint32(0, 0x02014b50, true); z.setUint16(4, 20, true); z.setUint16(6, 20, true); z.setUint16(8, 0x0800, true); z.setUint16(10, 0, true); z.setUint16(12, zt, true); z.setUint16(14, dt, true);
        z.setUint32(16, c, true); z.setUint32(20, n, true); z.setUint32(24, n, true); z.setUint16(28, name.length, true); z.setUint32(42, ort, true);
        verz.push(z.buffer, name);
        ort += 30 + name.length + n;
      });
      var groesse = verz.reduce(function (s, x) { return s + (x.byteLength || x.length); }, 0);
      var e = kopf(22); e.setUint32(0, 0x06054b50, true); e.setUint16(8, dateien.length, true); e.setUint16(10, dateien.length, true); e.setUint32(12, groesse, true); e.setUint32(16, ort, true);
      return new Blob(teile.concat(verz, [e.buffer]), { type: 'application/zip' });
    }
    function exportZip() {
      return basis().then(function () {
        beispiele();
        var T = function (x) { return new TextEncoder().encode(typeof x === 'string' ? x : JSON.stringify(x, null, 1)); }, l = [], bilder = {};
        var dazu = function (name, x) { l.push({ name: 'Anfragen-und-Chat/' + name, daten: T(x) }); };
        var fotos = function (daten) { ((daten || {}).eintraege || []).forEach(function (x) { if (x.bild) bilder[x.bild] = 1; }); };
        ['anfragen', 'fragen'].forEach(function (art) { var s = sammlung(art); Object.keys(s).sort().forEach(function (id) { dazu(id, s[id]); }); });
        dazu('beispiele.json', lies('beispiele', {}));
        if (lies('status', null)) dazu('status.json', status());
        var e = lies('entwurf', null); if (e) { dazu('wissen/entwurf.json', e); fotos(e); }
        var s = stand(); if (s) { dazu('wissen/stand.json', s); fotos(s.daten); }
        var v = lies('verlauf', {}); Object.keys(v).sort().forEach(function (vid) { dazu('wissen/verlauf/' + vid + '.json', v[vid]); fotos(v[vid].daten); });
        return Promise.all(Object.keys(bilder).sort().map(function (bid) {
          return bildDa(bid).then(function (b) { return b ? b.arrayBuffer().then(function (a) { l.push({ name: 'Anfragen-und-Chat/wissen/bilder/' + bid + '.jpg', daten: new Uint8Array(a) }); }) : null; });
        })).then(function () {
          var d = new Date();   // Fehlerjagd 14.12.2026 (gleich wie TIDE): Ordner und Begleittext deutsch, wie server.py (vorher inquiries-and-chat/README.txt englisch)
          dazu('LIESMICH.txt', 'Anfragen & Chat · ' + NAME + '\nDatenexport vom ' + z2(d.getDate()) + '.' + z2(d.getMonth() + 1) + '.' + d.getFullYear() + ', ' + z2(d.getHours()) + ':' + z2(d.getMinutes()) + ' Uhr\n\n' +
            'anfragen/ · Anfragen mit Ihren persönlichen Antworten\n' +
            'fragen/ · Fragen aus dem Chat der letzten zwölf Monate\n' +
            'wissen/ · Entwurf, veröffentlichter Stand, frühere Fassungen und Fotos\n');
          return zip(l);
        });
      });
    }
    function exportName() { return 'Anfragen-und-Chat-' + NAME.replace(/&/g, 'and').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + D.heute() + '.zip'; }
    // Der Link ist ein <a href="api/export" download>: kein fetch, also hier abfangen und die Datei im Browser übergeben
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
      if (!a || ev.defaultPrevented) return;
      var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
      if (u.origin !== location.origin || D.relativ(u) !== R + 'api/export') return;
      ev.preventDefault();
      exportZip().then(function (blob) {
        var link = document.createElement('a'), url = URL.createObjectURL(blob);
        link.href = url; link.download = exportName(); link.setAttribute('data-haus-demo', ''); document.body.appendChild(link); link.click();
        setTimeout(function () { URL.revokeObjectURL(url); link.remove(); }, 4000);
      }, function (x) { console.warn('[Demo] export', x); });
    }, true);

    // Fehler in der Form des Servers: {fehler: 'STICHWORT · Text'}, 409 bei CONFLICT, sonst 422
    function antwortAus(fn) {
      return basis().then(fn).catch(function (e) {
        if (!(e instanceof Fehler)) throw e;
        var st = (/^([A-ZÄÖÜ-]+) · /.exec(e.m) || [])[1] || '';
        return D.fehler(e.m.indexOf('CONFLICT') === 0 ? 409 : 422, st, e.m);
      });
    }

    D.route('GET', /^\/_werkzeuge\/reception\/api\/export$/, function () {
      return exportZip().then(function (blob) { return new Response(blob, { status: 200, headers: { 'Content-Type': 'application/zip', 'Content-Disposition': 'attachment; filename="' + exportName() + '"' } }); });
    });
    D.route('GET', /^\/_werkzeuge\/reception\/api\/bild$/, function (a) {
      return bildDa(a.suche.get('id') || '').then(function (b) { return b ? D.antwort(b, 200, 'image/jpeg') : D.antwort('Not found', 404); });
    });
    D.route('GET', /^\/_werkzeuge\/reception\/api\/(ueberblick|anfragen|fragen|wissen|entwurf_antworten|unterschiede|verlauf)$/, function (a) {
      return antwortAus(function () { return get(a.treffer[1]); });
    });
    // Fragen an das Haus: Weg des Werkzeugs, Standard-ZIEL des Website-Chats (/reception/api/formular) und die Online-Wege (api/frage, api/anfrage)
    D.route('POST', /^\/(_werkzeuge\/reception\/api\/formular|reception\/api\/formular|api\/frage|api\/anfrage)$/, function (a) {
      return antwortAus(function () {
        var d = !a.rumpf ? {} : a.json && typeof a.json === 'object' && !Array.isArray(a.json) ? a.json : raus('INPUT · The request is not valid JSON.');
        d.probe = d.probe === true || /(^|[?&])probe=1(&|$)/.test(location.search.slice(1));
        return formular(d);
      });
    });
    D.route('POST', /^\/_werkzeuge\/reception\/api\/([a-z_]+)$/, function (a) {
      return antwortAus(function () {
        var d = !a.rumpf ? {} : a.json && typeof a.json === 'object' && !Array.isArray(a.json) ? a.json : raus(a.json === null ? 'INPUT · The request is not valid JSON.' : 'INPUT · Not an object.');
        return post(a.treffer[1], d);
      });
    });
  })();


  }

  var an = false;
  var LOKAL = /^(127\.0\.0\.1|localhost|\[::1\])$|\.localhost$|\.test$/.test(location.hostname);
  window.RE_OHNE = {
    get an() { return an; },
    /* nur ohne Unterbau (weg.js) und nur einmal je Seite */
    moeglich: function (startfehler) { return !window.HAUS_UNTERBAU && !!window.fetch && (startfehler || !LOKAL || /[?&]ohne_server\b/.test(location.search)); },
    lokal: function () { return LOKAL; },
    dauerhaft: dauerhaft,
    einschalten: function () {
      if (an) return true;
      an = true;
      var i = location.pathname.indexOf(STAMM); BASIS = i > 0 ? location.pathname.slice(0, i) : '';
      echtFetch = window.fetch.bind(window);
      markePruefen();
      wegeLaden();
      window.fetch = wegFetch;
      return true;
    },
    zuruecksetzen: function () { allesWeg(); ablegen('marke', MARKE); }
  };
})();
