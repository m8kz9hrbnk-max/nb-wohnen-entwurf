import { readFileSync } from 'node:fs';
import { photo } from './lib.mjs';

// Referenzprojekte: Titel, Fotos und Bildbeschreibungen stehen in src/referenzen.json.
const referenzen = JSON.parse(readFileSync('src/referenzen.json', 'utf8'));
const referenzProjekt = (r, i) => `
<section id="${r.id}"${i % 2 ? ' class="sand"' : ''}>
  <div class="wrap">
    <div class="head">
      <p class="eyebrow">${r.unterzeile}</p>
      <h2>${r.titel}</h2>
    </div>
    <div class="ref-fotos">
      ${r.fotos.map((f) => `<a href="assets/img/ref/${f.file}"><img src="assets/img/ref/${f.file}" alt="${f.alt}" width="${f.w}" height="${f.h}" loading="lazy"></a>`).join('\n      ')}
    </div>
    ${r.fotograf ? `<p class="ref-credit">Fotos: ${r.fotograf}</p>` : ''}
  </div>
</section>`;

const cta = (h = 'Was möchten Sie bei sich zu Hause verändern?') => `
<section class="sand cta">
  <div class="wrap">
    <h2>${h}</h2>
    <p class="lead">Besuchen Sie uns am Kaiser-Friedrich-Ring 4 in Wiesbaden oder vereinbaren Sie einen Beratungstermin.</p>
    <div class="actions">
      <a class="btn" href="kontakt.html">Beschreiben Sie uns Ihr Anliegen</a>
      <a class="btn ghost" href="tel:+49611300269">0611 300269</a>
    </div>
  </div>
</section>`;

const hero = (eyebrow, h1, lead) => `
<section class="page-hero">
  <div class="wrap">
    <p class="eyebrow">${eyebrow}</p>
    <h1>${h1}</h1>
    <hr class="rule">
    <p class="lead">${lead}</p>
  </div>
</section>`;

const brands = {
  'Stoffe und textile Gestaltung': ['Zimmer + Rohde', 'Etamine', 'Ardecora', 'ADO', 'ROMO', 'Villa Nova', 'Black Edition', 'Zinc Textile', 'JAB ANSTOETZ', 'Chivasso', 'Carlucci', 'Nya Nordiska', 'Castello del Barro', 'Ciesse', 'Tisca', 'Silent Gliss'],
  'Gardinenschienen, Gardinenstangen und Sonnenschutz': ['Silent Gliss', 'Interstil', 'intra-in', 'artline', 'Wood & Washi', 'Stilling'],
  'Möbel und Einrichtung': ['Eigene Fertigung', 'BW – Bielefelder Werkstätten', 'Rodam', 'Marcel Design', 'Ars Nova Collection', 'Eggersmann', 'Würmseher', 'Cardiac', 'KFF', 'Frost', 'Quooker'],
  'Bodenbeläge und Teppichböden': ['Tisca Schweiz', 'JAB ANSTOETZ Flooring', 'Van Besouw'],
  'Licht und Leuchten': ['Buschfeld', 'Mawa'],
  'Tapeten und Wandbeläge': ['Wall & Decò'],
};
// Offizielle Seiten der Hersteller. Für ein Partnerprogramm hier die Adresse mit Partner-ID eintragen und den Namen in `affiliate` aufnehmen.
const brandUrls = {
  'Zimmer + Rohde': 'https://www.zimmer-rohde.com/de/',
  'Etamine': 'https://www.zimmer-rohde.com/de/brands/etamine/',
  'Ardecora': 'https://www.zimmer-rohde.com/de/brands/ardecora/',
  'ADO': 'https://www.ado-goldkante.de/',
  'ROMO': 'https://www.romo.com/',
  'Villa Nova': 'https://www.villanova.co.uk/',
  'Black Edition': 'https://www.blackedition.com/',
  'Zinc Textile': 'https://www.zinctextile.com/',
  'JAB ANSTOETZ': 'https://www.jab.de/',
  'JAB ANSTOETZ Flooring': 'https://www.jab.de/',
  'Chivasso': 'https://chivasso.jab.de/',
  'Carlucci': 'https://carlucci.jab.de/',
  'Nya Nordiska': 'https://nya.com/',
  'Castello del Barro': 'https://www.castellodelbarro.com/',
  'Tisca': 'https://www.tisca.com/',
  'Tisca Schweiz': 'https://www.tisca.com/',
  'Silent Gliss': 'https://www.silentgliss.de/',
  'Interstil': 'https://interstil.de/',
  'intra-in': 'https://intra-in.de/',
  'artline': 'https://www.artline.de/de/',
  'Wood & Washi': 'https://woodandwashi.com/',
  'BW – Bielefelder Werkstätten': 'https://bielefelder-werkstaetten.jab.de/',
  'Eggersmann': 'https://www.eggersmann.com/de/',
  'Würmseher': 'https://www.wuermseher.com/',
  'Cardiac': 'https://www.cardiac.de/',
  'KFF': 'https://www.kff.de/',
  'Frost': 'https://frostdenmark.com/',
  'Quooker': 'https://www.quooker.de/',
  'Van Besouw': 'https://www.besouw.nl/',
  'Buschfeld': 'https://www.buschfeld.de/',
  'Wall & Decò': 'https://www.wallanddeco.com/',
};
const affiliate = new Set([]);
const brandItem = (b) => brandUrls[b]
  ? `<li><a href="${brandUrls[b]}" target="_blank" rel="${affiliate.has(b) ? 'sponsored ' : ''}noopener">${b}</a></li>`
  : `<li>${b}</li>`;
const brandList = (keys) => `<div class="brands">${keys.map((k) => `<h3>${k}</h3><ul>${brands[k].map(brandItem).join('')}</ul>`).join('')}</div>`;

