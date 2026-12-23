import { existsSync } from 'node:fs';

// Bildplatz: liegt src/assets/img/<slot>.(jpg|webp|png), wird das Foto gezeigt, sonst ein beschrifteter Platzhalter.
export function photo(slot, motif, ratio = '4/3', caption = '') {
  const ext = ['jpg', 'webp', 'png'].find((e) => existsSync(`src/assets/img/${slot}.${e}`));
  const inner = ext
    ? `<div class="photo" style="--r:${ratio}"><img src="assets/img/${slot}.${ext}" alt="${motif}" loading="lazy"></div>`
    : `<div class="photo ph" style="--r:${ratio}" role="img" aria-label="Platzhalter für Foto: ${motif}"><span class="ph-label"><b>Foto folgt</b>${motif}</span></div>`;
  return `<figure>${inner}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
}

