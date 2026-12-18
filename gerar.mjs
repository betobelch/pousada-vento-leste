// Gera o site estático em public/: páginas HTML, sitemap.xml, robots.txt, llms.txt e arquivos estáticos.
// Uso: node gerar.mjs

import { mkdirSync, writeFileSync, rmSync, cpSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SUITES, EXPERIENCIAS } from './src/dados.mjs';
import { ARTIGOS } from './src/artigos.mjs';
import { documento, url, reais } from './src/layout.mjs';
import { PAGINAS, CHECKLIST } from './src/paginas.mjs';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));
const SAIDA = path.join(RAIZ, 'public');
const hoje = new Date().toISOString().slice(0, 10);

rmSync(SAIDA, { recursive: true, force: true });
mkdirSync(SAIDA, { recursive: true });
cpSync(path.join(RAIZ, 'src', 'estaticos'), SAIDA, { recursive: true });
if (!existsSync(path.join(SAIDA, 'img', 'logo.png'))) {
  console.warn('Aviso: imagens ainda não geradas. Rode "node ferramentas/imagens.mjs" e gere de novo.');
}

const arquivoDe = (p) => p.arquivo || (p.caminho === '/' ? 'index.html' : `${p.caminho.slice(1)}.html`);
for (const pagina of PAGINAS) {
  const destino = path.join(SAIDA, arquivoDe(pagina));
  mkdirSync(path.dirname(destino), { recursive: true });
  writeFileSync(destino, documento(pagina, { checklist: CHECKLIST }));
}

const noSitemap = PAGINAS.filter((p) => !p.noindex && !p.foraDoSitemap);
writeFileSync(path.join(SAIDA, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${noSitemap.map((p) => `  <url>
    <loc>${url(p.caminho)}</loc>
    <lastmod>${p.artigo ? p.artigo.atualizado.slice(0, 10) : hoje}</lastmod>
    <changefreq>${p.frequencia}</changefreq>
    <priority>${p.prioridade}</priority>
  </url>`).join('\n')}
</urlset>
`);

writeFileSync(path.join(SAIDA, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${url('/sitemap.xml')}
`);

writeFileSync(path.join(SAIDA, 'llms.txt'), `# ${SITE.nome}

> ${SITE.resumo}

- Endereço: ${SITE.endereco.rua}, ${SITE.endereco.cidade}/${SITE.endereco.uf}
- Check-in: ${SITE.checkin} · Check-out: ${SITE.checkout}
- Reservas: ${SITE.telefoneExibicao} (WhatsApp) · ${SITE.email}
- Funciona desde: ${SITE.fundacao}

## Suítes

${SUITES.map((s) => `- [${s.nome}](${url(`/suites#${s.id}`)}): ${s.resumo} Até ${s.pessoas} pessoas, a partir de ${reais(s.preco)} por noite com café.`).join('\n')}

## Experiências

${EXPERIENCIAS.map((x) => `- [${x.titulo}](${url(`/experiencias#${x.id}`)}): ${x.resumo}`).join('\n')}

## Guia de Itacaré

${ARTIGOS.map((a) => `- [${a.titulo}](${url(`/blog/${a.slug}`)}): ${a.resposta}`).join('\n')}

## Páginas

${noSitemap.map((p) => `- [${p.titulo}](${url(p.caminho)})`).join('\n')}
`);

console.log(`Gerado em public/: ${PAGINAS.length} páginas, sitemap.xml (${noSitemap.length} URLs), robots.txt e llms.txt.`);
