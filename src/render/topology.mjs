// SVGs: topologia interativa do topo e esquema do projeto GNS3.
import { esc } from './util.mjs';

const r1 = { x: 280, y: 210 };
const spots = [
  { x: 110, y: 62 },
  { x: 450, y: 62 },
  { x: 488, y: 210 },
  { x: 450, y: 358 },
  { x: 110, y: 358 },
  { x: 72, y: 210 },
];

// Seta com ponta, usada no ícone de router (vista de cima, estilo Cisco).
function arrow(x1, y1, x2, y2) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const dx = (x2 - x1) / len;
  const dy = (y2 - y1) / len;
  const hx = x2 - dx * 5.5;
  const hy = y2 - dy * 5.5;
  const f = (n) => n.toFixed(1);
  return `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}M${f(hx - dy * 4)} ${f(hy + dx * 4)}L${f(x2)} ${f(y2)}L${f(hx + dy * 4)} ${f(hy - dx * 4)}`;
}

function routerGlyph(cx, cy, s = 1) {
  const o = (a, b) => [cx + a * s, cy + b * s];
  const d = [
    arrow(...o(5, -5), ...o(17, -17)),
    arrow(...o(-5, 5), ...o(-17, 17)),
    arrow(...o(-17, -17), ...o(-5, -5)),
    arrow(...o(17, 17), ...o(5, 5)),
  ].join('');
  return `<path d="${d}" class="glyph"/>`;
}

export function heroTopology(cv) {
  const nodes = [
    ...cv.sections.map((s) => ({ href: `#${s.id}`, target: s.id, label: s.label, status: 'up' })),
    { href: cv.links.pdf, target: 'pdf', label: 'CV (PDF)', status: 'download', download: true },
  ];

  const links = nodes
    .map((n, i) => {
      const p = spots[i];
      const lx = r1.x + (p.x - r1.x) * 0.62;
      const ly = r1.y + (p.y - r1.y) * 0.62;
      return `<g class="link" data-target="${n.target}">
        <line x1="${r1.x}" y1="${r1.y}" x2="${p.x}" y2="${p.y}"/>
        <circle class="led" cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3.6"/>
      </g>`;
    })
    .join('');

  const nodeEls = nodes
    .map((n, i) => {
      const p = spots[i];
      const w = 138;
      const h = 50;
      const x = p.x - w / 2;
      const y = p.y - h / 2;
      return `<a class="node" href="${esc(n.href)}" data-target="${n.target}"${n.download ? ' download' : ''} aria-label="${esc(n.download ? 'Descarregar o CV em PDF' : `Ir para ${n.label}`)}">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>
        <rect class="port" x="${x + 10}" y="${y + 12}" width="26" height="26" rx="6"/>
        <path class="glyph" d="M${x + 16} ${y + 21}h14m-3.5-3.5 3.5 3.5-3.5 3.5M${x + 30} ${y + 29}h-14m3.5-3.5-3.5 3.5 3.5 3.5"/>
        <text class="if" x="${x + 46}" y="${y + 20}">Gi0/${i + 1} · ${n.status}</text>
        <text class="lbl" x="${x + 46}" y="${y + 38}">${esc(n.label)}</text>
      </a>`;
    })
    .join('');

  return `<svg class="topology" viewBox="0 0 560 420" role="group" aria-label="Mapa do site em forma de topologia de rede: clica num nó para ir à secção">
    <g class="links">${links}</g>
    <circle class="packet" r="5.5" cx="${r1.x}" cy="${r1.y}"/>
    <g class="router" aria-hidden="true">
      <circle class="halo" cx="${r1.x}" cy="${r1.y}" r="52"/>
      <circle class="core" cx="${r1.x}" cy="${r1.y}" r="40"/>
      ${routerGlyph(r1.x, r1.y)}
      <text class="rname" x="${r1.x}" y="${r1.y + 70}">R1 · ricardo-dias</text>
    </g>
    ${nodeEls}
  </svg>`;
}

function cloud(cx, cy) {
  return `<path class="cloud" d="M${cx - 34} ${cy + 12}a14 14 0 0 1 2-27.5 20 20 0 0 1 37-6 16 16 0 0 1 27 13.5 11 11 0 0 1-2 20z"/>`;
}

function site(x, label, inner) {
  return `<g class="site">
    <rect class="area" x="${x - 52}" y="178" width="104" height="78" rx="10"/>
    ${inner}
    <text class="sl" x="${x}" y="276">${esc(label)}</text>
  </g>`;
}

const sw = (cx, cy) =>
  `<rect class="dev" x="${cx - 18}" y="${cy - 9}" width="36" height="18" rx="4"/><path class="glyph" d="M${cx - 9} ${cy - 2}h18m-3-3 3 3-3 3M${cx + 9} ${cy + 3}h-18"/>`;

export function gnsDiagram() {
  const core = { x: 180, y: 108 };
  const sites = [60, 180, 300];
  return `<svg class="gns" viewBox="0 0 360 290" role="img" aria-labelledby="gns-t">
    <title id="gns-t">Esquema simplificado: Internet, router central e ligações para o Edifício A, o Edifício B e o Datacenter</title>
    <line class="wire" x1="${core.x}" y1="44" x2="${core.x}" y2="${core.y - 22}"/>
    ${sites.map((x) => `<line class="wire" x1="${core.x}" y1="${core.y}" x2="${x}" y2="178"/>`).join('')}
    ${cloud(core.x, 30)}
    <text class="tl" x="${core.x}" y="34">Internet</text>
    <circle class="core" cx="${core.x}" cy="${core.y}" r="22"/>
    ${routerGlyph(core.x, core.y, 0.55)}
    <text class="tag" x="${core.x + 32}" y="${core.y - 4}">router central</text>
    <text class="tag dim" x="${core.x + 32}" y="${core.y + 10}">NAT/PAT · ACLs</text>
    ${site(sites[0], 'Edifício A', `${sw(sites[0], 205)}<text class="mini" x="${sites[0]}" y="238">VLANs · STP</text>`)}
    ${site(sites[1], 'Edifício B', `${sw(sites[1], 205)}<text class="mini" x="${sites[1]}" y="238">VLANs · LACP</text>`)}
    ${site(
      sites[2],
      'Datacenter',
      `${sw(sites[2], 200)}<rect class="srv" x="${sites[2] - 40}" y="222" width="36" height="20" rx="3"/><text class="mini" x="${sites[2] - 22}" y="236">HTTP</text><rect class="srv" x="${sites[2] + 4}" y="222" width="36" height="20" rx="3"/><text class="mini" x="${sites[2] + 22}" y="236">FTP</text>`,
    )}
  </svg>`;
}
