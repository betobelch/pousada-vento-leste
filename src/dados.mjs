// Fonte única dos dados institucionais da pousada.
// Rodapé, páginas, reservas e JSON-LD leem daqui.
// POUSADA FICTÍCIA: site demonstrativo de portfólio.

export const SITE = {
  url: 'https://pousada-vento-leste.bittracos.workers.dev',
  nome: 'Pousada Vento Leste',
  nomeCurto: 'Vento Leste',
  slogan: 'Pousada em Itacaré, Bahia, a 300 m da praia',
  resumo:
    'A Pousada Vento Leste é uma pousada de 12 suítes em Itacaré, no sul da Bahia, a 300 metros da Praia da Ribeira. Café da manhã incluído, piscina, jardim com redes e passeios organizados pela própria equipe.',
  fundacao: '2011',
  anfitria: 'Lia Fontes',
  email: 'reservas@ventoleste.example',
  telefone: '+55 73 90000-0000',
  telefoneExibicao: '(73) 90000-0000',
  whatsapp: '5573900000000',
  endereco: {
    rua: 'Rua da Ribeira, 300',
    bairro: 'Ribeira',
    cidade: 'Itacaré',
    uf: 'BA',
    cep: '45530-000',
    pais: 'BR',
  },
  geo: { lat: -14.2856, lng: -38.9958 },
  checkin: '14:00',
  checkout: '12:00',
  suites: 12,
  idioma: 'pt-BR',
  idiomasAtendimento: ['Portuguese', 'English', 'Spanish'],
  corTema: '#0e4f5f',
  medicao: { modo: 'demonstracao', ga4: 'G-XXXXXXXXXX', pixel: '000000000000000' },
  prefixoArmazenamento: 'ventoleste',
};

export const enderecoEmLinha = () => {
  const e = SITE.endereco;
  return `${e.rua} — ${e.bairro}, ${e.cidade}/${e.uf}, CEP ${e.cep}`;
};

export const COMODIDADES = ['Café da manhã incluído', 'Wi-Fi gratuito', 'Piscina', 'Estacionamento gratuito', 'Ar-condicionado', 'Aceita pets pequenos'];

export const SUITES = [
  {
    id: 'suite-jardim',
    nome: 'Suíte Jardim',
    resumo: 'Térrea, com varanda e rede de frente para o jardim.',
    pessoas: 2,
    cama: 'Cama queen',
    tamanho: 24,
    preco: 480,
    itens: ['Varanda com rede', 'Ar-condicionado', 'Frigobar', 'Chuveiro a gás'],
    cor: '#7fb685',
  },
  {
    id: 'suite-mar',
    nome: 'Suíte Mar',
    resumo: 'No andar de cima, com vista parcial para o mar e a barra do Rio de Contas.',
    pessoas: 2,
    cama: 'Cama king',
    tamanho: 28,
    preco: 620,
    itens: ['Vista parcial para o mar', 'Varanda privativa', 'Ar-condicionado', 'Smart TV'],
    cor: '#3f8fa3',
  },
  {
    id: 'suite-familia',
    nome: 'Suíte Família',
    resumo: 'Dois ambientes para até quatro pessoas, perto da piscina.',
    pessoas: 4,
    cama: 'Cama queen e duas de solteiro',
    tamanho: 38,
    preco: 790,
    itens: ['Dois ambientes', 'Perto da piscina', 'Ar-condicionado nos dois quartos', 'Frigobar'],
    cor: '#f2b544',
  },
  {
    id: 'bangalo',
    nome: 'Bangalô Vento Leste',
    resumo: 'Isolado no fundo do jardim, com banheira externa e deque.',
    pessoas: 2,
    cama: 'Cama king',
    tamanho: 42,
    preco: 980,
    itens: ['Banheira externa', 'Deque privativo', 'Café servido no bangalô', 'Ar-condicionado'],
    cor: '#e4644a',
  },
];

export const EXPERIENCIAS = [
  { id: 'trilha-prainha', titulo: 'Trilha da Prainha', resumo: 'Caminhada de cerca de 40 minutos por mata atlântica até uma das praias mais bonitas da região.', duracao: 'Meio período', nivel: 'Fácil a moderado' },
  { id: 'aula-de-surfe', titulo: 'Aula de surfe', resumo: 'Aulas para iniciantes nas praias urbanas, com instrutor credenciado e prancha incluída.', duracao: '2 horas', nivel: 'Iniciante' },
  { id: 'canoagem-rio-de-contas', titulo: 'Canoagem no Rio de Contas', resumo: 'Passeio de canoa pelo manguezal, com parada para banho de rio.', duracao: 'Meio período', nivel: 'Fácil' },
  { id: 'cachoeiras', titulo: 'Circuito de cachoeiras', resumo: 'Dia inteiro com visita a cachoeiras da região, almoço caseiro e transporte.', duracao: 'Dia inteiro', nivel: 'Moderado' },
  { id: 'peninsula-de-marau', titulo: 'Península de Maraú', resumo: 'Passeio de dia inteiro até Barra Grande e às piscinas naturais de Taipu de Fora.', duracao: 'Dia inteiro', nivel: 'Fácil' },
  { id: 'cacau', titulo: 'Rota do cacau', resumo: 'Visita a uma fazenda de cacau, com degustação de chocolate artesanal.', duracao: 'Meio período', nivel: 'Fácil' },
];
