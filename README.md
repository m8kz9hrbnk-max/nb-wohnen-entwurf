# NB – Wohnen Website

Statische Website (HTML/CSS, kein Framework, keine externen Dienste).

- `node build.mjs` erzeugt die Seiten in `dist/` (dieser Ordner wird auf den Webspace kopiert).
- Texte: `src/pages.mjs`, Gestaltung: `src/assets/style.css`.
- Fotos: Datei mit dem Namen des Bildplatzes in `src/assets/img/` ablegen (z. B. `start-hero.jpg`), neu bauen. Ohne Datei erscheint ein beschrifteter Platzhalter. Referenzen: Projekte und Fotos in `src/referenzen.json`, Bilder in `src/assets/img/ref/`. Alle Namen: `grep -o "photo('[a-z-]*'" src/pages.mjs`.
- Kontaktformular: `src/kontakt.php` sendet per PHP `mail()` an info@nb-wohnen.de (Empfänger und Absender stehen oben im Skript). Der Webspace braucht PHP 8 mit der Erweiterung `fileinfo`.
