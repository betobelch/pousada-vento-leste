// Conteúdo de cada página. FAQ, suítes e artigos geram o HTML visível e o JSON-LD a partir do mesmo dado.

import { SITE, SUITES, EXPERIENCIAS, COMODIDADES, enderecoEmLinha } from './dados.mjs';
import { ARTIGOS, AUTORA } from './artigos.mjs';
import { esc, url, icone, faq, reais, ID_ORG } from './layout.mjs';

const hora = (h) => h.replace(':00', 'h');
const dataBr = (iso) => new Date(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Bahia' });

/* ---------- Perguntas frequentes ---------- */

const FAQ_INICIO = [
  { pergunta: 'Onde fica a Pousada Vento Leste?', resposta: `Na ${enderecoEmLinha()}, a 300 metros da Praia da Ribeira e a cerca de 15 minutos a pé do centro de Itacaré, no sul da Bahia.` },
  { pergunta: 'O café da manhã está incluído na diária?', resposta: 'Sim. O café da manhã está incluído em todas as suítes e é servido das 7h30 às 10h30, com frutas da região, tapioca, bolos caseiros, pães e sucos naturais.' },
  { pergunta: 'Qual é o horário de check-in e check-out?', resposta: `O check-in é a partir das ${hora(SITE.checkin)} e o check-out até as ${hora(SITE.checkout)}. Com aviso prévio, guardamos as malas e liberamos o uso da piscina antes ou depois desses horários.` },
  { pergunta: 'A pousada aceita animais de estimação?', resposta: 'Sim, aceitamos pets de pequeno porte, de até 10 kg, nas suítes Jardim e no Bangalô, com taxa de limpeza por estadia. Avise no pedido de reserva.' },
  { pergunta: 'Como faço uma reserva?', resposta: 'Envie um pedido pela página de reservas ou pelo WhatsApp com as datas e o número de hóspedes. Confirmamos a disponibilidade em até 2 horas, no horário de atendimento, e a reserva é garantida com um sinal de 30% por Pix ou cartão.' },
];

const FAQ_SUITES = [
  { pergunta: 'Crianças pagam hospedagem?', resposta: 'Crianças de até 5 anos não pagam quando dormem na cama dos pais. De 6 a 11 anos, a cama extra custa 30% da diária. A partir de 12 anos, o valor é o de adulto.' },
  { pergunta: 'Todas as suítes têm ar-condicionado?', resposta: 'Sim. Todas as suítes têm ar-condicionado, ventilador de teto, frigobar, Wi-Fi gratuito e enxoval de banho e praia.' },
  { pergunta: 'Qual suíte é melhor para casais?', resposta: 'Para casais, as mais procuradas são a Suíte Mar, pela vista, e o Bangalô Vento Leste, que fica isolado no fundo do jardim e tem banheira externa.' },
  { pergunta: 'Os preços das suítes mudam ao longo do ano?', resposta: 'Sim. Os valores desta página são a partir de, para a baixa temporada. No verão, no Réveillon e no Carnaval as diárias são maiores e pode haver estadia mínima.' },
];

const FAQ_EXPERIENCIAS = [
  { pergunta: 'A pousada organiza os passeios?', resposta: 'Sim. A recepção reserva os passeios com guias e agências locais credenciados, com os mesmos preços cobrados diretamente por eles, e ajuda a montar o roteiro de acordo com a maré e o clima.' },
  { pergunta: 'Os passeios são indicados para crianças?', resposta: 'A canoagem, a rota do cacau e o passeio para a Península de Maraú são tranquilos para crianças. A trilha da Prainha e o circuito de cachoeiras são indicados a partir de 8 anos.' },
  { pergunta: 'Preciso reservar os passeios com antecedência?', resposta: 'Na alta temporada, sim: recomendamos reservar os passeios de dia inteiro ao confirmar a hospedagem. Nas outras épocas, um dia de antecedência costuma bastar.' },
];

const FAQ_RESERVAS = [
  { pergunta: 'Como funciona o pagamento?', resposta: 'Depois de confirmarmos a disponibilidade, a reserva é garantida com um sinal de 30% por Pix ou cartão de crédito. O restante é pago no check-in.' },
  { pergunta: 'Qual é a política de cancelamento?', resposta: 'Cancelamentos com até 15 dias de antecedência têm o sinal devolvido integralmente. Com menos de 15 dias, o sinal vira crédito para uma nova data em até 12 meses.' },
  { pergunta: 'Existe estadia mínima?', resposta: 'Em geral, não. No Réveillon a estadia mínima é de 5 noites e no Carnaval, de 4 noites. Em feriados prolongados pode haver mínimo de 2 noites.' },
  { pergunta: 'A pousada oferece transfer do aeroporto?', resposta: 'Sim. Oferecemos transfer do Aeroporto de Ilhéus até a pousada, cerca de 70 km pela BA-001. Peça no formulário de reserva e informe o horário do voo.' },
];

/* ---------- Ilustrações ---------- */

const ilustracaoCosta = `
<svg class="heroi__ilustracao" viewBox="0 0 560 460" role="img" aria-label="Ilustração de uma praia com coqueiros, mar e o sol, com a pousada ao fundo">
  <defs>
    <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3b8"/><stop offset="1" stop-color="#fff4e2"/></linearGradient>
    <clipPath id="recorte"><rect width="560" height="460" rx="40"/></clipPath>
  </defs>
  <g clip-path="url(#recorte)">
    <rect width="560" height="460" fill="url(#ceu)"/>
    <circle cx="400" cy="150" r="70" fill="#f2b544"/>
    <path d="M0 250c60-30 120-40 190-20l70 20 60-30c70-30 150-20 240 15v265H0Z" fill="#3f8fa3" opacity=".35"/>
    <path d="M0 270h560v190H0Z" fill="#1f7389"/>
    <path d="M0 292c35-12 70-12 105 0s70 12 105 0 70-12 105 0 70 12 105 0 70-12 140 0" fill="none" stroke="#bfe6ec" stroke-width="5" stroke-linecap="round"/>
    <path d="M30 326c35-12 70-12 105 0s70 12 105 0 70-12 105 0 70 12 105 0 60-10 110-4" fill="none" stroke="#8fd0dc" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <path d="M0 360c120-30 260-34 380-12s140 24 180 18v94H0Z" fill="#f6dcae"/>
    <path d="M0 392c150-24 330-22 560 6v62H0Z" fill="#efcf98"/>
    <g fill="#fffaf2" stroke="#12303a" stroke-width="4" stroke-linejoin="round">
      <path d="M196 268v-46l40-26 40 26v46Z"/>
    </g>
    <path d="M190 224l46-31 46 31" fill="none" stroke="#e4644a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="226" y="240" width="20" height="28" rx="10" fill="#12303a"/>
    <g stroke="#12303a" stroke-width="7" stroke-linecap="round" fill="none"><path d="M110 380c4-60 14-120 40-170"/><path d="M470 388c-8-56-6-104 12-150"/></g>
    <g fill="#2e7d57">
      <path d="M150 210c-30-12-62-8-86 12 30-4 56 0 86-12Z"/><path d="M150 210c-8-30-30-50-62-56 22 18 38 34 62 56Z"/><path d="M150 210c18-28 46-40 80-36-28 10-52 20-80 36Z"/><path d="M150 210c28-8 58 2 76 24-28-10-50-16-76-24Z"/>
      <path d="M482 238c-26-16-58-16-84 0 30 0 56 4 84 0Z"/><path d="M482 238c6-30 28-50 60-54-22 16-40 32-60 54Z"/><path d="M482 238c-10-28-34-44-66-46 24 14 44 28 66 46Z"/>
    </g>
  </g>
</svg>`;

function ilustracaoSuite(s) {
  return `<svg class="suite__ilustracao" viewBox="0 0 400 260" role="img" aria-label="Ilustração da ${esc(s.nome)}">
  <rect width="400" height="260" fill="${s.cor}" opacity=".22"/>
  <path d="M150 196V92a50 50 0 0 1 100 0v104Z" fill="#bfe6ec"/>
  <path d="M150 150h100v46H150Z" fill="#1f7389"/>
  <circle cx="226" cy="104" r="14" fill="#f2b544"/>
  <path d="M150 196V92a50 50 0 0 1 100 0v104" fill="none" stroke="#12303a" stroke-width="5"/>
  <rect x="70" y="176" width="260" height="44" rx="10" fill="#fffaf2" stroke="#12303a" stroke-width="5"/>
  <rect x="86" y="160" width="70" height="26" rx="10" fill="#fff" stroke="#12303a" stroke-width="4"/>
  <rect x="244" y="160" width="70" height="26" rx="10" fill="#fff" stroke="#12303a" stroke-width="4"/>
  <path d="M70 202h260" stroke="${s.cor}" stroke-width="12"/>
  <path d="M84 220v18M316 220v18" stroke="#12303a" stroke-width="6" stroke-linecap="round"/>
</svg>`;
}

/* ---------- Partes reutilizadas ---------- */

const campoUtm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'pagina_de_entrada', 'primeira_visita']
  .map((n) => `<input type="hidden" name="${n}" data-atribuicao="${n}">`).join('');

