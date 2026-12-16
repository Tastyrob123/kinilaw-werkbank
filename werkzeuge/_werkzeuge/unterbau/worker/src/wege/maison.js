/* Wege des Werkzeugs «maison» (Control panel) im Worker. Schnittstelle: LIES.md in diesem Ordner.
   Diese Datei schreibt nur der Werkzeug-Chat von maison (09.12.2026).

   Das Control panel hat keine Wege unter /kinilaw-werkbank/werkzeuge/_werkzeuge/maison/api/. Der Python-Server des Werkzeugs (maison/server.py) bietet nur:
     GET  /_weiter/<werkzeug>/<weg>   Zahlen der anderen Werkzeuge (Stand-Wege wie /kinilaw-werkbank/werkzeuge/_werkzeuge/bureau/api/ueberblick, /kinilaw-werkbank/werkzeuge/api/registre?tage=30)
                                      → online fragt das Control panel diese Wege direkt beim Haus ab, sie beantworten die Module der Werkzeuge
                                        und der Unterbau (WEGE.md); einen Weiterleiter braucht es online nicht
     POST /studio/api/fehler          Fehlermeldung der Seite, angenommen und verworfen → online POST /kinilaw-werkbank/werkzeuge/_werkzeuge/<w>/api/fehler im Unterbau
   Alles andere sind gebaute Dateien (index.html, online/). Das Control panel speichert nichts und veröffentlicht nichts.
   Darum ist das Modul für jeden Weg nicht zuständig (null): GET/HEAD liefert die gebaute Datei, jede andere Methode antwortet 501 (LIES.md). */

/* Angemeldet: /kinilaw-werkbank/werkzeuge/_werkzeuge/maison/api/<rest> */
export async function weg(request, env, ctx, hilfe) {
  return null;
}

/* Ohne Anmeldung: ein Gast der Website braucht vom Control panel nichts */
export async function oeffentlich(request, env, ctx, hilfe) {
  return null;
}
