// Gera o HTML completo da página a partir de src/cv.mjs.
import { esc, ext, host } from './util.mjs';
import { icons } from './icons.mjs';
import { heroTopology, gnsDiagram } from './topology.mjs';

const handle = (url) => host(url).split('/').pop();
const sentence = (items) => {
  const s = items.join(', ');
  return `${s[0].toUpperCase()}${s.slice(1)}.`;
};

const section = (s, body) => `<section class="sec" id="${s.id}">
  <div class="wrap sec-grid">
    <h2>${esc(s.label)}</h2>
    <div class="sec-body">${body}</div>
  </div>
</section>`;

function head(cv) {
  const title = `${cv.person.name}, redes e cibersegurança`;
  const desc = `${cv.person.headline} ${cv.person.availability}`;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: cv.person.name,
    jobTitle: 'Estudante de Informática',
    email: `mailto:${cv.links.email}`,
    url: cv.site,
    address: { '@type': 'PostalAddress', addressLocality: 'Matosinhos', addressCountry: 'PT' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidade da Maia' },
    sameAs: [cv.links.linkedin, cv.links.github],
  };
  return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${cv.site}/">
  <meta name="theme-color" content="#f6f8fb" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0a1420" media="(prefers-color-scheme: dark)">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="profile">
  <meta property="og:locale" content="pt_PT">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${cv.site}/">
  <meta property="og:image" content="${cv.site}/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preload" href="/fonts/plex-sans-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/plex-sans-600.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
  <script defer src="/site.js"></script>
</head>`;
}

function nav(cv) {
  return `<header class="nav">
  <div class="wrap nav-in">
    <a class="brand" href="#top">${esc(cv.person.name)}</a>
    <nav aria-label="Secções">
      <ul>${cv.sections.map((s) => `<li><a href="#${s.id}" data-target="${s.id}">${esc(s.label)}</a></li>`).join('')}</ul>
    </nav>
  </div>
</header>`;
}

function hero(cv) {
  const p = cv.person;
  const l = cv.links;
  return `<section class="hero" id="top">
  <div class="wrap hero-in">
    <div class="hero-text">
      <img class="photo" src="${p.photo}" alt="Fotografia de ${esc(p.name)}" width="480" height="480" fetchpriority="high">
      <h1>${esc(p.name)}</h1>
      <p class="headline">${esc(p.headline)}</p>
      <p class="availability"><span class="led" aria-hidden="true"></span>${esc(p.availability)}</p>
      <div class="print-contact">
        <p><span>${esc(l.email)}</span><span data-phone></span><span>${esc(p.location)}</span></p>
        <p><span>${esc(host(l.linkedin))}</span><span>${esc(host(l.github))}</span></p>
      </div>
      <div class="actions">
        <a class="btn" href="${l.pdf}" download>${icons.download}Descarregar CV</a>
        <a class="plain" href="mailto:${esc(l.email)}">Email</a>
        ${ext(l.linkedin, 'LinkedIn', 'plain')}
        ${ext(l.github, 'GitHub', 'plain')}
      </div>
    </div>
    <figure class="hero-map">
      ${heroTopology(cv)}
      <figcaption>Cada nó leva a uma secção da página.</figcaption>
    </figure>
  </div>
</section>`;
}

const about = (cv) => `
  ${cv.about.map((t) => `<p class="lead">${esc(t)}</p>`).join('')}
  <dl class="facts">
    ${cv.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('')}
  </dl>`;

const skills = (cv) => `
  <dl class="rows">
    ${cv.skills.map((g) => `<div><dt>${esc(g.title)}</dt><dd>${esc(sentence(g.items))}</dd></div>`).join('')}
  </dl>`;

function projects(cv) {
  const f = cv.featuredProject;
  const item = (p) => `<li>
      <h4>${esc(p.name)}<span class="meta">${esc(p.meta)}</span></h4>
      <p>${esc(p.desc)}${p.url ? ` ${ext(p.url, `${esc(p.urlLabel)}${icons.external}`, 'inline-link')}` : ''}</p>
    </li>`;
  return `
  <article class="featured">
    <div class="feat-text">
      <h3>${esc(f.name)}</h3>
      <p class="meta">${esc(f.meta)}</p>
      ${f.desc.map((t) => `<p>${esc(t)}</p>`).join('')}
      <p>${ext(f.url, `${esc(f.urlLabel)}${icons.external}`, 'inline-link')}</p>
    </div>
    <figure class="feat-fig">
      ${gnsDiagram()}
      <figcaption>Esquema simplificado da rede.</figcaption>
    </figure>
  </article>
  <h3 class="sub">Outros projetos</h3>
  <ul class="list">${cv.projects.map(item).join('')}</ul>`;
}

const entries = (list) => `
  <ol class="entries">
    ${list
      .map(
        (e) => `<li>
      <p class="when">${esc(e.when)}</p>
      <div>
        <h3>${esc(e.title)}</h3>
        <p class="org">${esc(e.org)}</p>
        ${e.desc ? `<p>${esc(e.desc)}</p>` : ''}
      </div>
    </li>`,
      )
      .join('')}
  </ol>`;

function contact(cv) {
  const l = cv.links;
  return `
  <p class="lead">A forma mais rápida de falar comigo é por email.</p>
  <dl class="rows contact-rows">
    <div><dt>Email</dt><dd><a href="mailto:${esc(l.email)}">${esc(l.email)}</a></dd></div>
    <div><dt>LinkedIn</dt><dd>${ext(l.linkedin, esc(`in/${handle(l.linkedin)}`))}</dd></div>
    <div><dt>GitHub</dt><dd>${ext(l.github, esc(handle(l.github)))}</dd></div>
    <div><dt>CV em PDF</dt><dd><a href="${l.pdf}" download>ricardo-dias-cv.pdf</a></dd></div>
  </dl>`;
}

export function renderPage(cv) {
  const by = Object.fromEntries(cv.sections.map((s) => [s.id, s]));
  return `<!doctype html>
<html lang="pt-PT">
${head(cv)}
<body>
<a class="skip" href="#sobre">Saltar para o conteúdo</a>
${nav(cv)}
<main>
${hero(cv)}
${section(by.sobre, about(cv))}
${section(by.competencias, skills(cv))}
${section(by.projetos, projects(cv))}
${section(by.experiencia, entries(cv.experience))}
${section(by.formacao, entries(cv.education))}
${section(by.contacto, contact(cv))}
</main>
<footer class="footer">
  <div class="wrap footer-in">
    <span>${esc(cv.person.name)}, ${new Date().getFullYear()}</span>
    <span>Atualizado em ${esc(cv.updated)}</span>
  </div>
</footer>
</body>
</html>
`;
}