const ctaFinal = `
<section class="cta-final">
  <div class="limite cta-final__caixa">
    <div><h2>Sua varanda com rede já está esperando</h2><p>Mande as datas e confirmamos a disponibilidade em até 2 horas, no horário de atendimento.</p></div>
    <div class="cta-final__acoes">
      <a class="botao botao--sol" href="/reservas" data-evento="cta_rodape">Pedir reserva</a>
      <a class="botao botao--contorno-claro" href="https://wa.me/${SITE.whatsapp}" rel="noopener" data-evento="whatsapp">WhatsApp</a>
    </div>
  </div>
</section>`;

const cartaoArtigo = (a) => `
<li class="artigo-cartao">
  <a href="/blog/${a.slug}">
    <img src="/img/artigos/${a.slug}-16x9.png" alt="" width="1600" height="900" loading="lazy">
    <span class="artigo-cartao__meta">${a.leitura} min de leitura</span>
    <h3>${esc(a.titulo)}</h3>
    <p>${esc(a.descricao)}</p>
  </a>
</li>`;

const cartaoSuite = (s) => `
<li class="suite-cartao">
  <a href="/suites#${s.id}">
    ${ilustracaoSuite(s)}
    <div class="suite-cartao__texto">
      <h3>${esc(s.nome)}</h3>
      <p>${esc(s.resumo)}</p>
      <p class="suite-cartao__preco">a partir de <strong>${reais(s.preco)}</strong> / noite</p>
    </div>
  </a>
</li>`;

