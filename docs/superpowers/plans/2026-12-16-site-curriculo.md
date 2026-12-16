# Site-currículo (opção B, topologia) — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Site estático de uma página, estilo "blueprint" com topologia de rede interativa, com PDF descarregável, publicado na Vercel a partir do GitHub.

**Architecture:** Astro gera HTML estático a partir de um único ficheiro de conteúdo (`src/data/cv.ts`). Componentes Astro por secção; um pequeno script cliente para a topologia e a navegação ativa. Scripts Node locais geram o PDF e a imagem Open Graph com o Microsoft Edge instalado (playwright-core, `channel: 'msedge'`). Testes `node:test` verificam o `dist/` gerado.

**Tech Stack:** Astro (última), TypeScript, CSS próprio, @fontsource IBM Plex Sans/Mono, playwright-core, node:test.

**Spec:** `docs/superpowers/specs/2026-12-16-site-curriculo-design.md`

## Global Constraints

- Língua: português de Portugal em todo o texto.
- O número de telemóvel nunca aparece no HTML nem no repositório em texto; só no PDF, lido de `.env.local` (`CV_PHONE=...`, gitignored).
- Conteúdo apenas em `src/data/cv.ts`; componentes não têm texto de CV escrito à mão.
- Sem JS no cliente além de `src/scripts/topology.ts` e `src/scripts/nav.ts`.
- `prefers-reduced-motion: reduce` desliga todas as animações.
- Modo escuro automático via `prefers-color-scheme`.
- Saída estática (`dist/`), compatível com Vercel sem configuração.

## Review Focus

- Ecrã estreito (375 px): topologia não pode transbordar nem tapar o texto; nav colapsa sem scroll horizontal.
- Sem JavaScript: todas as secções visíveis e alcançáveis pelos links normais.
- Impressão/PDF: nav, topologia e botões escondidos; cabe em ≤ 2 páginas A4.
- Telemóvel ausente do `dist/` (teste procura `939` e `+351`).
- Links externos (LinkedIn, GitHub, Drive, Cesto) com `rel="noopener"` e URLs corretos.

---

### Task 1: Projeto Astro, conteúdo e teste de build

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `README.md`
- Create: `src/data/cv.ts`
- Create: `tests/build.test.mjs`

**Interfaces:**
- Produces: `export const cv: CV` em `src/data/cv.ts` com `person`, `about`, `facts`, `skillGroups[] {id,title,items[],secondary?}`, `featuredProject`, `projects[]`, `devProjects[] {name,desc,tags[],url?}`, `path[] {when,title,org,desc?,kind:'edu'|'work'|'vol'|'next'}`, `softSkills[]`, `links {email,linkedin,github}`, `sections[] {id,label,cli}`.
- Scripts npm: `dev`, `build`, `test` (`npm run build && node --test tests/`), `pdf`, `og`.

- [ ] Escrever `tests/build.test.mjs`: lê `dist/index.html`; afirma que existem os ids `sobre`, `competencias`, `projetos`, `percurso`, `contacto`; contém "Ricardo Santos Dias"; não contém `939` nem `+351`; contém `linkedin.com/in/ricardosantosdias06` e `github.com/ricardodias06`.
- [ ] Correr `npm test` → falha (sem projeto).
- [ ] Criar o projeto e `cv.ts` com o conteúdo da spec; página mínima que renderiza as secções.
- [ ] `npm test` → passa.
- [ ] Commit.

### Task 2: Estilo base, layout, nav e secções

**Files:**
- Create: `src/styles/global.css`, `src/layouts/Base.astro`, `src/components/{Nav,Section,About,Skills,Projects,GnsDiagram,Path,Soft,Contact}.astro`, `src/scripts/nav.ts`, `public/favicon.svg`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `cv` (Task 1).
- Produces: `<Section id cli title>` wrapper com etiqueta `R1# …`; tokens CSS `--bg --ink --muted --accent --accent-soft --up --line --grid`.

- [ ] Implementar e verificar visualmente no navegador (desktop e 375 px), claro e escuro.
- [ ] `npm test` → passa.
- [ ] Commit.

### Task 3: Hero e topologia interativa

**Files:**
- Create: `src/components/Hero.astro`, `src/components/Topology.astro`, `src/scripts/topology.ts`

**Interfaces:**
- Consumes: `cv.sections` (nós), `cv.person`.
- Os nós são `<a href="#id">` dentro do SVG (funcionam sem JS); o script intercepta o clique, anima um `<circle>` ao longo do link (≈450 ms) e faz scroll suave; com reduced-motion faz scroll imediato.

- [ ] Implementar; verificar hover, clique, teclado (Tab + Enter) e 375 px.
- [ ] `npm test` → passa. Commit.

### Task 4: Impressão, PDF e imagem de partilha

**Files:**
- Modify: `src/styles/global.css` (bloco `@media print`)
- Create: `scripts/make-pdf.mjs`, `scripts/make-og.mjs`, `src/pages/og.astro`
- Create (gerados): `public/ricardo-dias-cv.pdf`, `public/og.png`

- [ ] `make-pdf.mjs`: arranca `astro preview`, abre com Edge, injeta `CV_PHONE` em `[data-phone]`, `page.pdf({format:'A4', printBackground:true})`.
- [ ] `make-og.mjs`: screenshot 1200×630 de `/og`.
- [ ] Teste extra em `build.test.mjs`: `dist/ricardo-dias-cv.pdf` e `dist/og.png` existem; `index.html` tem `og:image`.
- [ ] Verificar PDF ≤ 2 páginas. `npm test` → passa. Commit.

### Task 5: GitHub e Vercel

- [ ] `gh repo create ricardodias06/ricardo-dias-cv --public --source . --push`.
- [ ] Vercel: o Ricardo faz login; importar o repositório (framework Astro detetado); confirmar URL.
