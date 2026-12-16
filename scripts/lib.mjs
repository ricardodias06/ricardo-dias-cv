// Utilitários dos scripts de PDF e imagem: servidor local + Microsoft Edge (sem descarregar browsers).
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

export const rootDir = fileURLToPath(new URL('..', import.meta.url));

export async function withSite(fn) {
  const port = 4399;
  const server = spawn(process.execPath, ['scripts/serve.mjs'], { cwd: rootDir, env: { ...process.env, PORT: String(port) } });
  await new Promise((resolve, reject) => {
    server.stdout.on('data', (d) => String(d).includes('http://localhost') && resolve());
    server.on('exit', (code) => reject(new Error(`servidor terminou (${code})`)));
  });
  const browser = await chromium.launch({ channel: process.env.CV_BROWSER ?? 'msedge' });
  try {
    return await fn({ browser, url: `http://localhost:${port}/` });
  } finally {
    await browser.close();
    server.kill();
  }
}
