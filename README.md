# Ricardo Santos Dias, site-currículo

Online em https://ricardo-santos-dias.vercel.app

Site estático de uma página, com estilo de planta de rede e uma topologia interativa, para candidaturas a estágio curricular em redes e cibersegurança.

## Atualizar o conteúdo

Todo o texto está em [`src/cv.mjs`](src/cv.mjs). Edita esse ficheiro e depois:

```bash
npm run dev      # http://localhost:4321, reconstrói sozinho ao gravar
npm test         # gera dist/ e verifica secções, links e que o telemóvel não aparece no HTML
npm run pdf      # regenera public/ricardo-dias-cv.pdf (usa o Microsoft Edge instalado)
npm run og       # regenera public/og.png (imagem de pré-visualização ao partilhar o link)
npm run photo -- caminho/para/foto.jpg   # troca a foto (recorta e grava public/foto.webp)
```

O telemóvel só entra no PDF. Vem do ficheiro `.env.local`, que não vai para o Git:

```
CV_PHONE=+351 9xx xxx xxx
```

Depois de mudar o conteúdo, corre `npm run pdf` para o PDF ficar igual ao site. Faz commit e push: a Vercel publica sozinha.

## Como funciona

- `build.mjs` gera `dist/` a partir de `src/cv.mjs` e de `src/render/*.mjs`, sem dependências nativas.
- `src/styles.css` tem o tema claro e escuro, a versão para telemóvel e a versão de impressão (A4).
- `src/site.js` trata da navegação ativa e da topologia. O site funciona sem JavaScript.
- Na Vercel: build `npm run build`, pasta de saída `dist` (ver `vercel.json`).
