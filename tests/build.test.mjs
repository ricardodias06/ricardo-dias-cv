import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const html = readFileSync(fileURLToPath(new URL('../dist/index.html', import.meta.url)), 'utf8');

test('página tem todas as secções', () => {
  for (const id of ['sobre', 'competencias', 'projetos', 'percurso', 'contacto']) {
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

test('links para LinkedIn e GitHub', () => {
  assert.ok(html.includes('linkedin.com/in/ricardosantosdias06'));
  assert.ok(html.includes('github.com/ricardodias06'));
});
