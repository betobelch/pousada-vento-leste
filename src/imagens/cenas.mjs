// Cenas ilustradas do site, em SVG puro. Usadas nas páginas (src/paginas.mjs)
// e nas imagens geradas (src/imagens/arte.html). Mesma paleta do site, sem contornos.

const C = {
  ceu: '#fdebcf', horizonte: '#f7c78d', sol: '#f2a53c', morroLonge: '#d9b48c', morro: '#5d8f86', mata: '#2f6b57', mataEscura: '#1f4d42',
  mar: '#1f7389', marFundo: '#0e4f5f', espuma: '#bfe6ec', areia: '#f3dcb3', areiaSombra: '#e6c690', tronco: '#6b4a35',
  parede: '#fffaf2', telha: '#c8553b', madeira: '#8a5a3c', noite: '#12303a', luz: '#ffd98a',
};

/** Coqueiro com a copa penteada pelo vento, que sopra da esquerda para a direita. */
function coqueiro(x, y, altura, inclina, escala = 1) {
  const cx = x + inclina;
  const cy = y - altura;
  const folha = (ang, comp) => `<path d="M0 0C${comp * 0.3} ${-comp * 0.2} ${comp * 0.75} ${-comp * 0.12} ${comp} ${comp * 0.24}C${comp * 0.68} ${comp * 0.06} ${comp * 0.3} ${comp * 0.06} 0 0Z" transform="rotate(${ang})"/>`;
  const l = 7 * escala;
  return `<path d="M${x - l} ${y}C${x - l * 0.6} ${y - altura * 0.45} ${cx - inclina * 0.35 - l * 0.4} ${y - altura * 0.8} ${cx - l * 0.3} ${cy}L${cx + l * 0.5} ${cy}C${cx - inclina * 0.3 + l * 0.9} ${y - altura * 0.78} ${x + l * 0.9} ${y - altura * 0.45} ${x + l * 1.2} ${y}Z" fill="${C.tronco}"/>
  <g transform="translate(${cx} ${cy}) scale(${escala})"><g fill="${C.mataEscura}">${folha(-62, 96)}${folha(24, 118)}${folha(62, 92)}${folha(-150, 58)}</g><g fill="${C.mata}">${folha(-30, 126)}${folha(-4, 134)}${folha(-100, 74)}${folha(104, 60)}</g><g fill="${C.tronco}"><circle cx="2" cy="8" r="7"/><circle cx="13" cy="10" r="6"/></g></g>`;
}

const folhagem = (x, y, r, cor) => `<path d="M${x - r} ${y}C${x - r * 1.1} ${y - r * 0.7} ${x - r * 0.5} ${y - r * 1.1} ${x} ${y - r}C${x + r * 0.6} ${y - r * 1.2} ${x + r * 1.15} ${y - r * 0.6} ${x + r} ${y}Z" fill="${cor}"/>`;

/** A linha do vento: assinatura do site. */
export const vento = (classe = '') => `<svg class="vento ${classe}" viewBox="0 0 240 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 16h150c14 0 20-4 20-9s-9-6-11 0M40 22h166c12 0 20-3 20-8s-8-6-10-1"/></svg>`;

