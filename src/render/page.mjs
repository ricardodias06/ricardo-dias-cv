// Gera o HTML completo da página a partir de src/cv.mjs.
import { esc, ext, chips, host } from './util.mjs';
import { icons } from './icons.mjs';
import { heroTopology, gnsDiagram } from './topology.mjs';

const skillTag = { switching: 'L2', routing: 'L3', seguranca: 'SEC', ferramentas: 'OPS', dev: 'DEV' };
const hopKind = { edu: 'Formação', work: 'Experiência', vol: 'Voluntariado', next: 'Próximo salto' };

const handle = (url) => host(url).split('/').pop();

const secHead =(s, intro = '') => `
  <header class="sec-head">
    <p class="cli" aria-hidden="true"><span class="prompt">R1#</span> ${esc(s.cli)}</p>
    <h2>${esc(s.label)}</h2>
    ${intro ? `<p class="sec-intro">${intro}</p>` : ''}
  </header>`;

function head(cv) {
  const title = `${cv.person.name} — ${cv.person.focus}`;
  const desc = `${cv.person.role} (${cv.person.focus}) na UMAIA. ${cv.person.availability}.`;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: cv.person.name,
    jobTitle: cv.person.role,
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
  <meta name="theme-color" content="#f4f7fb" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#07111f" media="(prefers-color-scheme: dark)">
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
  <link rel="preload" href="/fonts/plex-mono-400.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
  <script defer src="/site.js"></script>
</head>`;
}

function nav(cv) {
  return `<header class="nav">
  <div class="wrap nav-in">
    <a class="brand" href="#top" aria-label="Início"><span class="brand-badge">RD</span><span class="brand-name">${esc(cv.person.name)}</span></a>
    <nav aria-label="Secções">
      <ul>${cv.sections.map((s) => `<li><a href="#${s.id}" data-target="${s.id}"><span class="dot" aria-hidden="true"></span>${esc(s.label)}</a></li>`).join('')}</ul>
    </nav>
  </div>
</header>`;
}

function hero(cv) {
  const p = cv.person;
  return `<section class="hero" id="top">
  <div class="wrap hero-in">
    <div class="hero-text">
      <p class="cli" aria-hidden="true"><span class="prompt">R1#</span> show hostname<span class="caret"></span></p>
      <h1>${esc(p.name)}</h1>
      <p class="role">${esc(p.role)} · <strong>${esc(p.focus)}</strong> · ${esc(p.school)}</p>
      <p class="status"><span class="led-dot" aria-hidden="true"></span>${esc(p.availability)}</p>
      <p class="tagline">${esc(p.tagline)}</p>
      <p class="print-contact">
        <span>${esc(cv.links.email)}</span><span class="pc-phone" data-phone></span><span>${esc(host(cv.links.linkedin))}</span><span>${esc(host(cv.links.github))}</span>
      </p>
      <div class="actions">
        <a class="btn primary" href="${cv.links.pdf}" download>${icons.download}Descarregar CV (PDF)</a>
        <a class="btn" href="mailto:${esc(cv.links.email)}">${icons.mail}Contactar</a>
        ${ext(cv.links.linkedin, `${icons.linkedin}<span class="sr-only">LinkedIn</span>`, 'btn icon-btn')}
        ${ext(cv.links.github, `${icons.github}<span class="sr-only">GitHub</span>`, 'btn icon-btn')}
      </div>
    </div>
    <div class="hero-map">
      <div class="map-card">
        <div class="map-head"><span>topologia.gns3</span><span class="hint">clica num nó para navegar</span></div>
        ${heroTopology(cv)}
      </div>
    </div>
  </div>
</section>`;
}

function about(cv, s) {
  return `<section class="sec" id="${s.id}">
  <div class="wrap">
    ${secHead(s)}
    <div class="about-grid">
      <p class="about">${esc(cv.about)}</p>
      <dl class="facts">
        ${cv.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('')}
      </dl>
    </div>
  </div>
</section>`;
}

function skills(cv, s) {
  const card = (g) => `<article class="card skill-card${g.secondary ? ' secondary' : ''}">
      <header><span class="layer">${skillTag[g.id] ?? ''}</span><h3>${esc(g.title)}</h3></header>
      <ul class="chips">${chips(g.items)}</ul>
    </article>`;
  return `<section class="sec" id="${s.id}">
  <div class="wrap">
    ${secHead(s)}
    <div class="skills-grid">${cv.skillGroups.filter((g) => !g.secondary).map(card).join('')}</div>
    ${cv.skillGroups.filter((g) => g.secondary).map(card).join('')}
    <div class="soft">
      <h3>Competências transversais</h3>
      <ul class="chips">${chips(cv.softSkills, 'chip soft-chip')}</ul>
    </div>
  </div>
</section>`;
}

function projects(cv, s) {
  const f = cv.featuredProject;
  const small = (p, cls) => `<article class="card ${cls}">
      <p class="ctx">${esc(p.context)}</p>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.desc)}</p>
      <ul class="tags">${chips(p.tags, 'tag')}</ul>
      ${p.url ? ext(p.url, `${esc(p.urlLabel ?? 'Ver projeto')}${icons.external}`, 'text-link') : ''}
    </article>`;
  return `<section class="sec" id="${s.id}">
  <div class="wrap">
    ${secHead(s)}
    <article class="card featured">
      <div class="feat-text">
        <p class="kicker">Projeto em destaque</p>
        <h3>${esc(f.name)}</h3>
        <p class="ctx">${esc(f.context)}</p>
        <p>${esc(f.desc)}</p>
        <ul class="checks">${f.items.map((i) => `<li>${icons.check}<span>${esc(i)}</span></li>`).join('')}</ul>
        ${ext(f.url, `${esc(f.urlLabel)}${icons.external}`, 'btn')}
      </div>
      <figure class="feat-fig">
        ${gnsDiagram()}
        <figcaption>Esquema simplificado da rede do projeto</figcaption>
      </figure>
    </article>
    <div class="labs">${cv.projects.map((p) => small(p, 'proj lab')).join('')}</div>
    <h3 class="sub">Também desenvolvo software</h3>
    <div class="dev-grid">${cv.devProjects.map((p) => small(p, 'proj dev')).join('')}</div>
  </div>