/* ---------- Páginas ---------- */

function inicio() {
  const caminho = '/';
  const f = faq({ itens: FAQ_INICIO, caminho, intro: 'O que os hóspedes mais perguntam antes de reservar.' });
  return {
    caminho,
    titulo: 'Pousada Vento Leste: pousada pé na areia em Itacaré, BA',
    tituloSocial: 'Pousada Vento Leste · Itacaré',
    descricao: 'Pousada com 12 suítes em Itacaré, a 300 m da Praia da Ribeira. Café da manhã incluído, piscina, jardim com redes e passeios. Peça sua reserva.',
    prioridade: '1.0',
    frequencia: 'weekly',
    schemas: [f.schema],
    scripts: ['/js/reservas.js'],
    corpo: `
<section class="heroi">
  <div class="limite heroi__grade">
    <div class="heroi__texto">
      <p class="sobretitulo">Itacaré · Bahia · desde ${SITE.fundacao}</p>
      <h1>Pousada pé na areia a 300 m da Praia da Ribeira</h1>
      <p class="heroi__lead">${SITE.suites} suítes entre coqueiros, café da manhã com frutas da região e uma equipe que conhece cada trilha de Itacaré.</p>
      <form class="busca" action="/reservas" method="get" aria-label="Consultar datas">
        <div class="busca__campo"><label for="b-entrada">Entrada</label><input id="b-entrada" name="entrada" type="date" required></div>
        <div class="busca__campo"><label for="b-saida">Saída</label><input id="b-saida" name="saida" type="date" required></div>
        <div class="busca__campo"><label for="b-hospedes">Hóspedes</label><select id="b-hospedes" name="adultos"><option value="1">1 adulto</option><option value="2" selected>2 adultos</option><option value="3">3 adultos</option><option value="4">4 adultos</option></select></div>
        <button class="botao" type="submit" data-evento="cta_consultar_datas">Consultar</button>
      </form>
    </div>
    ${ilustracaoCosta}
  </div>
</section>

<section class="destaques" aria-label="Destaques da pousada">
  <ul class="limite destaques__lista">
    <li>${icone('onda')}<div><strong>300 m da praia</strong><span>Ribeira, com sombra e rio</span></div></li>
    <li>${icone('cafe')}<div><strong>Café incluído</strong><span>Das 7h30 às 10h30</span></div></li>
    <li>${icone('folha')}<div><strong>Jardim e piscina</strong><span>Redes e espreguiçadeiras</span></div></li>
    <li>${icone('trilha')}<div><strong>Passeios</strong><span>Organizados pela recepção</span></div></li>
  </ul>
</section>

<section class="secao">
  <div class="limite">
    <div class="secao__cabeca">
      <p class="sobretitulo">Suítes</p>
      <h2>Quatro jeitos de acordar em Itacaré</h2>
      <p class="resumo-direto"><strong>Em resumo:</strong> ${esc(SITE.resumo)}</p>
    </div>
    <ul class="suites-grade">${SUITES.map(cartaoSuite).join('')}</ul>
  </div>
</section>

<section class="secao secao--mar">
  <div class="limite experiencias-chamada">
    <div>
      <p class="sobretitulo sobretitulo--sol">Experiências</p>
      <h2>Trilhas, rio, cacau e ondas</h2>
      <p>A recepção monta o roteiro com guias locais credenciados, de acordo com a maré e o clima de cada dia.</p>
      <a class="botao botao--sol" href="/experiencias">Ver as 6 experiências</a>
    </div>
    <ul class="experiencias-mini">${EXPERIENCIAS.slice(0, 4).map((x) => `<li><a href="/experiencias#${x.id}"><strong>${esc(x.titulo)}</strong><span>${esc(x.duracao)} · ${esc(x.nivel)}</span></a></li>`).join('')}</ul>
  </div>
</section>

<section class="secao">
  <div class="limite">
    <div class="secao__cabeca secao__cabeca--linha">
      <div><p class="sobretitulo">Guia de Itacaré</p><h2>Antes de fazer as malas</h2></div>
      <a class="link-seta" href="/blog">Todos os artigos ${icone('seta')}</a>
    </div>
    <ul class="artigos-grade">${ARTIGOS.map(cartaoArtigo).join('')}</ul>
  </div>
</section>

<div class="limite">${f.html}</div>
${ctaFinal}`,
  };
}