/** Fim de tarde na Ribeira. O lado esquerdo do céu fica livre para o texto. */
export function cenaCosta({ classe = '', rotulo = '' } = {}) {
  return `<svg class="${classe}" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" ${rotulo ? `role="img" aria-label="${rotulo}"` : 'aria-hidden="true"'}>
  <defs><linearGradient id="ceu-costa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.ceu}"/><stop offset="1" stop-color="${C.horizonte}"/></linearGradient></defs>
  <rect width="1440" height="560" fill="url(#ceu-costa)"/>
  <circle cx="930" cy="500" r="92" fill="${C.sol}"/>
  <g fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"><path d="M720 150h300c30 0 44-9 44-21s-20-15-25-1"/><path d="M800 172h360c28 0 42-8 42-20s-18-14-23-2"/><path d="M1010 262h210c22 0 32-7 32-16s-14-11-18-1"/></g>
  <path d="M0 520C90 494 190 484 300 500C400 514 470 520 560 526H0Z" fill="${C.morroLonge}"/>
  <path d="M1040 526C1100 470 1170 430 1260 420C1330 412 1400 390 1440 372V540H1040Z" fill="${C.morro}"/>
  <path d="M1180 540C1230 486 1300 462 1360 462C1400 462 1420 452 1440 446V560H1180Z" fill="${C.mata}"/>
  <rect y="520" width="1440" height="280" fill="${C.mar}"/>
  <path d="M0 590C240 570 420 610 700 596S1180 570 1440 600V800H0Z" fill="${C.marFundo}" fill-opacity=".45"/>
  <g stroke="${C.luz}" stroke-width="5" stroke-linecap="round"><path d="M866 536h128M886 552h92M856 570h70M944 570h64M902 590h58"/></g>
  <g fill="none" stroke="${C.espuma}" stroke-width="3" stroke-linecap="round" stroke-opacity=".7"><path d="M60 560h120M240 578h180M520 556h110M120 622h210M430 640h150M1110 566h90"/></g>
  <path d="M766 618l6-46 36 42Z" fill="${C.parede}"/><path d="M752 622h64l-11 12h-42Z" fill="${C.telha}"/>
  <path d="M0 742C220 712 420 716 640 700C860 684 1060 634 1440 612V800H0Z" fill="${C.espuma}"/>
  <path d="M0 754C220 726 430 730 650 714C870 698 1070 650 1440 628V800H0Z" fill="${C.areia}"/>
  <path d="M0 790C380 762 700 772 960 744C1150 724 1300 706 1440 700V800H0Z" fill="${C.areiaSombra}"/>
  <g><path d="M1216 640V566h168v74Z" fill="${C.parede}"/><path d="M1194 572l40-54h132l40 54Z" fill="${C.telha}"/><path d="M1194 572h212v8h-212Z" fill="#a3412b"/>
    <path d="M1236 640v-44h28v44ZM1282 594h30v26h-30ZM1330 594h30v26h-30Z" fill="${C.luz}"/><path d="M1204 580v62M1396 580v62" stroke="${C.madeira}" stroke-width="7"/><path d="M1190 640h220v8h-220Z" fill="${C.madeira}"/></g>
  ${coqueiro(1040, 716, 286, 46, 1.05)}
  ${coqueiro(1262, 742, 330, 38, 1.15)}
  <path d="M1052 590C1100 672 1200 690 1266 600" fill="none" stroke="${C.parede}" stroke-width="3"/>
  <path d="M1080 626C1120 676 1190 684 1236 636C1206 716 1110 712 1080 626Z" fill="${C.telha}"/>
  <path d="M1088 640C1124 684 1186 692 1228 650" fill="none" stroke="${C.luz}" stroke-width="5"/>
</svg>`;
}

const quadro = (rotulo, classe, conteudo) => `<svg class="${classe}" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" ${rotulo ? `role="img" aria-label="${rotulo}"` : 'aria-hidden="true"'}>${conteudo}</svg>`;

