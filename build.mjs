// Statischer Generator ohne Abhängigkeiten: `node build.mjs` schreibt die Website nach dist/.
import { mkdirSync, rmSync, writeFileSync, cpSync } from 'node:fs';
import { pages } from './src/pages.mjs';

const SITE = 'https://www.nb-wohnen.de';
// ENTWURF=1: Fassung zum Herumzeigen auf statischem Hosting (nicht indexiert, Formular sendet nicht).
const ENTWURF = process.env.ENTWURF === '1';
const nav = [
  ['moebel-raumplanung.html', 'Möbel & Raumplanung'],
  ['reparaturen-sonderanfertigungen.html', 'Reparaturen'],
  ['gardinen-stoffe.html', 'Gardinen & Stoffe'],
  ['sicht-sonnenschutz.html', 'Sicht- & Sonnenschutz'],
  ['referenzen.html', 'Referenzen'],
  ['arbeitsweise.html', 'So arbeiten wir'],
  ['ueber-uns.html', 'Über uns'],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HomeGoodsStore',
  name: 'NB Wohnen GmbH',
  description: 'Schreinerei und Raumausstattung in Wiesbaden: Möbel nach Maß, Raum- und Lichtplanung, Stoffstudio und eigenes Nähatelier.',
  url: SITE,
  telephone: '+49 611 300269',
  email: 'info@nb-wohnen.de',
  address: { '@type': 'PostalAddress', streetAddress: 'Kaiser-Friedrich-Ring 4', postalCode: '65185', addressLocality: 'Wiesbaden', addressCountry: 'DE' },
};

const layout = (p) => `<!doctype html>
<html lang="de"${ENTWURF ? ' data-entwurf="1"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.description}">
<link rel="canonical" href="${SITE}/${p.slug === 'index.html' ? '' : p.slug}">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.description}">
<meta property="og:type" content="website">
<meta property="og:locale" content="de_DE">
${p.noindex || ENTWURF ? '<meta name="robots" content="noindex, nofollow">' : ''}
<link rel="preload" href="assets/fonts/cormorant-garamond-500.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/style.css">
<link rel="icon" href="assets/img/logo-nb-wohnen.png">
${p.slug === 'index.html' ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}
</head>
<body>
<a class="skip" href="#inhalt">Zum Inhalt springen</a>
<header class="site-header">
  <div class="wrap">
    <a class="logo" href="index.html" aria-label="NB Wohnen – Startseite"><img src="assets/img/logo-nb-wohnen.png" alt="NB Wohnen – Die Planer unter den Einrichtern" width="257" height="168"></a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="nav">Menü</button>
    <nav class="nav" id="nav" aria-label="Hauptnavigation">
      ${nav.map(([h, l]) => `<a href="${h}"${h === p.slug ? ' aria-current="page"' : ''}>${l}</a>`).join('\n      ')}
      <a class="btn" href="kontakt.html">Kontakt</a>
    </nav>
  </div>
</header>
<main id="inhalt">
${p.body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <p class="foot-claim">Sonderlösungen sind unser Standard.</p>
        <p>Schreinerei und Raumausstattung in Wiesbaden. Familienbetrieb in vierter Generation.</p>
      </div>
      <div>
        <h2>Besuchen Sie uns</h2>
        <address>NB Wohnen GmbH<br>Kaiser-Friedrich-Ring 4<br>65185 Wiesbaden</address>
      </div>
      <div>
        <h2>Kontakt</h2>
        <ul>
          <li><a href="tel:+49611300269">0611 300269</a></li>
          <li><a href="mailto:info@nb-wohnen.de">info@nb-wohnen.de</a></li>
          <li><a href="kontakt.html">Anliegen schildern</a></li>
        </ul>
      </div>
      <div>
        <h2>Leistungen</h2>
        <ul>${nav.slice(0, 4).map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>
      </div>
    </div>
    <div class="foot-bottom">
      <span>© ${new Date().getFullYear()} NB Wohnen GmbH</span>
      <span><a href="impressum.html">Impressum</a> · <a href="datenschutz.html">Datenschutz</a></span>
    </div>
  </div>
</footer>
<script src="assets/site.js" defer></script>
</body>
</html>
`;

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
cpSync('src/assets', 'dist/assets', { recursive: true });
if (!ENTWURF) cpSync('src/kontakt.php', 'dist/kontakt.php');
for (const p of pages) writeFileSync(`dist/${p.slug}`, layout(p));
writeFileSync('dist/robots.txt', ENTWURF ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .filter((p) => !p.noindex)
    .map((p) => `  <url><loc>${SITE}/${p.slug === 'index.html' ? '' : p.slug}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
console.log(`dist/: ${pages.length} Seiten`);