function suites() {
  const caminho = '/suites';
  const f = faq({ itens: FAQ_SUITES, caminho, titulo: 'Dúvidas sobre as suítes' });
  const schemaSuites = {
    rotulo: 'Suítes (HotelRoom com preço)',
    dados: {
      '@context': 'https://schema.org',
      '@graph': SUITES.map((s) => ({
        // HotelRoom + Product: padrão do schema.org para associar um preço (Offer) a um quarto.
        '@type': ['HotelRoom', 'Product'],
        '@id': url(`/suites#${s.id}`),
        name: s.nome,
        description: s.resumo,
        image: url(`/img/suites/${s.id}.png`),
        url: url(`/suites#${s.id}`),
        bed: { '@type': 'BedDetails', typeOfBed: s.cama, numberOfBeds: s.cama.includes('duas') ? 3 : 1 },
        occupancy: { '@type': 'QuantitativeValue', maxValue: s.pessoas, unitCode: 'C62' },
        floorSize: { '@type': 'QuantitativeValue', value: s.tamanho, unitCode: 'MTK' },
        amenityFeature: s.itens.map((i) => ({ '@type': 'LocationFeatureSpecification', name: i, value: true })),
        containedInPlace: { '@id': ID_ORG },
        brand: { '@id': ID_ORG },
        offers: {
          '@type': 'Offer',
          price: String(s.preco),
          priceCurrency: 'BRL',
          availability: 'https://schema.org/InStock',
          url: url(`/reservas?suite=${s.id}`),
          priceSpecification: { '@type': 'UnitPriceSpecification', price: String(s.preco), priceCurrency: 'BRL', unitCode: 'DAY', unitText: 'diária, a partir de' },
        },
      })),
    },
  };
  return {
    caminho,
    titulo: 'Suítes da Pousada Vento Leste em Itacaré | Preços e fotos',
    descricao: 'Suíte Jardim, Suíte Mar, Suíte Família e Bangalô: capacidade, camas, comodidades e diárias a partir de R$ 480 com café da manhã incluído.',
    tipoPagina: 'CollectionPage',
    migalhas: [{ nome: 'Início', caminho: '/' }, { nome: 'Suítes' }],
    prioridade: '0.9',
    frequencia: 'monthly',
    schemas: [schemaSuites, f.schema],
    corpo: `
<section class="cabeca-pagina">
  <div class="limite">
    <p class="sobretitulo">Suítes</p>
    <h1>Suítes com varanda, café incluído e ar-condicionado</h1>
    <p class="cabeca-pagina__lead">São ${SITE.suites} suítes em quatro categorias, todas com Wi-Fi, frigobar, enxoval de praia e café da manhã. Os valores abaixo são diárias a partir de, na baixa temporada.</p>
    <nav class="sumario" aria-label="Suítes nesta página"><ul>${SUITES.map((s) => `<li><a href="#${s.id}">${esc(s.nome)}</a></li>`).join('')}</ul></nav>
  </div>
</section>
<div class="limite suites-lista">
  ${SUITES.map((s) => `
  <section class="suite" id="${s.id}" aria-labelledby="t-${s.id}">
    ${ilustracaoSuite(s)}
    <div class="suite__corpo">
      <h2 id="t-${s.id}">${esc(s.nome)}</h2>
      <p class="suite__resumo">${esc(s.resumo)}</p>
      <ul class="suite__dados">
        <li>${icone('pessoas')} Até ${s.pessoas} pessoas</li>
        <li>${icone('cama')} ${esc(s.cama)}</li>
        <li>${icone('area')} ${s.tamanho} m²</li>
      </ul>
      <ul class="lista-check">${s.itens.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      <div class="suite__rodape">
        <p class="suite__preco">a partir de <strong>${reais(s.preco)}</strong> <span>/ noite, com café</span></p>
        <a class="botao" href="/reservas?suite=${s.id}" data-evento="cta_reservar_${s.id}">Reservar esta suíte</a>
      </div>
    </div>
  </section>`).join('')}
</div>
<section class="secao secao--areia"><div class="limite">
  <h2>Em todas as suítes</h2>
  <ul class="comodidades">${COMODIDADES.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
</div></section>
<div class="limite">${f.html}</div>
${ctaFinal}`,
  };
}

function experiencias() {
  const caminho = '/experiencias';
  const f = faq({ itens: FAQ_EXPERIENCIAS, caminho, titulo: 'Dúvidas sobre os passeios' });
  const schemaPasseios = {
    rotulo: 'Experiências (ItemList de TouristTrip)',
    dados: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      '@id': url(caminho) + '#experiencias',
      name: 'Experiências organizadas pela Pousada Vento Leste',
      itemListElement: EXPERIENCIAS.map((x, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'TouristTrip',
          '@id': url(`${caminho}#${x.id}`),
          name: x.titulo,
          description: x.resumo,
          url: url(`${caminho}#${x.id}`),
          touristType: x.nivel,
          provider: { '@id': ID_ORG },
        },
      })),
    },
  };
  return {
    caminho,
    titulo: 'Passeios em Itacaré: trilhas, surfe, cacau e Maraú | Vento Leste',
    descricao: 'Seis experiências organizadas pela pousada com guias locais: trilha da Prainha, aula de surfe, canoagem, cachoeiras, Península de Maraú e rota do cacau.',
    migalhas: [{ nome: 'Início', caminho: '/' }, { nome: 'Experiências' }],
    prioridade: '0.8',
    frequencia: 'monthly',
    schemas: [schemaPasseios, f.schema],
    corpo: `
<section class="cabeca-pagina">
  <div class="limite">
    <p class="sobretitulo">Experiências</p>
    <h1>Passeios em Itacaré organizados pela pousada</h1>
    <p class="cabeca-pagina__lead">Trabalhamos com guias e agências locais credenciados. Você paga o mesmo preço que pagaria direto a eles, e a recepção cuida dos horários, da maré e do transporte.</p>
  </div>
</section>
<div class="limite">
  <ul class="experiencias">
    ${EXPERIENCIAS.map((x, i) => `
    <li class="experiencia" id="${x.id}">
      <span class="experiencia__numero" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <h2>${esc(x.titulo)}</h2>
      <p>${esc(x.resumo)}</p>
      <p class="experiencia__meta">${icone('relogio')} ${esc(x.duracao)} <span aria-hidden="true">·</span> ${esc(x.nivel)}</p>
    </li>`).join('')}
  </ul>
  <p class="nota-artigo">Para saber como chegar às praias e trilhas por conta própria, leia <a href="/blog/trilhas-e-praias-faceis-em-itacare">Trilhas e praias fáceis em Itacaré</a>.</p>
</div>
<div class="limite">${f.html}</div>
${ctaFinal}`,
  };
}