</section>`;
}

function path(cv, s) {
  const hop = (h, i) => {
    const next = h.kind === 'next';
    return `<li class="hop hop--${h.kind}">
      <span class="hop-n" aria-hidden="true">${next ? '*' : i + 1}</span>
      <div class="hop-body">
        <p class="hop-when"><span>${esc(h.when)}</span><span class="badge">${hopKind[h.kind]}</span></p>
        <h3>${esc(h.title)}</h3>
        <p class="hop-org">${esc(h.org)}</p>
        ${h.desc ? `<p class="hop-desc">${esc(h.desc)}</p>` : ''}
        ${next ? `<a class="text-link" href="#contacto">Falar comigo${icons.arrow}</a>` : ''}
      </div>
    </li>`;
  };
  return `<section class="sec" id="${s.id}">
  <div class="wrap">
    ${secHead(s)}
    <div class="card trace">
      <p class="trace-cmd" aria-hidden="true">traceroute to estagio-curricular (fev 2027), 30 hops max</p>
      <ol class="hops">${cv.path.map(hop).join('')}</ol>
    </div>
  </div>
</section>`;
}

function contact(cv, s) {
  const rows = [
    { id: cv.links.email, href: `mailto:${cv.links.email}`, ifc: 'Gi0/1', plat: 'Email', icon: icons.mail, external: false },
    { id: handle(cv.links.linkedin), href: cv.links.linkedin, ifc: 'Gi0/2', plat: 'LinkedIn', icon: icons.linkedin, external: true },
    { id: handle(cv.links.github), href: cv.links.github, ifc: 'Gi0/3', plat: 'GitHub', icon: icons.github, external: true },
  ];
  const row = (r) => {
    const inner = `<span class="nb-id">${r.icon}<span>${esc(r.id)}</span></span><span class="nb-if">${r.ifc}</span><span class="nb-plat">${r.plat}</span>`;
    return r.external ? ext(r.href, inner, 'nb-row') : `<a class="nb-row" href="${esc(r.href)}">${inner}</a>`;
  };
  return `<section class="sec" id="${s.id}">
  <div class="wrap">
    ${secHead(s)}
    <div class="card contact">
      <div class="contact-text">
        <h3>Vamos falar?</h3>
        <p>${esc(cv.person.pitch)}</p>
        <div class="actions">
          <a class="btn primary" href="mailto:${esc(cv.links.email)}">${icons.mail}Enviar email</a>
          <a class="btn" href="${cv.links.pdf}" download>${icons.download}CV em PDF</a>
        </div>
      </div>
      <div class="neighbors" role="list">
        <div class="nb-head" aria-hidden="true"><span>Device ID</span><span>Interface</span><span>Plataforma</span></div>
        ${rows.map(row).map((r) => `<div role="listitem">${r}</div>`).join('')}
      </div>
    </div>
  </div>
</section>`;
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
${about(cv, by.sobre)}
${skills(cv, by.competencias)}
${projects(cv, by.projetos)}
${path(cv, by.percurso)}
${contact(cv, by.contacto)}
</main>
<footer class="footer">
  <div class="wrap footer-in">
    <span>© ${new Date().getFullYear()} ${esc(cv.person.name)}</span>
    <span class="mono">última atualização: ${esc(cv.updated)}</span>
  </div>
</footer>
</body>
</html>
`;
}
