(function () {
  var html = document.documentElement;

  // Erster Blick: Seite erscheint, wenn die Bilder im ersten Bild geladen sind
  var erst = Array.prototype.slice.call(document.querySelectorAll('img[data-erst]')).filter(function (i) {
    return i.getBoundingClientRect().top < window.innerHeight;
  });
  var offen = erst.length;
  function fertig() { html.classList.add('bereit'); auftritt(); }
  if (!offen) fertig();
  erst.forEach(function (i) {
    if (i.complete) { if (--offen === 0) fertig(); }
    else { i.addEventListener('load', zaehl); i.addEventListener('error', zaehl); }
  });
  function zaehl() { if (--offen === 0) fertig(); }

  // Auftritt beim Scrollen
  function auftritt() {
    var teile = document.querySelectorAll('.auf');
    if (!('IntersectionObserver' in window)) { teile.forEach(function (t) { t.classList.add('da'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    teile.forEach(function (t) { io.observe(t); });
  }

  // Beitrag öffnen
  var B = window.BEITRAEGE, FORM = { reel: 'Reel', bild: 'Einzelbild', karussell: 'Karussell' };
  var ansicht = document.getElementById('ansicht');
  var medien = ansicht.querySelector('.ansicht-medien'), spur = ansicht.querySelector('.spur'), punkte = ansicht.querySelector('.punkte');
  var zurueck = ansicht.querySelector('.blatt.zurueck'), weiter = ansicht.querySelector('.blatt.weiter');
  var jetzt = null, folie = 0;

  function esc(t) { return t.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function oeffne(nr) {
    jetzt = B.filter(function (b) { return b.nr === nr; })[0];
    if (!jetzt) return;
    folie = 0;
    medien.className = 'ansicht-medien ' + jetzt.rahmen;
    spur.innerHTML = jetzt.medien.map(function (m) {
      return '<div class="folie">' + (m.t === 'video'
        ? '<video src="' + m.src + '" poster="' + m.poster + '" muted loop playsinline preload="metadata"></video>'
        : '<img src="' + m.src + '" alt="">') + '</div>';
    }).join('');
    punkte.innerHTML = jetzt.medien.length > 1 ? jetzt.medien.map(function () { return '<span></span>'; }).join('') : '';
    ansicht.querySelector('.seite-form').textContent = String(jetzt.nr).padStart(2, '0') + ' · ' + FORM[jetzt.form];
    ansicht.querySelector('.seite-text').innerHTML = jetzt.text.split('\n').map(function (z) { return '<p>' + esc(z) + '</p>'; }).join('');
    ansicht.querySelector('.seite-zweck').textContent = 'Zweck: ' + jetzt.zweck;
    ansicht.hidden = false;
    document.body.style.overflow = 'hidden';
    zeige(0);
    spur.querySelectorAll('video').forEach(function (v) {
      v.addEventListener('click', function () { v.paused ? v.play() : v.pause(); });
    });
  }

  function zeige(i) {
    var n = jetzt.medien.length;
    folie = Math.max(0, Math.min(n - 1, i));
    spur.style.transform = 'translateX(' + (-100 * folie) + '%)';
    zurueck.hidden = folie === 0;
    weiter.hidden = folie >= n - 1;
    punkte.querySelectorAll('span').forEach(function (p, k) { p.classList.toggle('an', k === folie); });
    spur.querySelectorAll('.folie').forEach(function (f, k) {
      var v = f.querySelector('video');
      if (!v) return;
      if (k === folie) { v.currentTime = 0; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    });
  }

  function schliesse() {
    spur.querySelectorAll('video').forEach(function (v) { v.pause(); });
    spur.innerHTML = '';
    ansicht.hidden = true;
    document.body.style.overflow = '';
    jetzt = null;
  }

  function nachbar(schritt) {
    if (!jetzt) return;
    var nr = jetzt.nr + schritt;
    if (nr < 1) nr = B.length;
    if (nr > B.length) nr = 1;
    oeffne(nr);
  }

  document.addEventListener('click', function (e) {
    var k = e.target.closest('[data-nr]');
    if (k && !ansicht.contains(k)) { oeffne(+k.getAttribute('data-nr')); return; }
    if (e.target.closest('[data-zu]')) schliesse();
    var s = e.target.closest('[data-schritt]');
    if (s) nachbar(+s.getAttribute('data-schritt'));
  });
  zurueck.addEventListener('click', function () { zeige(folie - 1); });
  weiter.addEventListener('click', function () { zeige(folie + 1); });
  document.addEventListener('keydown', function (e) {
    if (!jetzt) return;
    if (e.key === 'Escape') schliesse();
    if (e.key === 'ArrowRight') { folie < jetzt.medien.length - 1 ? zeige(folie + 1) : nachbar(1); }
    if (e.key === 'ArrowLeft') { folie > 0 ? zeige(folie - 1) : nachbar(-1); }
  });

  // Wischen auf dem Handy
  var x0 = null;
  medien.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  medien.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) zeige(folie + (dx < 0 ? 1 : -1));
  });
})();