function blog() {
  const caminho = '/blog';
  return {
    caminho,
    titulo: 'Guia de Itacaré: dicas de viagem da Pousada Vento Leste',
    descricao: 'Quando ir, como chegar e quais trilhas e praias visitar em Itacaré, com dicas práticas de quem mora e recebe hóspedes na cidade desde 2011.',
    tipoPagina: 'CollectionPage',
    migalhas: [{ nome: 'Início', caminho: '/' }, { nome: 'Guia de Itacaré' }],
    prioridade: '0.7',
    frequencia: 'weekly',
    schemas: [{
      rotulo: 'Lista de artigos (ItemList)',
      dados: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        '@id': url(caminho) + '#artigos',
        itemListElement: ARTIGOS.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: url(`/blog/${a.slug}`), name: a.titulo })),
      },
    }],
    corpo: `
<section class="cabeca-pagina">
  <div class="limite">
    <p class="sobretitulo">Guia de Itacaré</p>
    <h1>Dicas de viagem de quem mora em Itacaré</h1>
    <p class="cabeca-pagina__lead">Artigos escritos pela equipe da pousada para ajudar você a planejar a viagem: a melhor época, como chegar e o que fazer.</p>
  </div>
</section>
<section class="secao secao--sem-topo"><div class="limite"><ul class="artigos-grade">${ARTIGOS.map(cartaoArtigo).join('')}</ul></div></section>
${ctaFinal}`,
  };
}