const SUITES = {
  // Varanda térrea com rede, de frente para o jardim
  'suite-jardim': `<rect width="480" height="300" fill="#dfe9cf"/>
    ${folhagem(90, 230, 90, '#a9c79a')}${folhagem(250, 230, 110, '#8db58a')}${folhagem(410, 230, 96, '#a9c79a')}
    ${folhagem(150, 246, 62, C.morro)}${folhagem(338, 246, 74, C.mata)}${folhagem(236, 250, 40, C.mataEscura)}
    <g fill="${C.telha}"><circle cx="120" cy="206" r="6"/><circle cx="166" cy="194" r="6"/><circle cx="196" cy="222" r="5"/><circle cx="372" cy="214" r="5"/></g>
    <rect y="240" width="480" height="60" fill="#c98f5f"/><path d="M0 258h480M0 278h480" stroke="#b47a4c" stroke-width="2"/>
    <path d="M0 0h480v34H0Z" fill="${C.telha}"/><path d="M0 34h480v10H0Z" fill="#a3412b"/>
    <path d="M62 44h16v210H62ZM402 44h16v210h-16Z" fill="${C.madeira}"/>
    <path d="M78 104C130 176 350 176 402 104" fill="none" stroke="${C.parede}" stroke-width="3"/>
    <path d="M118 142C170 186 310 186 362 142C330 244 150 244 118 142Z" fill="${C.parede}"/>
    <path d="M126 160C176 204 304 204 354 160M138 180C184 220 296 220 342 180" fill="none" stroke="${C.mar}" stroke-width="6"/>`,
  // Varanda do andar de cima, com o mar e a barra do rio
  'suite-mar': `<rect width="480" height="150" fill="${C.ceu}"/><circle cx="330" cy="96" r="30" fill="${C.sol}"/>
    <path d="M0 150C60 116 130 104 200 122C240 132 270 146 300 150Z" fill="${C.morro}"/>
    <rect y="148" width="480" height="152" fill="${C.mar}"/>
    <path d="M0 190C120 176 200 212 300 196C360 186 420 196 480 184V206C420 218 360 210 300 218C200 232 120 200 0 214Z" fill="${C.areia}"/>
    <path d="M0 214C120 200 200 232 300 218C360 210 420 218 480 206V300H0Z" fill="${C.morro}"/>
    <path d="M270 168h80M380 162h60M220 180h40" stroke="${C.espuma}" stroke-width="3" stroke-linecap="round"/>
    <path d="M0 0h480v14H0Z" fill="${C.madeira}"/>
    <path d="M0 14h56C48 90 52 170 34 262H0ZM480 14h-56C432 90 428 170 446 262h34Z" fill="${C.parede}"/>
    <rect y="256" width="480" height="44" fill="#c98f5f"/>
    <path d="M34 196h412v9H34Z" fill="${C.parede}"/><path d="M70 205v52M112 205v52M154 205v52M196 205v52M238 205v52M280 205v52M322 205v52M364 205v52M406 205v52" stroke="${C.parede}" stroke-width="5"/>
    <path d="M150 178l18 66h70l10-14h-62l-18-56Z" fill="${C.telha}"/><path d="M174 244l-8 34M230 244l10 34" stroke="${C.madeira}" stroke-width="6" stroke-linecap="round"/>
    <path d="M272 226h52v7h-52ZM295 233h6v44h-6Z" fill="${C.madeira}"/><path d="M288 208h18l-3 18h-12Z" fill="${C.sol}"/>`,
  // Dois ambientes: cama de casal de um lado, duas de solteiro do outro
  'suite-familia': `<rect width="480" height="300" fill="#fbe6bd"/><rect x="252" width="228" height="300" fill="#f6d79e"/><rect y="244" width="480" height="56" fill="#c98f5f"/>
    <path d="M76 46h108v80H76Z" fill="${C.espuma}"/><path d="M76 100h108v26H76Z" fill="${C.mar}"/><path d="M130 46v80" stroke="${C.parede}" stroke-width="6"/><path d="M70 40h120v92H70Z" fill="none" stroke="${C.parede}" stroke-width="10"/>
    <path d="M32 160h196v72H32Z" fill="${C.madeira}"/><path d="M28 196h204v52H28Z" fill="${C.parede}"/><path d="M28 214h204v34H28Z" fill="${C.mar}"/><path d="M28 226h204" stroke="${C.sol}" stroke-width="6"/>
    <rect x="46" y="178" width="76" height="26" rx="10" fill="#fff"/><rect x="138" y="178" width="76" height="26" rx="10" fill="#fff"/>
    <path d="M244 0h14v260h-14Z" fill="${C.parede}"/>
    <path d="M276 166h84v66h-84ZM380 166h84v66h-84Z" fill="${C.madeira}"/><path d="M272 200h92v48h-92ZM376 200h92v48h-92Z" fill="${C.parede}"/>
    <path d="M272 216h92v32h-92Z" fill="${C.telha}"/><path d="M376 216h92v32h-92Z" fill="${C.morro}"/>
    <rect x="288" y="184" width="60" height="24" rx="9" fill="#fff"/><rect x="392" y="184" width="60" height="24" rx="9" fill="#fff"/>
    <path d="M370 0v64" stroke="${C.madeira}" stroke-width="3"/><path d="M344 92c0-20 12-30 26-30s26 10 26 30Z" fill="${C.telha}"/><circle cx="370" cy="95" r="7" fill="${C.parede}"/>`,
  // Bangalô isolado, com deque e banheira externa, ao anoitecer
  bangalo: `<rect width="480" height="300" fill="${C.noite}"/><circle cx="402" cy="58" r="20" fill="${C.ceu}"/>
    <g fill="${C.ceu}"><circle cx="60" cy="40" r="2"/><circle cx="120" cy="70" r="2"/><circle cx="320" cy="34" r="2"/><circle cx="350" cy="96" r="2"/><circle cx="452" cy="112" r="2"/><circle cx="28" cy="100" r="2"/></g>
    ${folhagem(40, 240, 90, C.mataEscura)}${folhagem(420, 240, 100, C.mataEscura)}${folhagem(300, 240, 60, '#28594b')}
    <path d="M86 132h170v100H86Z" fill="#e9d3ae"/><path d="M112 156h50v76h-50ZM184 156h50v44h-50Z" fill="${C.luz}"/><path d="M137 156v76M209 156v44" stroke="${C.madeira}" stroke-width="4"/>
    <path d="M54 140L150 44h42l96 96Z" fill="#a8763f"/><path d="M54 140h234l-10 14H64Z" fill="#8a5e30"/><path d="M120 76l-34 62M150 60l-22 78M171 52v86M192 60l22 78M222 76l34 62" stroke="#8a5e30" stroke-width="3" stroke-linecap="round"/>
    <path d="M30 232h420v14H30Z" fill="#c98f5f"/><path d="M50 246v30M130 246v30M210 246v30M290 246v30M370 246v30M430 246v30" stroke="${C.madeira}" stroke-width="8"/><path d="M0 272C140 260 340 264 480 270V300H0Z" fill="${C.mataEscura}"/>
    <path d="M308 182h112c0 34-14 50-34 50h-44c-20 0-34-16-34-50Z" fill="${C.parede}"/><path d="M300 176h128v9H300Z" fill="#fff"/><path d="M312 176c10-10 24-10 34-2 10-8 26-8 36 0 10-6 26-6 34 2Z" fill="${C.espuma}"/>
    <g fill="none" stroke="${C.espuma}" stroke-width="3" stroke-linecap="round" stroke-opacity=".6"><path d="M340 160c-8-10 8-16 0-28M366 158c-8-10 8-16 0-28M392 160c-8-10 8-16 0-28"/></g>`,
};
export const cenaSuite = (id, { classe = '', rotulo = '' } = {}) => quadro(rotulo, classe, SUITES[id]);

