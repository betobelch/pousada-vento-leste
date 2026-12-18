// Gera as imagens do site a partir de src/imagens/arte.html: logo, compartilhamento,
// capas dos artigos (16:9, 4:3 e 1:1, como o Google recomenda) e ilustrações das suítes.
// Uso: node ferramentas/imagens.mjs

import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { abrirNavegador } from './navegador.mjs';
import { ARTIGOS } from '../src/artigos.mjs';
import { SUITES } from '../src/dados.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SAIDA = path.join(RAIZ, 'src', 'estaticos', 'img');
for (const p of ['', 'artigos', 'suites']) mkdirSync(path.join(SAIDA, p), { recursive: true });

const q = (o) => new URLSearchParams(o).toString();
const ARTES = [
  { arquivo: 'logo.png', consulta: q({ tipo: 'logo' }), width: 512, height: 512 },
  { arquivo: 'compartilhar.png', consulta: q({ tipo: 'compartilhar' }), width: 1200, height: 630 },
  ...ARTIGOS.flatMap((a) => [['16x9', 1600, 900], ['4x3', 1200, 900], ['1x1', 1080, 1080]].map(([r, w, h]) => (
    { arquivo: `artigos/${a.slug}-${r}.png`, consulta: q({ tipo: 'artigo', t: a.titulo, s: a.rotuloImagem }), width: w, height: h }))),
  ...SUITES.map((s) => ({ arquivo: `suites/${s.id}.png`, consulta: q({ tipo: 'suite', c: s.cor }), width: 1200, height: 900 })),
];

const nav = await abrirNavegador({ pasta: path.join(RAIZ, 'src', 'imagens'), portaSite: 8792, portaDepuracao: 9342 });
try {
  for (const a of ARTES) {
    await nav.tamanho({ width: a.width, height: a.height });
    await nav.navegar(`/arte.html?${a.consulta}`);
    const { buffer } = await nav.capturar({ width: a.width, alturaFixa: a.height, paginaInteira: false });
    writeFileSync(path.join(SAIDA, a.arquivo), buffer);
    console.log(`  ✓ img/${a.arquivo} (${a.width}×${a.height})`);
  }
} finally {
  await nav.fechar();
}
