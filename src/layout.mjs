// Partes comuns a todas as páginas: <head>, cabeçalho, rodapé, FAQ e JSON-LD.
// No WordPress, o equivalente é o tema + um plugin de SEO (Rank Math, Yoast ou WPCode).

import { SITE, COMODIDADES, enderecoEmLinha } from './dados.mjs';

export const esc = (s) => String(s)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export const url = (caminho = '/') => SITE.url + caminho;
const jsonSeguro = (dados) => JSON.stringify(dados, null, 2).replaceAll('<', '\\u003c');
export const blocoJsonLd = ({ rotulo, dados }) =>
  `<script type="application/ld+json" data-rotulo="${esc(rotulo)}">\n${jsonSeguro(dados)}\n</script>`;
export const reais = (n) => `R$ ${n.toLocaleString('pt-BR')}`;

const ICONES = {
  cama: '<path d="M3 18V7m0 6h18v5M3 13V10a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3m10 0v-1a3 3 0 0 0-3-3h-7"/>',
  pessoas: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16.3 14.2a5 5 0 0 1 5.2 4.8"/>',
  area: '<path d="M4 4h16v16H4zM4 9h5V4M15 20v-5h5"/>',
  cafe: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm13 1h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3m4-3v3"/>',
  onda: '<path d="M2 12c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2.5 5 0M2 17c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2.5 5 0"/><circle cx="12" cy="6" r="2.5"/>',
  folha: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15m0-1 7-7"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  local: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  telefone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4"/>',
  trilha: '<path d="M4 20c4-1 4-5 8-6s4-5 8-6M6 6l2 2m8 8 2 2"/>',
  seta: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
};
export const icone = (nome, classe = 'icone') =>
  `<svg class="${classe}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome]}</svg>`;

export const marca = `<svg class="marca__simbolo" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="16" fill="#0e4f5f"/><circle cx="16" cy="13.5" r="5.5" fill="#f2b544"/><path d="M5 19.5c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 7 0" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M7.5 24.5c2-1.6 4.3-1.6 6.3 0s4.3 1.6 6.3 0 4.2-1.6 5.6 0" fill="none" stroke="#8fd0dc" stroke-width="2.2" stroke-linecap="round"/></svg>`;

/* ---------- JSON-LD institucional ---------- */

export const ID_ORG = url('/#pousada');
export const ID_SITE = url('/#site');

export function schemaInstitucional() {
  const e = SITE.endereco;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': ID_SITE, url: url('/'), name: SITE.nome, inLanguage: SITE.idioma, publisher: { '@id': ID_ORG } },
      {
        // BedAndBreakfast (pousada com café) é um LodgingBusiness, que é um LocalBusiness e um Organization.
        '@type': ['Organization', 'BedAndBreakfast'],
        '@id': ID_ORG,
        name: SITE.nome,
        description: SITE.resumo,
        url: url('/'),
        logo: { '@type': 'ImageObject', url: url('/img/logo.png'), width: 512, height: 512 },
        image: [url('/img/compartilhar.png')],
        foundingDate: SITE.fundacao,
        email: SITE.email,
        telephone: SITE.telefone,
        priceRange: 'R$ 480 a R$ 980 por diária',
        currenciesAccepted: 'BRL',
        paymentAccepted: 'Pix, cartão de crédito',
        address: { '@type': 'PostalAddress', streetAddress: e.rua, addressLocality: e.cidade, addressRegion: e.uf, postalCode: e.cep, addressCountry: e.pais },
        geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
        checkinTime: SITE.checkin,
        checkoutTime: SITE.checkout,
        numberOfRooms: SITE.suites,
        petsAllowed: true,
        availableLanguage: SITE.idiomasAtendimento,
        amenityFeature: COMODIDADES.map((c) => ({ '@type': 'LocationFeatureSpecification', name: c, value: true })),
        contactPoint: [{ '@type': 'ContactPoint', contactType: 'reservations', telephone: SITE.telefone, email: SITE.email, availableLanguage: SITE.idiomasAtendimento }],
      },
    ],
  };
}