const ARTIGOS = {
  // Metade do ano com sol, metade com chuva
  'quando-ir-a-itacare': `<rect width="480" height="300" fill="${C.ceu}"/><path d="M260 0h220v300H220Z" fill="#a9c3c8"/>
    <circle cx="128" cy="96" r="46" fill="${C.sol}"/>
    <path d="M300 128c-26 0-38-18-32-36 5-14 20-20 32-16 6-22 34-32 56-20 12-10 36-8 44 10 22-2 38 12 36 32-2 18-16 30-36 30Z" fill="${C.parede}"/>
    <g stroke="${C.mar}" stroke-width="5" stroke-linecap="round"><path d="M296 148l-8 24M328 148l-8 24M360 148l-8 24M392 148l-8 24M312 184l-6 18M344 184l-6 18M376 184l-6 18"/></g>
    <rect y="206" width="480" height="94" fill="${C.mar}"/><path d="M238 206h242v94H226Z" fill="${C.marFundo}"/>
    <path d="M82 216h92M100 230h58M110 244h40" stroke="${C.luz}" stroke-width="5" stroke-linecap="round"/>
    <path d="M270 226c18-10 36-10 54 0s36 10 54 0 36-10 54 0" fill="none" stroke="${C.espuma}" stroke-width="4" stroke-linecap="round"/>
    <path d="M0 268C120 246 320 252 480 274V300H0Z" fill="${C.areia}"/>`,
  // A Estrada Parque entre o morro e o mar, com o avião chegando
  'como-chegar-a-itacare': `<rect width="480" height="300" fill="${C.ceu}"/><rect y="120" width="480" height="180" fill="${C.mar}"/>
    <path d="M330 142h70M420 158h40M360 176h50" stroke="${C.espuma}" stroke-width="3" stroke-linecap="round"/>
    <path d="M0 74C70 40 150 60 210 96C250 120 290 118 330 124C300 160 340 200 400 232C430 248 440 276 446 300H0Z" fill="${C.morro}"/>
    <path d="M0 150C60 120 120 140 170 170C230 206 280 220 320 300H0Z" fill="${C.mata}"/>
    <path d="M250 112C190 124 160 146 214 170C290 202 330 214 262 300H352C404 232 366 194 262 158C232 148 236 134 272 118Z" fill="#5b6468"/>
    <path d="M250 118C206 132 194 146 238 164C326 200 346 226 306 300" fill="none" stroke="${C.luz}" stroke-width="4" stroke-dasharray="14 12"/>
    <path d="M296 62c26-8 58-14 82-16 12 0 12 10 2 13l-34 9-22 30-10 2 8-26-24 6-10 12-7 1 4-16-8-10 7-2Z" fill="${C.parede}"/>
    <path d="M280 72C220 84 150 92 90 78" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 12"/>
    <path d="M296 214h34l10 16v14h-54v-14Z" fill="${C.telha}"/><path d="M302 219h22l6 10h-34Z" fill="${C.espuma}"/><circle cx="296" cy="245" r="6" fill="${C.noite}"/><circle cx="330" cy="245" r="6" fill="${C.noite}"/>`,
  // O caminho pela mata que abre na Prainha
  'trilhas-e-praias-faceis-em-itacare': `<rect width="480" height="300" fill="${C.ceu}"/><circle cx="244" cy="84" r="26" fill="${C.sol}"/>
    <rect y="124" width="480" height="60" fill="${C.mar}"/><path d="M196 142h50M262 154h44" stroke="${C.espuma}" stroke-width="3" stroke-linecap="round"/>
    <path d="M120 176C200 160 300 162 380 178V210H120Z" fill="${C.areia}"/>
    <path d="M0 40C70 20 150 80 170 130C180 160 176 190 190 210L0 300ZM480 30C400 16 330 70 312 124C302 156 306 190 292 210L480 300Z" fill="${C.morro}"/>
    <path d="M0 200C90 170 180 196 240 196S400 170 480 200V300H0Z" fill="${C.mata}"/>
    <path d="M232 194C270 206 200 222 226 240C250 256 190 276 176 300H312C304 274 292 262 274 246C254 228 286 208 252 194Z" fill="${C.areiaSombra}"/>
    <path d="M0 0h44C70 100 62 210 78 300H0ZM480 0h-52c-16 100-8 210-28 300h80Z" fill="${C.mataEscura}"/>
    <g fill="${C.mataEscura}"><path d="M30 0C90 10 150 40 168 92C120 70 70 62 34 66ZM450 0C390 14 340 42 322 88C366 70 410 62 446 66Z"/></g>
    <g fill="${C.mata}"><path d="M60 300C70 250 104 226 146 222C132 250 128 276 130 300ZM420 300C412 254 380 230 340 226C352 252 356 278 352 300Z"/></g>
    <path d="M196 272l14-4M216 252l12-3M262 268l14 3" stroke="${C.tronco}" stroke-width="5" stroke-linecap="round"/>`,
};
export const cenaArtigo = (slug, { classe = '', rotulo = '' } = {}) => quadro(rotulo, classe, ARTIGOS[slug]);
