# Site-currículo do Ricardo Santos Dias — design

Data: 2026-12-16 · Estado: proposta para aprovação

## Para que serve

Um site de uma página que o Ricardo envia às empresas quando se candidata ao
**estágio curricular de 250 h (a partir de fevereiro de 2027)** em redes /
cibersegurança. Quem o abre é um recrutador (RH) ou um técnico de redes: o
primeiro tem de perceber em 10 segundos quem é, o que procura e como o
contactar; o segundo tem de ver logo que há prática real com Cisco IOS e GNS3.

- **Objetivo:** substituir o currículo do Canva por um link memorável, com
  botão para descarregar o PDF.
- **Não-objetivos (v1):** blog, formulário de contacto, CMS, versão em inglês,
  analytics.
- **Anti-objetivos:** um design "gimmick" que torne o conteúdo difícil de ler;
  informação que contradiga o LinkedIn; páginas pesadas ou lentas.

## Abordagens consideradas (visual)

| Opção | Ideia | Prós | Contras |
|---|---|---|---|
| A · Terminal Cisco IOS | O site é uma sessão de CLI | Muito memorável para técnicos | Pode afastar RH; difícil de ler |
| **B · Topologia de rede (escolhida)** | O topo é um diagrama de rede; cada nó é uma secção | Diz "redes" ao primeiro olhar e o resto continua um CV legível | Mais trabalho no SVG interativo |
| C · Editorial clássico | Barra lateral + coluna, como no Canva | Seguro e sóbrio | Parece um PDF; pouco memorável |

O Ricardo escolheu a **B**.

## Como se vê (opção B — "blueprint")

**Estética:** papel de planta técnica. Fundo claro azulado com uma grelha muito
subtil, texto azul-marinho, um azul de destaque e verde apenas para estados
"up/disponível". Tipografia IBM Plex Sans (texto) + IBM Plex Mono (etiquetas de
CLI). Modo escuro automático (segue o sistema), em azul-marinho profundo.

**Navegação fixa no topo:** nome à esquerda, links para as secções à direita;
a secção visível fica marcada como interface "up".

**Topo (hero):**
- Esquerda: `R1# hostname` (mono, pequeno) → **Ricardo Santos Dias** →
  "Estudante de Informática · Redes e Cibersegurança · UMAIA" → selo verde
  "● Disponível para estágio curricular · 250 h · fev 2027" → botões
  **Descarregar CV (PDF)** e **Contactar**, mais ícones LinkedIn e GitHub.
- Direita: **topologia SVG interativa**. Um router central `R1` ligado a seis
  nós (Sobre, Competências, Projetos, Percurso, Contacto, …). Ao passar o rato
  o link acende; ao clicar, um "pacote" percorre o link e a página desliza até
  à secção. LEDs de link com pulsação suave.
- Em telemóvel a topologia fica abaixo do texto, mais compacta.

**Cada secção** tem por cima uma etiqueta de CLI discreta, p. ex.
`R1# show skills`, seguida de um título normal e legível.

### Secções e conteúdo

1. **Sobre mim** (`show about`) — parágrafo curto (do CV) + factos rápidos em
   linha: Leça do Balio, Matosinhos · Presencial, híbrido ou remoto ·
   Carta B · PT nativo / EN avançado.
2. **Competências** (`show skills`) — cartões por grupo, com etiquetas:
   - Switching & LAN — VLANs 802.1Q, trunks, VTP, DTP, inter-VLAN
     (Router-on-a-Stick, SVIs L3), STP (PVST+, Rapid-PVST+), EtherChannel
     (LACP/PAgP)
   - Routing & serviços IP — IPv4/IPv6, VLSM, estático e flutuante, OSPFv2
     single-area, RIPv2, DHCPv4 (pools, relay), NAT/PAT
   - Segurança de redes — ACLs standard/extended, Port Security, DHCP
     Snooping, DAI, IP Source Guard, BPDU Guard, Root Guard, Private VLAN, SSHv2
   - Ferramentas & sistemas — Cisco IOS CLI, Packet Tracer, GNS3, Linux
     (Ubuntu), Git/GitHub
   - Desenvolvimento (grupo secundário, mais discreto) — Python, SQL/MySQL,
     Node.js, React, Docker, Kotlin/Jetpack Compose, Flutter, Supabase,
     Apache Spark, Figma
