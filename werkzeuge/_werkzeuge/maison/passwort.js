(function () {
  var knopf = document.querySelector('[data-passwort]'), lade = document.getElementById('m-pw');
  if (!knopf || !lade) return;
  var form = lade.querySelector('form'), meld = lade.querySelector('.dx-m-pw-meld'), los = lade.querySelector('.dx-m-pw-los');
  var lokal = lade.querySelector('[data-pw-lokal]'), felder = lade.querySelector('[data-pw-felder]');
  var pruefung = null, geprueft = false;
  function hoehe() { if (knopf.getAttribute('aria-expanded') === 'true') lade.style.height = form.offsetHeight + 'px'; }
  function zeige(t, gut) { meld.textContent = t; meld.classList.toggle('dx-m-pw-gut', !!gut); hoehe(); }
  function pruefeOnline() {
    if (geprueft || pruefung) return;
    if (document.querySelector('#maison-ports[data-local-port]')) { lokal.hidden = false; geprueft = true; hoehe(); return; }
    lokal.hidden = false; lokal.textContent = 'Passwortdienst wird geprüft …'; hoehe();
    pruefung = fetch('/_unterbau/api/gesund', { cache: 'no-store', credentials: 'same-origin' }).then(function (r) {
      if (!r.ok && r.status !== 404) throw new Error(r.status);
      geprueft = true; felder.hidden = !r.ok; lokal.hidden = r.ok;
      if (!r.ok) lokal.textContent = 'Das Passwort lässt sich nur auf der Seite im Netz ändern.';
    }).catch(function () { lokal.textContent = 'Der Passwortdienst ist gerade nicht erreichbar. Öffnen Sie den Bereich erneut.'; })
      .finally(function () { pruefung = null; hoehe(); });
  }
  function klappe(auf) {
    knopf.setAttribute('aria-expanded', String(auf)); lade.inert = !auf;
    lade.style.height = auf ? form.offsetHeight + 'px' : '0px';
    if (auf) pruefeOnline();
  }
  knopf.addEventListener('click', function (e) {
    e.preventDefault(); e.stopPropagation();
    klappe(knopf.getAttribute('aria-expanded') !== 'true');
  });
  function taste(e) {
    if (e.key === 'Escape' && !lade.inert) { e.preventDefault(); e.stopPropagation(); klappe(false); knopf.focus(); }
  }
  knopf.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); knopf.click(); } else taste(e); });
  lade.addEventListener('keydown', taste);
  document.addEventListener('keydown', function (e) { if (knopf.getAttribute('aria-expanded') === 'true') taste(e); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (lade.inert || felder.hidden || los.disabled) return;
    var alt = form.alt.value, neu = form.neu.value, neu2 = form.neu2.value;
    if (!alt) return zeige('Type the current password.');
    if (neu.length < 12) return zeige('The new password needs at least 12 characters.');
    if (neu !== neu2) return zeige('The two new passwords are not the same.');
    los.disabled = true; zeige('Changing …');
    fetch('/_unterbau/api/passwort', { method: 'POST', credentials: 'same-origin', cache: 'no-store', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ alt: alt, neu: neu }) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { r: r, j: j }; }); })
      .then(function (x) {
        if (x.r.ok && x.j.ok) { form.reset(); zeige('Password changed. Other devices are signed out.', true); return; }
        if (x.r.status === 404) { form.reset(); lokal.textContent = 'Das Passwort lässt sich nur auf der Seite im Netz ändern.'; lokal.hidden = false; felder.hidden = true; hoehe(); knopf.focus(); return; }
        var t = String(x.j.fehler || '').replace(/^[A-ZÄÖÜ]+ · /, '');
        zeige(t || (x.r.status === 429 ? 'Too many tries. Wait a few minutes, then try again.' : 'The password was not changed. Try again.'));
      }, function () { zeige('No connection. The password was not changed.'); })
      .finally(function () { los.disabled = false; });
  });
  addEventListener('resize', hoehe);
})();