function artigo(a) {
  const caminho = `/blog/${a.slug}`;
  const ids = a.secoes.map(([t]) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
  const corpoTexto = a.secoes.map(([, c]) => c).join(' ') + a.resposta;
  const palavras = corpoTexto.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const outros = ARTIGOS.filter((x) => x.slug !== a.slug);
  return {
    caminho,
    titulo: a.tituloSeo,
    tituloSocial: a.titulo,
    descricao: a.descricao,
    imagem: `/img/artigos/${a.slug}-16x9.png`,
    ogTipo: 'article',
    artigo: a,
    migalhas: [{ nome: 'Início', caminho: '/' }, { nome: 'Guia de Itacaré', caminho: '/blog' }, { nome: a.titulo }],
    prioridade: '0.6',
    frequencia: 'monthly',
    schemas: [{
      rotulo: 'Artigo (BlogPosting)',
      dados: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': url(caminho) + '#artigo',
        headline: a.titulo,
        description: a.descricao,
        image: ['16x9', '4x3', '1x1'].map((r) => url(`/img/artigos/${a.slug}-${r}.png`)),
        datePublished: a.publicado,
        dateModified: a.atualizado,
        author: { '@type': 'Person', name: AUTORA.nome, jobTitle: AUTORA.cargo, worksFor: { '@id': ID_ORG } },
        publisher: { '@type': 'Organization', '@id': ID_ORG, name: SITE.nome, logo: { '@type': 'ImageObject', url: url('/img/logo.png') } },
        mainEntityOfPage: { '@id': url(caminho) + '#pagina' },
        articleSection: 'Guia de Itacaré',
        inLanguage: SITE.idioma,
        wordCount: palavras,
        about: { '@type': 'Place', name: 'Itacaré, Bahia' },
      },
    }],
    corpo: `
<article class="artigo">
  <header class="limite artigo__cabeca">
    <p class="sobretitulo">Guia de Itacaré · ${a.leitura} min de leitura</p>
    <h1>${esc(a.titulo)}</h1>
    <p class="artigo__autoria">Por <strong>${esc(AUTORA.nome)}</strong>, ${esc(AUTORA.descricao)} · Publicado em <time datetime="${a.publicado}">${dataBr(a.publicado)}</time> · Atualizado em <time datetime="${a.atualizado}">${dataBr(a.atualizado)}</time></p>
  </header>
  <div class="limite artigo__imagem artigo__imagem--estreita"><img src="/img/artigos/${a.slug}-16x9.png" alt="Capa do artigo: ${esc(a.titulo)}" width="1600" height="900"></div>
  <div class="limite artigo__grade">
    <aside class="artigo__sumario" aria-label="Neste artigo">
      <p>Neste artigo</p>
      <ol>${a.secoes.map(([t], i) => `<li><a href="#${ids[i]}">${esc(t)}</a></li>`).join('')}</ol>
    </aside>
    <div class="artigo__texto">
      <div class="resposta-rapida"><p class="resposta-rapida__rotulo">Resposta rápida</p><p>${esc(a.resposta)}</p></div>
      ${a.secoes.map(([t, c], i) => `<h2 id="${ids[i]}">${esc(t)}</h2>\n${c.startsWith('<') ? c : `<p>${c}</p>`}`).join('\n')}
      <aside class="artigo__cta">
        <h2>Fique a 300 m da Praia da Ribeira</h2>
        <p>A Pousada Vento Leste tem ${SITE.suites} suítes com café da manhã incluído e organiza passeios com guias locais.</p>
        <a class="botao" href="/reservas?utm_source=blog&amp;utm_medium=interno&amp;utm_campaign=${a.slug}" data-evento="cta_artigo">Ver datas disponíveis</a>
      </aside>
      <p class="nota-artigo">Conteúdo ilustrativo de um site demonstrativo. Confirme horários, acessos e condições locais antes de viajar.</p>
    </div>
  </div>
  <section class="limite leia-tambem" aria-labelledby="t-leia">
    <h2 id="t-leia">Leia também</h2>
    <ul class="artigos-grade artigos-grade--dois">${outros.map(cartaoArtigo).join('')}</ul>
  </section>
</article>`,
  };
}