3. **Projetos** (`show projects`)
   - **Destaque: Rede empresarial em GNS3** (PBL de CDR II e SRS, com Rodrigo
     Esteves e Romeu Pinto). Inclui um **mini-diagrama da topologia real**
     (Internet → router central → Edifício A, Edifício B, Datacenter) e a lista
     do que foi configurado (VLSM, VLANs/trunking, inter-VLAN, rotas
     flutuantes, DHCP centralizado, STP, EtherChannel, ACLs, Port Security,
     BPDU/Root Guard, NAT/PAT, Private VLAN, servidores HTTP/FTP em Ubuntu).
     Link "Ver relatório e projeto" para a pasta do Google Drive que já está
     no LinkedIn.
   - **Laboratórios de routing dinâmico e segurança L2** (Cisco IOS) — do CV.
   - **Também desenvolvo software** — cartões compactos: Locky (API REST
     Node.js com Basic Auth, API Key, OAuth2 GitHub, Docker + React), Saúde
     Prime++ (Flutter + Supabase), Análise de dados dos táxis de NY (Python,
     Spark, Naive Bayes), Cesto (app Kotlin, link para o GitHub público).
4. **Percurso** (`traceroute carreira`) — experiência e formação numa linha do
   tempo com aspeto de traceroute, cada salto com data:
   1. Escola Secundária Augusto Gomes — Ciências e Tecnologias (2021–2024)
   2. UMAIA — Licenciatura em Informática, foco em redes, CDR I a IV
      (2024–2027)
   3. Voluntário — Banco Alimentar Contra a Fome do Porto (mai 2025–presente)
   4. Operador de Loja, part-time — Continente Bom Dia (out 2025–presente)
   5. `* * *` Próximo salto: estágio curricular, fev 2027
5. **Competências transversais** — diagnóstico estruturado de problemas,
   organização e rigor, autonomia, trabalho em equipa e pontualidade.
6. **Contacto** (`show cdp neighbors`) — email, LinkedIn, GitHub. Rodapé curto.

**PDF:** versão A4 de 1–2 páginas gerada a partir do próprio site (folha de
estilo de impressão), guardada em `public/` e servida pelo botão "Descarregar
CV". O telemóvel aparece **só no PDF**, não no HTML do site.

**Partilha:** imagem de pré-visualização (Open Graph) para quando o link for
colado no LinkedIn, email ou WhatsApp; favicon com ícone de router.

**Acessibilidade:** os nós da topologia são links com nome; tudo funciona sem a
topologia (nav normal); animações desligadas com "reduzir movimento".

## Como é construído (decisões minhas)

- **Astro** (site estático, sem JS desnecessário) + CSS próprio. Todo o
  conteúdo num só ficheiro `src/data/cv.ts`, para ser fácil de atualizar.
- Pequeno script JS só para a topologia e a navegação ativa.
- PDF gerado localmente com um script (`npm run pdf`, Playwright) e
  versionado em `public/`.
- **GitHub:** repositório público novo `ricardodias06/ricardo-dias-cv`; o
  antigo `curriculo-ricardo-dias` fica intacto.
- **Vercel:** importar o repositório do GitHub; cada push para `main` publica
  automaticamente. URL pretendido `ricardo-dias.vercel.app` (ou o mais próximo
  disponível). O login/conta na Vercel é feito pelo Ricardo.

## Decisões de conteúdo a confirmar

- **Continente:** uso a descrição do LinkedIn ("atendimento ao público, apoio
  na loja e organização das tarefas do dia a dia, com horário por escalas"). A
  versão do Gemini fala em "gestão de secção, controlo de stocks e validades,
  horário matinal", que não bate certo com o LinkedIn.
- **Inglês:** "avançado" (como no LinkedIn), em vez de "B2".
- **UMAIA:** "foco em redes (CDR I a IV)". Só escrevo "Ramo de Redes e
  Cibersegurança" se for um ramo oficial do curso.
- **Certificações:** não há nenhuma no LinkedIn, por isso não há secção. Se
  tiveres badges Cisco NetAcad (p. ex. CCNA ITN/SRWE/ENSA), valem muito aqui.
- **Foto:** sem foto (a topologia faz esse papel). Se quiseres, uso a
  `perfil.jpg` do repositório antigo.

## Deixado ao critério de quem constrói

Cores exatas, espaçamentos, ícones, texto dos botões, a animação do pacote e a
disposição exata dos nós na topologia.