export function schemaPagina(pagina) {
  const grafo = [{
    '@type': pagina.tipoPagina || 'WebPage',
    '@id': url(pagina.caminho) + '#pagina',
    url: url(pagina.caminho),
    name: pagina.titulo,
    description: pagina.descricao,
    inLanguage: SITE.idioma,
    isPartOf: { '@id': ID_SITE },
    about: { '@id': ID_ORG },
    ...(pagina.migalhas ? { breadcrumb: { '@id': url(pagina.caminho) + '#migalhas' } } : {}),
  }];
  if (pagina.migalhas) {
    grafo.push({
      '@type': 'BreadcrumbList',
      '@id': url(pagina.caminho) + '#migalhas',
      itemListElement: pagina.migalhas.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.nome, ...(m.caminho ? { item: url(m.caminho) } : {}) })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': grafo };
}

export function faq({ itens, caminho, titulo = 'Perguntas frequentes', intro = '' }) {
  const html = `
<section class="faq" id="perguntas-frequentes" aria-labelledby="faq-titulo">
  <div class="faq__cabeca">
    <h2 id="faq-titulo">${esc(titulo)}</h2>
    ${intro ? `<p>${esc(intro)}</p>` : ''}
  </div>
  <div class="faq__lista">
    ${itens.map((q, i) => `
    <details class="faq__item"${i === 0 ? ' open' : ''}>
      <summary>${esc(q.pergunta)}</summary>
      <div class="faq__resposta"><p>${esc(q.resposta)}</p></div>
    </details>`).join('')}
  </div>
</section>`;
  const schema = {
    rotulo: 'Perguntas frequentes (FAQPage)',
    dados: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': url(caminho) + '#faq',
      mainEntity: itens.map((q) => ({ '@type': 'Question', name: q.pergunta, acceptedAnswer: { '@type': 'Answer', text: q.resposta } })),
    },
  };
  return { html, schema };
}

const MENU = [
  { nome: 'Início', caminho: '/' },
  { nome: 'Suítes', caminho: '/suites' },
  { nome: 'Experiências', caminho: '/experiencias' },
  { nome: 'Guia de Itacaré', caminho: '/blog' },
];

export function cabecalho(caminhoAtual) {
  const atual = (c) => c === caminhoAtual || (c !== '/' && caminhoAtual.startsWith(c + '/'));
  return `
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="cabecalho">
  <div class="cabecalho__barra limite">
    <a class="marca" href="/" aria-label="${esc(SITE.nome)}, página inicial">${marca}<span class="marca__nome">Vento Leste<small>Pousada · Itacaré</small></span></a>
    <button class="menu-botao" type="button" aria-expanded="false" aria-controls="menu-principal"><span class="menu-botao__linhas" aria-hidden="true"></span><span class="sr">Menu</span></button>
    <nav class="menu" id="menu-principal" aria-label="Principal">
      <ul>${MENU.map((m) => `<li><a href="${m.caminho}"${atual(m.caminho) ? ' aria-current="page"' : ''}>${m.nome}</a></li>`).join('')}</ul>
      <a class="botao botao--pequeno" href="/reservas" data-evento="cta_cabecalho"${caminhoAtual === '/reservas' ? ' aria-current="page"' : ''}>Reservar</a>
    </nav>
  </div>
</header>`;
}

export function migalhasHtml(migalhas) {
  if (!migalhas) return '';
  return `<nav class="migalhas limite" aria-label="Você está em"><ol>${migalhas.map((m, i) =>
    i < migalhas.length - 1 ? `<li><a href="${m.caminho}">${esc(m.nome)}</a></li>` : `<li aria-current="page">${esc(m.nome)}</li>`).join('')}</ol></nav>`;
}

const hora = (h) => h.replace(':00', 'h');