function reservas() {
  const caminho = '/reservas';
  const f = faq({ itens: FAQ_RESERVAS, caminho, titulo: 'Antes de reservar' });
  return {
    caminho,
    titulo: 'Reservas: peça sua estadia na Pousada Vento Leste',
    descricao: 'Escolha as datas, a suíte e o número de hóspedes. Confirmamos a disponibilidade em até 2 horas pelo WhatsApp. Sinal de 30% por Pix ou cartão.',
    tipoPagina: 'ContactPage',
    migalhas: [{ nome: 'Início', caminho: '/' }, { nome: 'Reservas' }],
    prioridade: '0.9',
    frequencia: 'monthly',
    schemas: [f.schema],
    scripts: ['/js/reservas.js'],
    corpo: `
<section class="cabeca-pagina">
  <div class="limite">
    <p class="sobretitulo">Reservas</p>
    <h1>Peça sua reserva</h1>
    <p class="cabeca-pagina__lead">Preencha as datas e confirmamos a disponibilidade em até 2 horas pelo WhatsApp, das 8h às 20h. Nada é cobrado agora.</p>
  </div>
</section>
<section class="secao secao--sem-topo">
  <div class="limite reserva__grade">
    <form class="formulario formulario--cartao" data-formulario="reserva" data-ga4="generate_lead" data-meta="Lead" data-sucesso-titulo="Pedido recebido, {nome}!" data-sucesso-texto="Vamos confirmar a disponibilidade pelo WhatsApp em até 2 horas." novalidate>
      <fieldset class="formulario__grupo">
        <legend>Sua estadia</legend>
        <div class="formulario__linha">
          <div class="campo"><label for="r-entrada">Entrada <span aria-hidden="true">*</span></label><input id="r-entrada" name="entrada" type="date" required data-mensagem-faixa="Escolha uma data a partir de hoje."></div>
          <div class="campo"><label for="r-saida">Saída <span aria-hidden="true">*</span></label><input id="r-saida" name="saida" type="date" required data-mensagem-faixa="A saída precisa ser depois da entrada."></div>
        </div>
        <div class="formulario__linha">
          <div class="campo"><label for="r-adultos">Adultos</label><select id="r-adultos" name="adultos">${[1, 2, 3, 4].map((n) => `<option value="${n}"${n === 2 ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
          <div class="campo"><label for="r-criancas">Crianças (até 11 anos)</label><select id="r-criancas" name="criancas">${[0, 1, 2, 3].map((n) => `<option value="${n}">${n}</option>`).join('')}</select></div>
        </div>
        <div class="campo"><label for="r-suite">Suíte</label>
          <select id="r-suite" name="suite">
            <option value="" data-preco="${SUITES[0].preco}" data-pessoas="4">Sem preferência</option>
            ${SUITES.map((s) => `<option value="${s.id}" data-preco="${s.preco}" data-pessoas="${s.pessoas}">${esc(s.nome)} (até ${s.pessoas} pessoas, a partir de ${reais(s.preco)})</option>`).join('')}
          </select>
        </div>
      </fieldset>
      <fieldset class="formulario__grupo">
        <legend>Seus dados</legend>
        <div class="campo"><label for="r-nome">Nome completo <span aria-hidden="true">*</span></label><input id="r-nome" name="nome" autocomplete="name" required></div>
        <div class="formulario__linha">
          <div class="campo"><label for="r-email">E-mail <span aria-hidden="true">*</span></label><input id="r-email" name="email" type="email" autocomplete="email" required></div>
          <div class="campo"><label for="r-whats">WhatsApp <span aria-hidden="true">*</span></label><input id="r-whats" name="whatsapp" type="tel" autocomplete="tel" inputmode="tel" placeholder="(00) 00000-0000" required data-telefone></div>
        </div>
        <div class="campo"><label for="r-obs">Observações</label><textarea id="r-obs" name="observacoes" rows="3" placeholder="Horário do voo, pedido de transfer, pet, ocasião especial..."></textarea></div>
      </fieldset>
      <div class="campo campo--caixa">
        <input type="checkbox" id="r-consentimento" name="consentimento" required>
        <label for="r-consentimento">Concordo com o uso dos meus dados para receber a resposta, conforme a <a href="/politica-de-privacidade">política de privacidade</a>.</label>
      </div>
      ${campoUtm}
      <input type="hidden" name="formulario" value="reserva">
      <button class="botao botao--largo" type="submit">Enviar pedido de reserva</button>
      <div class="formulario__status" role="status" aria-live="polite"></div>
    </form>
    <aside class="resumo-reserva" aria-label="Resumo da reserva" aria-live="polite">
      <h2>Resumo</h2>
      <dl>
        <div><dt>Suíte</dt><dd data-resumo="suite">Sem preferência</dd></div>
        <div><dt>Período</dt><dd data-resumo="periodo">Escolha as datas</dd></div>
        <div><dt>Hóspedes</dt><dd data-resumo="hospedes">2 adultos</dd></div>
      </dl>
      <p class="resumo-reserva__total"><span>Estimativa</span><strong data-resumo="total">—</strong></p>
      <p class="resumo-reserva__nota">Valor estimado com a diária mínima da suíte, café da manhã incluído. O preço final é confirmado pela recepção.</p>
      <ul class="resumo-reserva__info">
        <li>${icone('relogio')} Check-in ${hora(SITE.checkin)} · check-out ${hora(SITE.checkout)}</li>
        <li>${icone('telefone')} <a href="https://wa.me/${SITE.whatsapp}" rel="noopener" data-evento="whatsapp">${SITE.telefoneExibicao}</a></li>
        <li>${icone('local')} ${esc(enderecoEmLinha())}</li>
      </ul>
    </aside>
  </div>
</section>
<div class="limite">${f.html}</div>`,
  };
}

function privacidade() {
  return {
    caminho: '/politica-de-privacidade',
    titulo: 'Política de privacidade | Pousada Vento Leste',
    descricao: 'Como a Pousada Vento Leste trata os dados dos pedidos de reserva e quais ferramentas de medição usa no site, conforme a LGPD.',
    migalhas: [{ nome: 'Início', caminho: '/' }, { nome: 'Política de privacidade' }],
    prioridade: '0.2',
    frequencia: 'yearly',
    corpo: `
<section class="cabeca-pagina"><div class="limite"><h1>Política de privacidade</h1><p class="cabeca-pagina__lead">Resumo de como tratamos seus dados, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p></div></section>
<section class="secao secao--sem-topo"><div class="limite texto-longo">
  <h2>Pedidos de reserva</h2>
  <p>Usamos nome, e-mail, telefone, datas e observações apenas para responder ao pedido e organizar sua estadia. Junto com o pedido, registramos a origem da visita (parâmetros UTM, como “instagram” ou “blog”) para saber quais canais funcionam.</p>
  <h2>Cookies e medição</h2>
  <p>Com o seu consentimento, usamos o Google Analytics 4 e o Pixel da Meta para medir visitas e pedidos de reserva. Se você recusar, essas ferramentas não são carregadas.</p>
  <p><button class="link-botao" type="button" data-reabrir-consentimento>Preferências de cookies</button></p>
  <h2>Seus direitos</h2>
  <p>Você pode pedir acesso, correção ou exclusão dos seus dados pelo e-mail <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
</div></section>`,
  };
}

function pagina404() {
  return {
    caminho: '/404',
    arquivo: '404.html',
    noindex: true,
    foraDoSitemap: true,
    titulo: 'Página não encontrada | Pousada Vento Leste',
    descricao: 'O endereço procurado não existe ou mudou de lugar. Veja as suítes, as experiências ou o Guia de Itacaré da Pousada Vento Leste.',
    corpo: `
<section class="cabeca-pagina cabeca-pagina--centro"><div class="limite">
  <p class="sobretitulo">Erro 404</p>
  <h1>Esta página foi levada pela maré</h1>
  <p class="cabeca-pagina__lead">O endereço não existe ou mudou de lugar. Que tal voltar para a areia?</p>
  <div class="heroi__acoes"><a class="botao" href="/">Ir para o início</a><a class="botao botao--contorno" href="/suites">Ver suítes</a></div>
</div></section>`,
  };
}

export const PAGINAS = [inicio(), suites(), experiencias(), blog(), ...ARTIGOS.map(artigo), reservas(), privacidade(), pagina404()];

export const CHECKLIST = [
  { item: 'Dados da pousada em todo o site', detalhe: 'Organization + BedAndBreakfast com endereço, check-in, check-out, comodidades, idiomas e faixa de preço, num bloco único com @id.' },
  { item: 'FAQ com dados estruturados em 4 páginas', detalhe: 'Texto visível e JSON-LD gerados do mesmo conteúdo.', links: [['Início', '/#perguntas-frequentes'], ['Suítes', '/suites#perguntas-frequentes'], ['Experiências', '/experiencias#perguntas-frequentes'], ['Reservas', '/reservas#perguntas-frequentes']] },
  { item: 'Páginas de serviço com marcação', detalhe: 'Suítes como HotelRoom com capacidade, cama, área e preço (Offer); passeios como TouristTrip.', links: [['Suítes', '/suites'], ['Experiências', '/experiencias']] },
  { item: 'Três artigos otimizados', detalhe: 'BlogPosting com autora, datas de publicação e atualização, imagens em 16:9, 4:3 e 1:1, resposta rápida no topo e links internos.', links: ARTIGOS.map((a, i) => [`Artigo ${i + 1}`, `/blog/${a.slug}`]) },
  { item: 'Pedido de reserva com UTM e conversão', detalhe: 'A origem da visita vai junto com o pedido; GA4 recebe generate_lead com o valor estimado e a Meta recebe Lead. Veja na aba “Medição”.', links: [['Reservas', '/reservas']] },
  { item: 'Sitemap, robots.txt e llms.txt', detalhe: 'Gerados a partir da lista de páginas, com data da última alteração.', links: [['sitemap.xml', '/sitemap.xml'], ['robots.txt', '/robots.txt'], ['llms.txt', '/llms.txt']] },
  { item: 'Consentimento antes de medir (LGPD)', detalhe: 'GA4 com Consent Mode v2 e Pixel da Meta só são ativados depois do “Aceitar”.' },
  { item: 'Validação', detalhe: 'Validador automático no projeto e botão para abrir esta página no Teste de pesquisa aprimorada do Google.' },
];
