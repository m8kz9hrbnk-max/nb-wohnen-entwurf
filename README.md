# NB – Wohnen Website

Statische Website (HTML/CSS, kein Framework, keine externen Dienste).

- `node build.mjs` erzeugt die Seiten in `dist/` (dieser Ordner wird auf den Webspace kopiert).
- Texte: `src/pages.mjs`, Gestaltung: `src/assets/style.css`.
- Fotos: Datei mit dem Namen des Bildplatzes in `src/assets/img/` ablegen (z. B. `start-hero.jpg`), neu bauen. Ohne Datei erscheint ein beschrifteter Platzhalter. Alle Namen: `grep -o "photo('[a-z-]*'" src/pages.mjs`.