export function rodape() {
  return `
<footer class="rodape">
  <svg class="rodape__onda" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30c120-26 240-26 360 0s240 26 360 0 240-26 360 0 240 26 360 0v30H0Z" fill="currentColor"/></svg>
  <div class="limite rodape__grade">
    <div class="rodape__marca">
      <a class="marca marca--clara" href="/">${marca}<span class="marca__nome">Vento Leste<small>Pousada · Itacaré</small></span></a>
      <p>${esc(SITE.slogan)}. Recebendo hóspedes desde ${SITE.fundacao}, com ${SITE.suites} suítes, café da manhã incluído e atendimento em português, inglês e espanhol.</p>
    </div>
    <div>
      <h2 class="rodape__titulo">Reservas</h2>
      <ul class="rodape__lista">
        <li><a href="https://wa.me/${SITE.whatsapp}" rel="noopener" data-evento="whatsapp">WhatsApp ${SITE.telefoneExibicao}</a></li>
        <li><a href="mailto:${SITE.email}" data-evento="email">${SITE.email}</a></li>
        <li>${esc(enderecoEmLinha())}</li>
        <li>Check-in a partir das ${hora(SITE.checkin)} · check-out até as ${hora(SITE.checkout)}</li>
      </ul>
    </div>
    <div>
      <h2 class="rodape__titulo">Navegue</h2>
      <ul class="rodape__lista">
        ${MENU.map((m) => `<li><a href="${m.caminho}">${m.nome}</a></li>`).join('')}
        <li><a href="/reservas">Reservas</a></li>
        <li><a href="/politica-de-privacidade">Política de privacidade</a></li>
        <li><a href="/sitemap.xml">Mapa do site (XML)</a></li>
      </ul>
    </div>
  </div>
  <div class="limite rodape__base">
    <p>© ${new Date().getFullYear()} ${esc(SITE.nome)} · Desde ${SITE.fundacao}</p>
    <p class="rodape__aviso">Site demonstrativo de portfólio: a pousada, as pessoas, os preços e os contatos são fictícios.</p>
  </div>
</footer>`;
}

export function documento(pagina, { checklist }) {
  const imagem = url(pagina.imagem || '/img/compartilhar.png');
  const blocos = [
    { rotulo: 'Pousada e site (todas as páginas)', dados: schemaInstitucional() },
    { rotulo: 'Página e trilha de navegação', dados: schemaPagina(pagina) },
    ...(pagina.schemas || []),
  ];
  const m = SITE.medicao;
  return `<!DOCTYPE html>
<html lang="${SITE.idioma}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pagina.titulo)}</title>
<meta name="description" content="${esc(pagina.descricao)}">
${pagina.noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${url(pagina.caminho)}">`}
<meta name="theme-color" content="${SITE.corTema}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/img/logo.png">
<meta property="og:type" content="${pagina.ogTipo || 'website'}">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${esc(SITE.nome)}">
<meta property="og:title" content="${esc(pagina.tituloSocial || pagina.titulo)}">
<meta property="og:description" content="${esc(pagina.descricao)}">
<meta property="og:url" content="${url(pagina.caminho)}">
<meta property="og:image" content="${imagem}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
${pagina.artigo ? `<meta property="article:published_time" content="${pagina.artigo.publicado}">\n<meta property="article:modified_time" content="${pagina.artigo.atualizado}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/fontes/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
${blocos.map(blocoJsonLd).join('\n')}
<script type="application/json" id="dados-bastidores">${jsonSeguro({ checklist, urlPublica: url(pagina.caminho), campanhaPadrao: 'verao-2027' }).replace(/\n\s*/g, '')}</script>
<script src="/js/site.js" defer></script>
${pagina.scripts ? pagina.scripts.map((s) => `<script src="${s}" defer></script>`).join('\n') : ''}
<script src="/js/bastidores.js" defer></script>
</head>
<body data-modo-medicao="${m.modo}" data-ga4="${m.ga4}" data-pixel="${m.pixel}" data-prefixo="${SITE.prefixoArmazenamento}">
${cabecalho(pagina.caminho)}
<main id="conteudo">
${migalhasHtml(pagina.migalhas)}
${pagina.corpo}
</main>
${rodape()}
</body>
</html>
`;
}