export const pages = [
  /* ---------- Startseite ---------- */
  {
    slug: 'index.html',
    title: 'NB – Wohnen | Schreinerei und Raumausstattung in Wiesbaden',
    description: 'Möbel nach Maß aus der eigenen Schreinerei, Raum- und Lichtplanung, Reparaturen sowie Gardinen und Vorhänge nach Maß. Familienbetrieb in vierter Generation in Wiesbaden.',
    body: `
<section class="hero">
  <div class="wrap">
    <div>
      <p class="eyebrow">NB – Wohnen · Schreinerei und Raumausstattung in Wiesbaden</p>
      <h1>Sonderlösungen sind unser Standard.</h1>
      <p class="lead">Fehlt Ihnen in Ihrer Küche ein Regal, das zu den vorhandenen Möbeln passt? Oder wünschen Sie sich für Ihre Sitzbank eine bequeme Auflage nach Maß? Erzählen Sie uns, was Ihnen fehlt. Wir nehmen uns auch für kleine Projekte Zeit.</p>
      <p>In unseren Wiesbadener Werkstätten arbeiten wir mit Holz, Metall und Stoff. Wir ergänzen vorhandene Möbel, übernehmen kleinere Reparaturen und fertigen Einzelstücke nach Maß. Wenn Sie einen ganzen Raum neu gestalten möchten, begleiten wir Sie auch bei der Möbel- und Lichtplanung.</p>
      <div class="actions">
        <a class="btn" href="kontakt.html">Beschreiben Sie uns Ihr Anliegen</a>
        <a class="btn ghost" href="arbeitsweise.html">So arbeiten wir</a>
      </div>
    </div>
    ${photo('start-hero', 'Fertig gestalteter Wohnraum mit Möbel nach Maß und Fensterdekoration', '4/5')}
  </div>
</section>

<section class="sand">
  <div class="wrap">
    <div class="head">
      <p class="eyebrow">Womit können wir Ihnen helfen?</p>
      <h2>Schreinerei, Stoffstudio und Nähatelier arbeiten bei uns zusammen.</h2>
    </div>
    <div class="grid g4">
      <a class="card" href="moebel-raumplanung.html">
        ${photo('start-moebel', 'Einbauschrank oder Sideboard aus eigener Fertigung', '4/5')}
        <h3>Möbel & Raumplanung</h3>
        <p class="q">Ein Schrank unter der Dachschräge, ein schwebendes Sideboard, ein neuer Essplatz?</p>
        <p>Wir planen Möbel passend zu Ihrem Raum und fertigen sie in unserer Schreinerei.</p>
        <span class="more">Möbel nach Maß</span>
      </a>
      <a class="card" href="reparaturen-sonderanfertigungen.html">
        ${photo('start-reparatur', 'Arbeit am Werkstück in der Schreinerei', '4/5')}
        <h3>Schreinerei & Reparaturen</h3>
        <p class="q">Bei mir klemmt eine Tür. Kann ich mich damit an Sie wenden?</p>
        <p>Ja. Auch ein zusätzliches Küchenregal oder eine Reparatur an einem Möbelstück ist bei uns willkommen.</p>
        <span class="more">Reparaturen & Einzelstücke</span>
      </a>
      <a class="card" href="gardinen-stoffe.html">
        ${photo('start-gardinen', 'Vorhang im Gegenlicht', '4/5')}
        <h3>Gardinen & Stoffe</h3>
        <p class="q">Wie viel Licht soll durch den Vorhang fallen? Welche Farbe passt zum Sofa?</p>
        <p>In unserem Stoffstudio legen Sie Stoffe nebeneinander und vergleichen ihre Wirkung im Licht. Genäht wird im eigenen Nähatelier.</p>
        <span class="more">Gardinen nach Maß</span>
      </a>
      <a class="card" href="sicht-sonnenschutz.html">
        ${photo('start-sonnenschutz', 'Plissee oder Faltrollo am Fenster', '4/5')}
        <h3>Sicht- & Sonnenschutz</h3>
        <p class="q">Tagsüber Licht im Raum und trotzdem vor Einblicken geschützt?</p>
        <p>Wir beraten Sie zu Plissees, Faltrollos und den Systemen von Wood & Washi.</p>
        <span class="more">Lösungen fürs Fenster</span>
      </a>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="head">
      <p class="eyebrow">Aus unserer Arbeit</p>
      <h2>Mit einem einzelnen Regal sind Sie hier genauso willkommen wie mit der Planung Ihres Wohnzimmers.</h2>
    </div>
    <div class="grid g2">
      ${photo('projekt-raum', 'Vollständige Raumplanung: Gesamtansicht eines fertigen Raumes', '4/3', '<strong>Ein ganzer Raum.</strong> Möbel, Stoffe, Farben und Licht aufeinander abgestimmt, geplant und umgesetzt aus einer Hand.')}
      ${photo('projekt-moebel', 'Einzelnes Möbel an einer Wand', '4/3', '<strong>Ein einzelnes Möbel.</strong> Auch ein Sideboard oder ein Hängeschrank für eine bestimmte Wand ist bei uns ein eigenes Projekt.')}
    </div>
    <div class="actions"><a class="more" href="referenzen.html">Alle Referenzen ansehen</a></div>
  </div>
</section>

<section class="dark">
  <div class="wrap split">
    <div>
      <p class="eyebrow">Unsere Werkstätten</p>
      <h2>Geplant und gefertigt unter einem Dach.</h2>
      <p class="lead">Was wir entwerfen, setzen wir in der eigenen Schreinerei und im eigenen Nähatelier um. Wer plant, kennt deshalb auch das Material und seine Verarbeitung.</p>
      <ul class="ticks">
        <li>Möbel und Einbauten nach Maß, auch für Nischen und Dachschrägen</li>
        <li>Vorhänge, Stores, Raffrollos, Kissen und Auflagen</li>
        <li>Ergänzungen und Reparaturen an Möbeln, die Sie behalten möchten</li>
        <li>Aufmaß, Lieferung und Montage bei Ihnen zu Hause</li>
      </ul>
    </div>
    <div class="grid g2">
      ${photo('werkstatt-schreinerei', 'Schreinerei: Hände am Holz', '3/4')}
      ${photo('werkstatt-naehatelier', 'Nähatelier: Arbeit am Stoff', '3/4')}
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="head">
      <p class="eyebrow">So arbeiten wir</p>
      <h2>Von der ersten Idee bis zur Montage.</h2>
      <p>Sie können einzelne Leistungen in Anspruch nehmen oder uns mit einem umfassenden Einrichtungskonzept beauftragen.</p>
    </div>
    <ol class="mini-steps">
      <li>Beratung</li><li>Konzept</li><li>Planung</li><li>Material- und Stoffauswahl</li><li>Fertigung</li><li>Lieferung und Montage</li><li>Projektbegleitung</li>
    </ol>
    <div class="actions"><a class="more" href="arbeitsweise.html">Die sieben Schritte im Detail</a></div>
  </div>
</section>

<section class="sand">
  <div class="wrap split">
    ${photo('philipp-furtmann', 'Porträt Philipp Furtmann', '4/5')}
    <div>
      <p class="eyebrow">Familienbetrieb in vierter Generation</p>
      <blockquote>„Im ersten Gespräch interessiert mich, wie Sie wohnen, welche Stücke Ihnen am Herzen liegen und was Sie verändern möchten.“</blockquote>
      <p style="margin-top:1.4rem"><strong>Philipp Furtmann</strong><br>Schreiner und Möbelkaufmann · Raum-, Möbel- und Lichtplanung</p>
      <a class="more" href="ueber-uns.html">Über uns</a>
    </div>
  </div>
</section>
${cta()}`,
  },

  /* ---------- Gardinen & Stoffe ---------- */
  {
    slug: 'gardinen-stoffe.html',
    title: 'Gardinen und Vorhänge nach Maß in Wiesbaden | NB – Wohnen',
    description: 'Wählen Sie Vorhangstoffe in unserem Wiesbadener Stoffstudio. In unserem eigenen Nähatelier fertigen wir Gardinen, Vorhänge und Kissenbezüge nach Maß.',
    body: `
${hero('Stoffstudio & Nähatelier', 'Gardinen und Vorhänge nach Maß in Wiesbaden', 'Ein heller Leinenvorhang lässt das Tageslicht weich in den Raum fallen. Ein dichter Stoff gibt abends mehr Sichtschutz. In unserem Stoffstudio können Sie beides vergleichen. Wir beraten Sie bei der Auswahl und stimmen Länge, Faltenfall und Aufhängung auf Ihr Fenster ab.')}
<section style="padding-top:0">
  <div class="wrap grid g3">
    ${photo('gardinen-gesamt', 'Fertige Fensterdekoration, Gesamtansicht', '4/5')}
    ${photo('gardinen-gegenlicht', 'Derselbe Stoff im Gegenlicht', '4/5')}
    ${photo('gardinen-detail', 'Detail: Faltenfall oder Aufhängung', '4/5')}
  </div>
</section>
<section class="sand">
  <div class="wrap split top">
    <div>
      <h2>Stoffe im Original ansehen</h2>
      <p>Im Stoffstudio können Sie Stoffe unmittelbar erleben, ihre Oberflächen fühlen und Farben, Muster sowie Transparenz vergleichen. Wir berücksichtigen dabei die gestalterische Wirkung ebenso wie Lichtdurchlässigkeit, Sichtschutz und Pflege.</p>
      <p>Bei uns finden Sie unter anderem Kollektionen von:</p>
    </div>
    ${brandList(['Stoffe und textile Gestaltung'])}
  </div>
</section>
<section>
  <div class="wrap split">
    ${photo('naehatelier', 'Einblick ins Nähatelier: Arbeit an einem Vorhang', '4/3')}
    <div>
      <h2>Anfertigung im eigenen Nähatelier</h2>
      <p>In unserem eigenen Nähatelier entstehen Gardinen, Vorhänge, Faltrollos und Kissenbezüge nach Maß. Auch wenn Sie nur für ein einzelnes Fenster einen Vorhang oder für Ihre Sitzbank eine passende Auflage suchen, sind Sie bei uns willkommen.</p>
      <ul class="ticks">
        <li>Vorhänge und Stores</li>
        <li>Raffrollos und Faltrollos</li>
        <li>Kissen, Kissenbezüge und Outdoorkissen</li>
        <li>Sitzbank- und Polsterauflagen nach Maß</li>
        <li>Plaids und individuelle textile Dekorationen</li>
      </ul>
    </div>
  </div>
</section>
<section class="sand">
  <div class="wrap split rev">
    ${photo('schiene-detail', 'Deckenschiene oder Vorhangstange im Detail', '4/3')}
    <div>
      <h2>Die passende Stange oder Schiene</h2>
      <p>Eine schmale Deckenschiene lässt den Stoff in den Vordergrund treten. Eine sichtbare Vorhangstange kann selbst Teil der Gestaltung sein. Wir zeigen Ihnen passende Systeme und planen die Aufhängung zusammen mit dem Vorhang, auch für Erker und zur Deckenmontage.</p>
      ${brandList(['Gardinenschienen, Gardinenstangen und Sonnenschutz'])}
    </div>
  </div>
</section>
<section>
  <div class="wrap grid g2">
    <div>
      <h2>Vom Aufmaß bis zur Montage</h2>
      <p>Wenn Sie möchten, nehmen wir bei Ihnen zu Hause Maß, beraten Sie zur passenden Stange oder Schiene und montieren die fertige Fensterdekoration.</p>
    </div>
    <div>
      <h2>Gardinenreinigung</h2>
      <p>Auch wenn Ihre vorhandenen Gardinen gereinigt werden sollen, können Sie sich an uns wenden. Wir besprechen mit Ihnen, welche Arbeiten wir für Sie übernehmen.</p>
    </div>
  </div>
</section>
${cta('Welcher Stoff passt zu Ihrem Fenster?')}`,
  },

  /* ---------- Sicht- & Sonnenschutz ---------- */
  {
    slug: 'sicht-sonnenschutz.html',
    title: 'Plissee, Faltrollo und Sonnenschutz nach Maß in Wiesbaden | NB – Wohnen',
    description: 'Sicht- und Sonnenschutz für innen: Plissees, Faltrollos, Flächenvorhänge und Wood & Washi. Beratung, Aufmaß und Montage aus Wiesbaden.',
    body: `
${hero('Sicht- & Sonnenschutz', 'Licht im Raum, Ruhe am Fenster', 'Sie möchten tagsüber Licht im Raum haben und sich am Fenster trotzdem vor Einblicken schützen? Wir beraten Sie zu Plissees, Faltrollos und den Systemen von Wood & Washi. Gemeinsam schauen wir, was zu Ihrem Fenster passt und wie Sie den Raum nutzen.')}
<section style="padding-top:0">
  <div class="wrap split">
    ${photo('sonnenschutz-raum', 'Fenster mit Plissee oder Wood & Washi im Raum', '4/3')}
    <div>
      <h2>Lösungen für Ihre Fenster</h2>
      <ul class="ticks">
        <li>Plissees nach Maß</li>
        <li>Rollos, Raffrollos und Faltrollos</li>
        <li>Flächenvorhänge</li>
        <li>Wood & Washi</li>
        <li>Vorhangschienen und Vorhangstangen</li>
      </ul>
      <p>Die Auswahl richtet sich nach der Fenstersituation, der gewünschten Bedienung und Ihren Anforderungen an Licht und Privatsphäre.</p>
    </div>
  </div>
</section>
<section class="sand">
  <div class="wrap split top">
    <div>
      <h2>Wir messen aus und montieren</h2>
      <p>Sie müssen nichts selbst ausmessen und später niemanden für die Montage suchen. Wenn Sie möchten, nehmen wir bei Ihnen zu Hause Maß und bauen den fertigen Sicht- oder Sonnenschutz ein.</p>
      <p>Soll ein Vorhang dazukommen, planen wir beides zusammen. <a href="gardinen-stoffe.html">Zu Gardinen & Stoffen</a></p>
    </div>
    ${brandList(['Gardinenschienen, Gardinenstangen und Sonnenschutz'])}
  </div>
</section>
${cta('Um welches Fenster geht es?')}`,
  },

  /* ---------- Möbel & Raumplanung ---------- */
  {
    slug: 'moebel-raumplanung.html',
    title: 'Möbel nach Maß und Raumplanung in Wiesbaden | NB – Wohnen',
    description: 'Einbauschränke, Sideboards und Esstische aus der eigenen Schreinerei in Wiesbaden. Dazu Raumplanung mit fotorealistischer Visualisierung und Lichtplanung.',
    body: `
${hero('Möbel & Raumplanung', 'Möbel nach Maß aus der eigenen Schreinerei', 'Ein Schrank unter der Dachschräge, ein frei schwebendes Sideboard oder ein neuer Essplatz: Wir planen Möbel passend zu Ihrem Raum und fertigen sie in unserer eigenen Schreinerei. Bei der Raumplanung beziehen wir die Stücke ein, die Sie behalten möchten.')}
<section style="padding-top:0">
  <div class="wrap grid g2">
    ${photo('moebel-einbau', 'Einbauschrank oder Möbel für Dachschräge', '4/3')}
    ${photo('moebel-detail', 'Detail: Holzoberfläche, Kante oder Griff', '4/3')}
  </div>
</section>
<section style="padding-top:0">
  <div class="wrap">
    <div class="head">
      <p class="eyebrow">Aus unserer Schreinerei</p>
      <h2>Einige Möbel und Räume, die wir gebaut haben</h2>
    </div>
    <div class="grid g3">
      ${photo('galerie-kueche-balken', 'Küche', '4/3')}
      ${photo('galerie-buecherwand', 'Bücherwand', '4/3')}
      ${photo('galerie-arbeitsplatz', 'Arbeitsplatz', '4/3')}
      ${photo('galerie-sekretaer', 'Sekretär', '4/3')}
      ${photo('galerie-kueche-hell', 'Küche', '4/3')}
      ${photo('galerie-regaltisch', 'Schreibtisch mit Regal', '4/3')}
    </div>
  </div>
</section>
<section class="sand">
  <div class="wrap grid g2">
    <div>
      <h2>Eigene Schreinerei</h2>
      <p>In unserer Schreinerei entstehen Möbel und Einbauten nach Maß. So lassen sich auch besondere Raumverhältnisse und individuelle Anforderungen berücksichtigen.</p>
      <ul class="ticks">
        <li>Einbauschränke und Stauraumlösungen</li>
        <li>Regale und Sideboards</li>
        <li>Garderoben und Ankleiden</li>
        <li>Möbel für Dachschrägen und Nischen</li>
        <li>Individuell angefertigte Esstische und Einzelmöbel</li>
        <li>Besondere Einbauten und Sonderlösungen</li>
      </ul>
    </div>
    <div>
      <h2>Ausgewählte Möbel</h2>
      <p>Ergänzend zur eigenen Fertigung beraten wir Sie bei der Auswahl von Sofas, Sesseln, Ess- und Beistelltischen sowie Stühlen ausgewählter Hersteller. Diese stimmen wir auf Ihre Räume und das gesamte Einrichtungskonzept ab.</p>
      ${brandList(['Möbel und Einrichtung'])}
    </div>
  </div>
</section>
<section>
  <div class="wrap split">
    <div>
      <p class="eyebrow">Raumplanung</p>
      <h2>Ideen sichtbar machen, bevor gebaut wird</h2>
      <p>Aus Ihren Wünschen entwickeln wir ein Einrichtungskonzept, in dem Möbel, Stoffe, Farben, Oberflächen und Beleuchtung aufeinander abgestimmt sind. Je nach Projekt reichen die Darstellungen von ersten Skizzen bis zu fotorealistischen Visualisierungen.</p>
      <p>Wir planen für:</p>
      <ul class="ticks cols2">
        <li>Wohnzimmer und Essbereiche</li>
        <li>Schlafzimmer</li>
        <li>Arbeitszimmer</li>
        <li>Kinder- und Jugendzimmer</li>
        <li>Flure, Garderoben, Ankleiden</li>
        <li>Küchen und Bäder</li>
      </ul>
    </div>
    ${photo('visualisierung', 'Fotorealistische Visualisierung eines geplanten Raumes', '4/3')}
  </div>
</section>
<section class="dark">
  <div class="wrap split rev">
    ${photo('lichtplanung', 'Pendelleuchte über dem Esstisch oder Licht am Lesesessel', '4/3')}
    <div>
      <p class="eyebrow">Lichtplanung</p>
      <h2>Licht dort, wo Sie es brauchen</h2>
      <p>Ob am Esstisch, am Lesesessel oder vor einem Regal: Wir planen die Beleuchtung danach, wie Sie Ihren Raum nutzen und welche Stimmung Sie sich wünschen. Dafür arbeiten wir unter anderem mit den Leuchten und Lichtsystemen von Buschfeld und Mawa.</p>
      <ul class="ticks">
        <li>Lichtsysteme</li><li>Einzelleuchten und Pendelleuchten</li><li>Einbaustrahler</li>
      </ul>
    </div>
  </div>
</section>
<section>
  <div class="wrap grid g2">
    <div>
      <h2>Wand und Boden</h2>
      <p>Passende Tapeten, abgestimmte Wandfarben und Teppiche nach Maß ergänzen das Einrichtungskonzept. Wir betrachten sie im Zusammenspiel mit Möbeln, Textilien und Beleuchtung.</p>
    </div>
    ${brandList(['Tapeten und Wandbeläge', 'Bodenbeläge und Teppichböden'])}
  </div>
</section>
${cta('Welcher Raum soll sich verändern?')}`,
  },

  /* ---------- Reparaturen & Sonderanfertigungen ---------- */
  {
    slug: 'reparaturen-sonderanfertigungen.html',
    title: 'Möbelreparatur und Sonderanfertigungen in Wiesbaden | NB – Wohnen',
    description: 'Schreiner für kleine Reparaturen in Wiesbaden: klemmende Türen, zusätzliche Regale, Einlegeböden, Sonderanfertigungen aus Holz und Metall, Polsterarbeiten.',
    body: `
${hero('Schreinerei & Reparaturen', 'Reparaturen und Sonderanfertigungen', 'Eine Tür klemmt, für eine Nische fehlt ein passendes Regal oder Sie möchten für ein einzelnes Fenster einen Vorhang anfertigen lassen? Auch mit solchen Anliegen sind Sie bei uns willkommen.')}
<section style="padding-top:0">
  <div class="wrap split">
    <div>
      <p>In unseren Wiesbadener Werkstätten arbeiten wir mit Holz, Metall und Stoff. Wir übernehmen kleinere Reparaturen, fertigen Einzelstücke nach Maß und entwickeln Sonderlösungen, wenn etwas in Form, Material oder Funktion besondere Anforderungen stellt.</p>
      <div class="note">
        <p><strong>Sie sind sich unsicher, ob wir Ihnen helfen können?</strong> Schreiben Sie uns gern ein paar Zeilen. Wenn Sie möchten, schicken Sie ein Foto mit.</p>
      </div>
      <a class="btn" href="kontakt.html">Anliegen schildern</a>
    </div>
    ${photo('reparatur-werkbank', 'Reparatur an einem Möbelstück in der Werkstatt', '4/3')}
  </div>
</section>
<section class="sand">
  <div class="wrap split rev">
    ${photo('kuechenregal', 'Zusätzliches Regal in einer bestehenden Küche', '4/3')}
    <div>
      <p class="eyebrow">Vorhandenes ergänzen und erhalten</p>
      <h2>Was fehlt Ihnen an einem Möbel, das Sie gern behalten möchten?</h2>
      <p>Vielleicht wünschen Sie sich einen zusätzlichen Einlegeboden für Ihren Schrank oder eine Ablage aus Holz und Metall, die genau in Ihre Küche passt. Auch wenn ein Möbelstück eine Reparatur braucht, können Sie sich an uns wenden. Gemeinsam schauen wir, was sich ergänzen oder wieder instand setzen lässt.</p>
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="head"><h2>Wofür Kundinnen und Kunden zu uns kommen</h2></div>
    <div class="grid g3">
      <div><h3>Reparieren</h3><ul class="ticks"><li>Klemmende Türen und Schubladen</li><li>Scharniere, Schlösser, Beschläge</li><li>Oberflächen schleifen und neu lackieren</li></ul></div>
      <div><h3>Ergänzen</h3><ul class="ticks"><li>Zusätzliche Regale und Einlegeböden</li><li>Ablagen aus Holz und Metall</li><li>Passstücke für Nischen</li></ul></div>
      <div><h3>Aufarbeiten</h3><ul class="ticks"><li>Möbelaufarbeitung</li><li>Sessel und Sitzbänke neu beziehen</li><li>Auflagen und Kissen nach Maß</li></ul></div>
    </div>
  </div>
</section>
<section class="dark">
  <div class="wrap split">
    ${photo('beispiel-treppe', 'Holzstufen einer Treppe', '4/3', 'Im Bild: Holzstufen an einer bestehenden Treppe. Ein Foto des Tors folgt.')}
    <div>
      <p class="eyebrow">Ein Beispiel</p>
      <h2>Das kleine Massivholztor</h2>
      <p class="lead">Das Holz haben wir geschliffen und neu lackiert, die vorhandenen Scharniere aufgearbeitet und das Schloss wieder gängig gemacht.</p>
      <p>An so einem Detail zeigt sich, wie wir auch kleine Aufträge behandeln.</p>
    </div>
  </div>
</section>
${cta('Was soll repariert oder ergänzt werden?')}`,
  },

  /* ---------- Arbeitsweise ---------- */
  {
    slug: 'arbeitsweise.html',
    title: 'So arbeiten wir: Einrichten aus einer Hand | NB – Wohnen Wiesbaden',
    description: 'Von der Beratung über Konzept, Planung und Stoffauswahl bis zu Fertigung, Montage und Projektbegleitung: so entsteht Ihre Einrichtung bei NB – Wohnen.',
    body: `
${hero('So arbeiten wir', 'Einrichten aus einer Hand', 'Ob ein einzelnes Möbelstück, eine neue Fensterdekoration oder ein vollständiges Raumkonzept: Wir begleiten Sie von der ersten Idee bis zur Umsetzung. Dabei verbinden wir Raum- und Möbelplanung mit unserer eigenen Schreinerei, unserem Stoffstudio und unserem eigenen Nähatelier.')}
<section style="padding-top:0">
  <div class="wrap">
    <ol class="steps">
      <li><div><h3>Beratung: Ihre Wünsche kennenlernen</h3><p>Wir nehmen uns Zeit für Ihre Vorstellungen und die Anforderungen Ihrer Räume. Gemeinsam besprechen wir, was Sie verändern möchten, welche Funktionen Ihnen wichtig sind und welche gestalterischen Möglichkeiten zu Ihnen passen.</p><p>Dabei berücksichtigen wir auch vorhandene Möbel und persönliche Lieblingsstücke.</p></div></li>
      <li><div><h3>Konzept: ein stimmiges Gesamtbild entwickeln</h3><p>Aus Ihren Wünschen entwickeln wir ein individuelles Einrichtungskonzept. Möbel, Stoffe, Farben, Oberflächen und Beleuchtung werden aufeinander abgestimmt.</p><p>Dabei kann es um einen einzelnen Bereich oder um die Gestaltung mehrerer Räume gehen.</p></div></li>
      <li><div><h3>Planung: Ideen sichtbar und umsetzbar machen</h3><p>Wir nehmen die erforderlichen Maße auf und konkretisieren die Entwürfe. Je nach Projekt reichen die Darstellungen von ersten Skizzen bis zu fotorealistischen Visualisierungen.</p><p>Maße, Materialien, Funktionen und Details stimmen wir gemeinsam mit Ihnen ab.</p></div></li>
      <li><div><h3>Material- und Stoffauswahl: passend zu Ihrem Zuhause</h3><p>In unserem Stoffstudio können Sie Stoffe unmittelbar erleben, ihre Oberflächen fühlen und Farben, Muster sowie Transparenz vergleichen. Wir beraten Sie bei der Auswahl für Vorhänge, Stores, Polsterungen und Wohnaccessoires.</p><p>Auch passende Vorhangschienen, Stangen sowie Sicht- und Sonnenschutzlösungen beziehen wir in die Planung ein.</p></div></li>
      <li><div><h3>Fertigung: in unseren eigenen Werkstätten</h3><p>In unserer Schreinerei entstehen Möbel und Einbauten nach Maß. In unserem Nähatelier fertigen wir Vorhänge und Stores, Raffrollos, Kissen, Plaids und weitere textile Dekorationen passend zu Ihren Räumen.</p><p>Planung und Verarbeitung werden aufeinander abgestimmt, von den Maßen und Materialien bis zu den Ausführungsdetails.</p></div></li>
      <li><div><h3>Lieferung und Montage: die Planung wird Wirklichkeit</h3><p>Wir liefern die ausgewählten und angefertigten Einrichtungen und übernehmen die fachgerechte Montage. Dazu gehören der Einbau der Möbel, die Montage der Vorhangsysteme sowie das Aufhängen und Dekorieren der Textilien.</p></div></li>
      <li><div><h3>Projektbegleitung: die Umsetzung koordinieren</h3><p>Auf Wunsch koordinieren wir die beteiligten Handwerker und stimmen die einzelnen Arbeitsschritte miteinander ab. Sie haben einen persönlichen Ansprechpartner, der die Planung kennt, den Überblick behält und Sie während der Umsetzung begleitet.</p></div></li>
    </ol>
  </div>
</section>
<section class="sand">
  <div class="wrap">
    <div class="head">
      <p class="eyebrow">Unsere Leistungen im Überblick</p>
      <h2>Einzelne Leistung oder ganzes Konzept</h2>
      <p>Den Umfang unserer Planung, Fertigung, Montage und Koordination stimmen wir gemeinsam mit Ihnen ab.</p>
    </div>
    <div class="grid g3">
      <div><h3>Raumplanung und Einrichtung</h3><p>Für Wohn- und Essbereiche, Schlaf-, Arbeits- und Kinderzimmer, Flure, Ankleiden, Küchen und Bäder. Vorhandenes beziehen wir ein.</p><a class="more" href="moebel-raumplanung.html">Raumplanung</a></div>
      <div><h3>Schreinerei und Möbel nach Maß</h3><p>Einbauschränke, Regale, Sideboards, Garderoben, Möbel für Dachschrägen und Nischen, Einzelmöbel.</p><a class="more" href="moebel-raumplanung.html">Möbel nach Maß</a></div>
      <div><h3>Stoffstudio und Nähatelier</h3><p>Vorhänge und Stores, Polsterbezüge, Kissen, Plaids. Faltenwurf, Länge und Details stimmen wir auf Stoff und Raum ab.</p><a class="more" href="gardinen-stoffe.html">Gardinen & Stoffe</a></div>
      <div><h3>Vorhangsysteme, Sicht- und Sonnenschutz</h3><p>Schienen und Stangen, Plissees, Rollos, Raffrollos und Flächenvorhänge.</p><a class="more" href="sicht-sonnenschutz.html">Sicht- & Sonnenschutz</a></div>
      <div><h3>Licht und Wand</h3><p>Lichtsysteme, Einzel- und Pendelleuchten, Einbaustrahler sowie Tapeten und abgestimmte Wandfarben.</p><a class="more" href="moebel-raumplanung.html">Lichtplanung</a></div>
      <div><h3>Reparaturen und Ergänzungen</h3><p>Kleinere Reparaturen, zusätzliche Regale und Einlegeböden, Aufarbeitung vorhandener Möbel.</p><a class="more" href="reparaturen-sonderanfertigungen.html">Reparaturen</a></div>
    </div>
  </div>
</section>
${cta()}`,
  },

  /* ---------- Referenzen ---------- */
  {
    slug: 'referenzen.html',
    title: 'Referenzen: Küchen, Einbauten, Vorhänge | NB – Wohnen Wiesbaden',
    description: 'Ausgewählte Projekte von NB Wohnen in Wiesbaden: Küchen, Einbauschränke, Arbeitsplätze, Vorhänge und Einzelmöbel aus eigener Schreinerei und eigenem Nähatelier.',
    body: `
${hero('Referenzen', 'Projekte, die wir umgesetzt haben', 'Vom einzelnen Möbel bis zum ganzen Haus: eine Auswahl aus unserer Arbeit, nach Projekten geordnet.')}
${referenzen.map(referenzProjekt).join('')}
${cta('Woran dürfen wir für Sie arbeiten?')}`,
  },

  /* ---------- Über uns ---------- */
  {
    slug: 'ueber-uns.html',
    title: 'Über uns: Familienbetrieb in vierter Generation | NB – Wohnen Wiesbaden',
    description: 'Philipp Furtmann, Schreiner und Möbelkaufmann, führt NB – Wohnen in Wiesbaden seit 2000 in vierter Generation. Unsere Hersteller und Partner im Überblick.',
    body: `
<section class="hero">
  <div class="wrap">
    <div>
      <p class="eyebrow">Über uns</p>
      <h1>Tradition heißt für uns nicht Stillstand.</h1>
      <p class="lead">Mein Name ist Philipp Furtmann. Seit dem Jahr 2000 führe ich das Familienunternehmen als Urenkel des Firmengründers in vierter Generation.</p>
      <p><strong>Philipp Furtmann</strong><br>Schreiner und Möbelkaufmann · Raum-, Möbel- und Lichtplanung</p>
    </div>
    ${photo('philipp-furtmann', 'Porträt Philipp Furtmann', '4/5')}
  </div>
</section>
<section class="sand">
  <div class="wrap split top">
    <div>
      <p>Wenn ein Unternehmen über vier Generationen besteht, spricht man von Konstanz. Für uns bedeutet diese lange Tradition stetige Weiterentwicklung, verbunden mit dem Anspruch, handwerkliche Qualität mit modernen Ideen und zeitgemäßer Planung zu verbinden.</p>
      <p>Als Schreiner und Möbelkaufmann verbinde ich handwerkliches Wissen mit kreativer Raum- und Möbelplanung. Mein Ziel ist es, individuelle Wohnkonzepte zu entwickeln, die Funktionalität, Design und Persönlichkeit harmonisch miteinander vereinen.</p>
    </div>
    <div>
      <p>Besonders wichtig sind mir durchdachte Raumlösungen und individuelle Lichtkonzepte, die Atmosphäre schaffen und Räume optimal zur Wirkung bringen. Mithilfe fotorealistischer Visualisierungen erhalten meine Kundinnen und Kunden bereits in der Planungsphase einen realistischen Eindruck ihres zukünftigen Zuhauses.</p>
      <p>Von der ersten Idee bis zur finalen Umsetzung begleite ich jedes Projekt persönlich. Die vollständige Planung sowie die Fertigung in unserer eigenen Schreinerei ermöglichen individuelle Lösungen mit höchster Qualität und Liebe zum Detail.</p>
      <p>Die Verbindung aus Tradition, Handwerk und moderner Planung macht jedes Projekt für mich zu etwas Besonderem.</p>
    </div>
  </div>
</section>
<section class="dark">
  <div class="wrap split">
    <div>
      <p class="eyebrow">Die Menschen dahinter</p>
      <h2>Schreinerei und Nähatelier</h2>
      <p class="lead">Hinter unseren Lösungen stehen Menschen mit Erfahrung und handwerklichem Können. Sie kennen die Materialien, mit denen wir planen, weil sie täglich damit arbeiten.</p>
    </div>
    <div class="grid g2">
      ${photo('team-schreinerei', 'Team in der Schreinerei bei der Arbeit', '3/4')}
      ${photo('team-naehatelier', 'Team im Nähatelier bei der Arbeit', '3/4')}
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="head">
      <p class="eyebrow">Unsere Hersteller und Partner</p>
      <h2>Mit diesen Häusern arbeiten wir zusammen</h2>
    </div>
    ${brandList(Object.keys(brands))}
  </div>
</section>
${cta()}`,
  },

  /* ---------- Kontakt ---------- */
  {
    slug: 'kontakt.html',
    title: 'Kontakt und Anfahrt | NB – Wohnen Wiesbaden',
    description: 'NB Wohnen GmbH, Kaiser-Friedrich-Ring 4, 65185 Wiesbaden. Telefon 0611 300269. Schildern Sie uns Ihr Anliegen, gern mit Foto.',
    body: `
${hero('Kontakt', 'Wie können wir Ihnen helfen?', 'Sie sind sich unsicher, ob wir bei Ihrer Reparatur oder Ihrer Idee helfen können? Schreiben Sie uns ein paar Zeilen. Wenn Sie möchten, schicken Sie uns ein Foto dazu. So können wir uns ein erstes Bild machen und mit Ihnen besprechen, was möglich ist.')}
<section style="padding-top:0">
  <div class="wrap split top">
    <form id="anfrage" action="kontakt.php" method="post" enctype="multipart/form-data">
      <label>Ihr Anliegen
        <textarea name="nachricht" required maxlength="5000" placeholder="Zum Beispiel: In meiner Küche fehlt ein Regal neben dem Fenster …"></textarea>
      </label>
      <label>Name <input name="name" required maxlength="120" autocomplete="name"></label>
      <label>E-Mail <input name="email" type="email" required autocomplete="email"></label>
      <label>Telefon (optional) <input name="telefon" type="tel" maxlength="60" autocomplete="tel"></label>
      <label>Fotos (optional, bis zu 3)
        <input name="fotos[]" type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" multiple>
      </label>
      <p class="hp" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></p>
      <label class="check"><input type="checkbox" name="einwilligung" value="1" required>
        <span>Ich bin einverstanden, dass meine Angaben zur Beantwortung meiner Anfrage verarbeitet werden. Hinweise dazu stehen im <a href="datenschutz.html">Datenschutz</a>.</span>
      </label>
      <div><button class="btn" type="submit">Nachricht senden</button></div>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>
    <div class="facts">
      <div><h3>Telefon</h3><p><a class="big-link" href="tel:+49611300269">0611 300269</a></p></div>
      <div><h3>E-Mail</h3><p><a class="big-link" href="mailto:info@nb-wohnen.de">info@nb-wohnen.de</a></p></div>
      <div><h3>Adresse</h3><address>NB Wohnen GmbH<br>Kaiser-Friedrich-Ring 4<br>65185 Wiesbaden</address>
        <p><a href="https://www.google.com/maps/search/?api=1&query=Kaiser-Friedrich-Ring+4+65185+Wiesbaden" rel="noopener">Route in Google Maps öffnen</a></p></div>
      <div><h3>Öffnungszeiten</h3><p>Die aktuellen Öffnungszeiten nennen wir Ihnen gern am Telefon.</p></div>
      <div><h3>Fax</h3><p>0611 304208</p></div>
    </div>
  </div>
</section>
<section class="sand">
  <div class="wrap grid g2">
    <div><h2>Einfach vorbeikommen</h2><p>Mit einer kleinen Frage oder zur Stoffauswahl sind Sie im Geschäft am Kaiser-Friedrich-Ring willkommen.</p></div>
    <div><h2>Wann ein Termin sinnvoll ist</h2><p>Für eine Raum-, Möbel- oder Lichtplanung nehmen wir uns Zeit. Dafür vereinbaren wir am besten einen Beratungstermin, auf Wunsch bei Ihnen zu Hause. Ein Foto und ein paar Worte zu Ihrem Wunsch helfen uns, Ihre Frage einzuordnen und den nächsten Schritt mit Ihnen zu besprechen.</p></div>
  </div>
</section>`,
  },

  /* ---------- Rechtliches ---------- */
  {
    slug: 'kontakt-danke.html',
    title: 'Vielen Dank | NB – Wohnen',
    description: 'Ihre Nachricht ist bei uns angekommen.',
    noindex: true,
    body: `
<section><div class="wrap prose">
  <p class="eyebrow">Kontakt</p>
  <h1>Vielen Dank.</h1>
  <p class="lead">Ihre Nachricht ist bei uns angekommen. Wir melden uns bei Ihnen.</p>
  <a class="btn ghost" href="index.html">Zur Startseite</a>
</div></section>`,
  },
  {
    slug: 'impressum.html',
    title: 'Impressum | NB – Wohnen',
    description: 'Impressum der NB Wohnen GmbH, Wiesbaden.',
    noindex: true,
    body: `
<section><div class="wrap prose">
  <h1>Impressum</h1>
  <p><strong>NB Wohnen GmbH</strong><br>Einrichtungshaus · Innenausbau<br>Kaiser-Friedrich-Ring 4<br>65185 Wiesbaden</p>
  <p>Telefon: 0611 300269<br>Fax: 0611 304208<br>E-Mail: <a href="mailto:info@nb-wohnen.de">info@nb-wohnen.de</a></p>
  <h2>Vertretungsberechtigte Geschäftsführer</h2>
  <p>Philipp Furtmann, Jennifer Serio</p>
  <h2>Registereintrag</h2>
  <p>Amtsgericht Wiesbaden, Handelsregister B 3445</p>
  <h2>Umsatzsteuer-Identifikationsnummer</h2>
  <p>DE 811 24 1853</p>
</div></section>`,
  },
  {
    slug: 'datenschutz.html',
    title: 'Datenschutz | NB – Wohnen',
    description: 'Datenschutzhinweise der NB Wohnen GmbH, Wiesbaden.',
    noindex: true,
    body: `
<section><div class="wrap prose">
  <h1>Datenschutz</h1>
  <div class="note"><p><strong>Entwurf.</strong> Dieser Text ist ein Platzhalter und muss vor der Veröffentlichung rechtlich geprüft und um die Angaben zum Hosting ergänzt werden.</p></div>
  <h2>Verantwortlicher</h2>
  <p>NB Wohnen GmbH, Kaiser-Friedrich-Ring 4, 65185 Wiesbaden, <a href="mailto:info@nb-wohnen.de">info@nb-wohnen.de</a></p>
  <h2>Was diese Website technisch tut</h2>
  <p>Diese Website setzt keine Cookies, verwendet keine Analyse- oder Trackingdienste und lädt keine Schriften oder Skripte von Dritten. Schriften und Bilder werden vom eigenen Server ausgeliefert.</p>
  <h2>Kontaktformular</h2>
  <p>Wenn Sie das Kontaktformular absenden, werden Ihr Name, Ihre E-Mail-Adresse, optional Ihre Telefonnummer, Ihre Nachricht und die angehängten Fotos per E-Mail an info@nb-wohnen.de übermittelt. Wir verwenden diese Angaben ausschließlich, um Ihre Anfrage zu beantworten. Auf dem Webserver werden sie nicht gespeichert.</p>
</div></section>`,
  },
];
