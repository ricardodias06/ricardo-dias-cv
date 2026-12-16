import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const html = readFileSync(fileURLToPath(new URL('../dist/index.html', import.meta.url)), 'utf8');

test('página tem todas as secções', () => {
  for (const id of ['sobre', 'competencias', 'projetos', 'experiencia', 'formacao', 'contacto']) {
    assert.match(html, new RegExp(`id="${id}"`), `falta a secção #${id}`);
  }
});

test('página mostra o nome', () => {
  assert.ok(html.includes('Ricardo Santos Dias'));
});

test('telemóvel não aparece no HTML', () => {
  assert.ok(!html.includes('939'), 'contém 939');
  assert.ok(!html.includes('+351'), 'contém +351');
});

test('PDF do CV e imagem de partilha são publicados', () => {
  for (const f of ['ricardo-dias-cv.pdf', 'og.png', 'favicon.svg']) {
    assert.ok(existsSync(fileURLToPath(new URL(`../dist/${f}`, import.meta.url))), `falta dist/${f}`);
  }
  assert.match(html, /<meta property="og:image" content="https:\/\/[^"]+\/og\.png">/);
});

test('foto no topo, com texto alternativo, e ficheiro publicado', () => {
  assert.match(html, /<img[^>]+class="photo"[^>]+src="\/foto\.webp"[^>]+alt="Fotografia de Ricardo Santos Dias"/);
  assert.ok(existsSync(fileURLToPath(new URL('../dist/foto.webp', import.meta.url))), 'falta dist/foto.webp');
});

test('texto sem travessões (—)', () => {
  const body = html.slice(html.indexOf('<body'));
  assert.ok(!body.includes('—'), 'encontrado — no corpo da página');
});

test('links para LinkedIn e GitHub', () => {
  assert.ok(html.includes('linkedin.com/in/ricardosantosdias06'));
  assert.ok(html.includes('github.com/ricardodias06'));
});
