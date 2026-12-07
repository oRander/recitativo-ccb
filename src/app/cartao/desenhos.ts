/**
 * Pequenas ilustrações vetoriais usadas nos modelos.
 * Coordenadas em milímetros (o cartão tem 105 × 59,4 mm).
 */

const n = (v: number) => Math.round(v * 100) / 100;

export function flor(x: number, y: number, r: number, petala: string, miolo: string, giro = 0): string {
  let s = '';
  for (let i = 0; i < 5; i++) {
    s += `<ellipse cx="${n(x)}" cy="${n(y - r * 0.55)}" rx="${n(r * 0.4)}" ry="${n(r * 0.58)}" fill="${petala}" transform="rotate(${giro + i * 72} ${n(x)} ${n(y)})"/>`;
  }
  return s + `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.26)}" fill="${miolo}"/>`;
}

export function folha(x: number, y: number, tam: number, angulo: number, cor: string): string {
  return `<path d="M0 0Q${n(tam / 2)} ${n(-tam / 3.2)} ${n(tam)} 0Q${n(tam / 2)} ${n(tam / 3.2)} 0 0Z" fill="${cor}" transform="translate(${n(x)} ${n(y)}) rotate(${angulo})"/>`;
}

export function borboleta(x: number, y: number, s: number, cor: string, giro = 0): string {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${giro}) scale(${s})">` +
    `<ellipse cx="-1.1" cy="-0.9" rx="1.15" ry="1.5" fill="${cor}" transform="rotate(-30 -1.1 -0.9)"/>` +
    `<ellipse cx="1.1" cy="-0.9" rx="1.15" ry="1.5" fill="${cor}" transform="rotate(30 1.1 -0.9)"/>` +
    `<ellipse cx="-0.8" cy="0.9" rx="0.75" ry="1" fill="${cor}" opacity=".75" transform="rotate(30 -0.8 0.9)"/>` +
    `<ellipse cx="0.8" cy="0.9" rx="0.75" ry="1" fill="${cor}" opacity=".75" transform="rotate(-30 0.8 0.9)"/>` +
    `<rect x="-0.12" y="-1.3" width="0.24" height="2.6" rx="0.12" fill="#5a4a55"/></g>`;
}

export function estrela(x: number, y: number, r: number, cor: string): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const raio = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${n(x + raio * Math.cos(a))},${n(y + raio * Math.sin(a))}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${cor}"/>`;
}

export function nuvem(x: number, y: number, s: number, fundo: string, contorno: string): string {
  const c = [[0, 0, 1.6], [1.9, -0.7, 2], [3.9, 0, 1.5], [1.9, 0.6, 1.5]];
  const circulos = (fill: string, stroke: string, sw: number) => c
    .map(([dx, dy, r]) => `<circle cx="${n(x + dx * s)}" cy="${n(y + dy * s)}" r="${n(r * s)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`)
    .join('');
  // contorno por baixo e preenchimento por cima: só a silhueta externa fica com borda
  return circulos(contorno, contorno, 0.5) + circulos(fundo, 'none', 0);
}

export function hexagono(x: number, y: number, r: number, fill: string, stroke: string): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    pts.push(`${n(x + r * Math.cos(a))},${n(y + r * Math.sin(a))}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="0.22"/>`;
}

export function favo(x: number, y: number, r: number, cheios: boolean[]): string {
  const w = r * 1.5;
  const h = r * Math.sqrt(3);
  const pos = [[0, 0], [w, h / 2], [0, h], [w, -h / 2], [-w, h / 2], [w, h * 1.5], [-w, -h / 2]];
  return pos
    .slice(0, cheios.length)
    .map(([dx, dy], i) => hexagono(x + dx, y + dy, r * 0.94, cheios[i] ? '#f7c948' : '#fdecb2', '#d9a521'))
    .join('');
}

export function abelha(x: number, y: number, s: number, giro = 0): string {
  const rx = 1.7, ry = 1.15;
  let listras = '';
  for (const dx of [-0.35, 0.45]) {
    const meia = ry * Math.sqrt(1 - (dx / rx) ** 2);
    listras += `<line x1="${dx}" y1="${n(-meia)}" x2="${dx}" y2="${n(meia)}" stroke="#3b2c14" stroke-width="0.38"/>`;
  }
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${giro}) scale(${s})">` +
    `<ellipse cx="-0.3" cy="-1.3" rx="0.95" ry="0.7" fill="#ffffff" stroke="#9fb9c9" stroke-width="0.15" transform="rotate(-25 -0.3 -1.3)"/>` +
    `<ellipse cx="0.6" cy="-1.25" rx="0.85" ry="0.6" fill="#ffffff" stroke="#9fb9c9" stroke-width="0.15" transform="rotate(20 0.6 -1.25)"/>` +
    `<ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="#f6c21c" stroke="#3b2c14" stroke-width="0.18"/>` +
    listras +
    `<circle cx="-1.9" cy="-0.1" r="0.72" fill="#3b2c14"/>` +
    `<circle cx="-2.1" cy="-0.3" r="0.16" fill="#fff"/>` +
    `<path d="M1.65 0L2.35 0.1L1.65 0.3Z" fill="#3b2c14"/></g>`;
}

export function sol(x: number, y: number, r: number, cor: string): string {
  let raios = '';
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i;
    raios += `<line x1="${n(x + Math.cos(a) * r * 1.35)}" y1="${n(y + Math.sin(a) * r * 1.35)}" x2="${n(x + Math.cos(a) * r * 1.85)}" y2="${n(y + Math.sin(a) * r * 1.85)}" stroke="${cor}" stroke-width="0.4" stroke-linecap="round"/>`;
  }
  return raios + `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${cor}"/>`;
}

export function ovelha(x: number, y: number, s: number): string {
  const la = [[0, 0, 1.6], [1.8, -0.4, 1.7], [3.6, 0, 1.6], [0.9, 1.2, 1.5], [2.8, 1.2, 1.5], [1.8, -1.6, 1.3]];
  const corpo = (fill: string, extra: number) => la
    .map(([dx, dy, r]) => `<circle cx="${n(dx)}" cy="${n(dy)}" r="${n(r + extra)}" fill="${fill}"/>`)
    .join('');
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${s})">` +
    ['0.4', '1.3', '2.6', '3.3'].map((lx) => `<rect x="${lx}" y="1.8" width="0.55" height="2.2" rx="0.25" fill="#4b4b4b"/>`).join('') +
    corpo('#9a9a9a', 0.2) + corpo('#ffffff', 0) +
    `<ellipse cx="-1.2" cy="0.4" rx="1.15" ry="1.5" fill="#4b4b4b" transform="rotate(25 -1.2 0.4)"/>` +
    `<ellipse cx="-0.6" cy="-0.6" rx="0.75" ry="0.35" fill="#4b4b4b" transform="rotate(-30 -0.6 -0.6)"/>` +
    `<circle cx="-1.45" cy="0.2" r="0.22" fill="#fff"/>` +
    `<circle cx="-0.5" cy="-1.1" r="0.9" fill="#ffffff"/></g>`;
}

/** Pauta musical levemente curvada com clave de sol e algumas notas. */
export function pauta(x1: number, y: number, x2: number, curva: number, cor: string, notas: number[]): string {
  const meio = (x1 + x2) / 2;
  let s = '';
  for (let i = 0; i < 5; i++) {
    const yy = y + i * 0.85;
    s += `<path d="M${n(x1)} ${n(yy)}Q${n(meio)} ${n(yy - curva)} ${n(x2)} ${n(yy)}" fill="none" stroke="${cor}" stroke-width="0.12"/>`;
  }
  s += `<text x="${n(x1 + 0.3)}" y="${n(y + 3.9)}" font-family="Noto Music" font-size="5.8" fill="${cor}">\u{1D11E}</text>`;
  // notas: posição relativa (0..1) ao longo da pauta, alternando alturas
  notas.forEach((t, i) => {
    const xx = x1 + (x2 - x1) * t;
    const base = y + (1 - (2 * t - 1) ** 2) * -curva; // altura aproximada da curva
    const yy = base + [2.55, 1.7, 2.1, 1.3, 2.4][i % 5];
    s += `<ellipse cx="${n(xx)}" cy="${n(yy)}" rx="0.62" ry="0.44" fill="${cor}" transform="rotate(-22 ${n(xx)} ${n(yy)})"/>`;
    s += `<line x1="${n(xx + 0.56)}" y1="${n(yy)}" x2="${n(xx + 0.56)}" y2="${n(yy - 2.4)}" stroke="${cor}" stroke-width="0.14"/>`;
  });
  return s;
}

export function nota(x: number, y: number, tam: number, cor: string, dupla = false): string {
  return `<text x="${n(x)}" y="${n(y)}" font-family="Noto Music" font-size="${tam}" fill="${cor}">${dupla ? '♫' : '♪'}</text>`;
}

export function losango(x: number, y: number, r: number, cor: string): string {
  return `<path d="M${n(x)} ${n(y - r)}L${n(x + r)} ${n(y)}L${n(x)} ${n(y + r)}L${n(x - r)} ${n(y)}Z" fill="${cor}"/>`;
}

export function moldura(inset: number, cor: string, espessura: number, raio = 0, tracejado = ''): string {
  return `<rect x="${inset}" y="${inset}" width="${n(105 - inset * 2)}" height="${n(59.4 - inset * 2)}" rx="${raio}" fill="none" stroke="${cor}" stroke-width="${espessura}"${tracejado ? ` stroke-dasharray="${tracejado}" stroke-linecap="round"` : ''}/>`;
}

export function coracao(x: number, y: number, s: number, cor: string, giro = 0): string {
  return `<path d="M0 1.2C-2 -0.2 -1.1 -1.9 0 -0.7C1.1 -1.9 2 -0.2 0 1.2Z" fill="${cor}" transform="translate(${n(x)} ${n(y)}) rotate(${giro}) scale(${s})"/>`;
}

export function girassol(x: number, y: number, r: number): string {
  let s = '';
  for (let i = 0; i < 14; i++) {
    const g = (360 / 14) * i;
    s += `<ellipse cx="${n(x)}" cy="${n(y - r * 0.62)}" rx="${n(r * 0.2)}" ry="${n(r * 0.42)}" fill="${i % 2 ? '#f2b705' : '#f8c93a'}" transform="rotate(${n(g)} ${n(x)} ${n(y)})"/>`;
  }
  s += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.4)}" fill="#6b4423"/>`;
  for (let i = 0; i < 7; i++) {
    const a = (Math.PI * 2 * i) / 7;
    s += `<circle cx="${n(x + Math.cos(a) * r * 0.22)}" cy="${n(y + Math.sin(a) * r * 0.22)}" r="${n(r * 0.05)}" fill="#a0703f"/>`;
  }
  return s;
}

export function arcoIris(x: number, y: number, r: number, faixa: number): string {
  const cores = ['#f4a3a0', '#f9c48b', '#f9e08b', '#b5dba4', '#a3c9ec', '#c8b0e8'];
  return cores.map((cor, i) => {
    const raio = r - i * faixa;
    return `<path d="M${n(x - raio)} ${n(y)}A${n(raio)} ${n(raio)} 0 0 1 ${n(x + raio)} ${n(y)}" fill="none" stroke="${cor}" stroke-width="${n(faixa * 1.02)}"/>`;
  }).join('');
}

/** Galho com folhas alternadas ao longo de uma curva quadrática. */
export function galho(x1: number, y1: number, cx: number, cy: number, x2: number, y2: number, cor: string, folhaCor: string, qtd = 6, tam = 2.6): string {
  let s = `<path d="M${n(x1)} ${n(y1)}Q${n(cx)} ${n(cy)} ${n(x2)} ${n(y2)}" fill="none" stroke="${cor}" stroke-width="0.25" stroke-linecap="round"/>`;
  for (let i = 1; i <= qtd; i++) {
    const t = i / (qtd + 1);
    const px = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t ** 2 * x2;
    const py = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t ** 2 * y2;
    const dx = 2 * (1 - t) * (cx - x1) + 2 * t * (x2 - cx);
    const dy = 2 * (1 - t) * (cy - y1) + 2 * t * (y2 - cy);
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    s += folha(px, py, tam * (1 - t * 0.35), ang + (i % 2 ? -55 : 55), folhaCor);
  }
  return s;
}

/** Ramo de eucalipto: folhas redondas. */
export function eucalipto(x1: number, y1: number, x2: number, y2: number, cor: string, folhaCor: string, qtd = 5): string {
  let s = `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${cor}" stroke-width="0.22" stroke-linecap="round"/>`;
  for (let i = 0; i < qtd; i++) {
    const t = (i + 0.6) / qtd;
    const px = x1 + (x2 - x1) * t;
    const py = y1 + (y2 - y1) * t;
    const lado = i % 2 ? 1 : -1;
    const nx = -(y2 - y1), ny = x2 - x1;
    const len = Math.hypot(nx, ny);
    const r = 1.25 * (1 - t * 0.35);
    s += `<circle cx="${n(px + (nx / len) * r * 0.9 * lado)}" cy="${n(py + (ny / len) * r * 0.9 * lado)}" r="${n(r)}" fill="${folhaCor}"/>`;
  }
  return s;
}

export function biblia(x: number, y: number, s: number, cor: string): string {
  let linhas = '';
  for (let i = 0; i < 4; i++) {
    const yy = -1.6 + i * 0.9;
    linhas += `<path d="M-5 ${n(yy)}Q-3 ${n(yy - 0.5)} -0.9 ${n(yy)}M0.9 ${n(yy)}Q3 ${n(yy - 0.5)} 5 ${n(yy)}" fill="none" stroke="${cor}" stroke-width="0.12" opacity=".55"/>`;
  }
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${s})">` +
    `<path d="M0 -2.6Q-3.2 -3.8 -6.2 -2.8V2.8Q-3.2 1.8 0 3Q3.2 1.8 6.2 2.8V-2.8Q3.2 -3.8 0 -2.6Z" fill="#fff" stroke="${cor}" stroke-width="0.3" stroke-linejoin="round"/>` +
    `<path d="M-6.2 2.8V3.6Q-3.2 2.6 0 3.8Q3.2 2.6 6.2 3.6V2.8" fill="none" stroke="${cor}" stroke-width="0.3" stroke-linejoin="round"/>` +
    `<line x1="0" y1="-2.6" x2="0" y2="3.8" stroke="${cor}" stroke-width="0.25"/>` +
    linhas +
    `<path d="M1.4 -2.5V0.6L2 0.1L2.6 0.6V-2.3" fill="#c0392b"/></g>`;
}

export function raios(x: number, y: number, r1: number, r2: number, cor: string, de = 200, ate = 340, qtd = 9): string {
  let s = '';
  for (let i = 0; i < qtd; i++) {
    const a = ((de + ((ate - de) * i) / (qtd - 1)) * Math.PI) / 180;
    s += `<line x1="${n(x + Math.cos(a) * r1)}" y1="${n(y + Math.sin(a) * r1)}" x2="${n(x + Math.cos(a) * r2)}" y2="${n(y + Math.sin(a) * r2)}" stroke="${cor}" stroke-width="0.22" stroke-linecap="round"/>`;
  }
  return s;
}

export function ondas(x1: number, x2: number, y: number, amp: number, passo: number, cor: string, preenchimento = 'none', base = 0): string {
  let d = `M${n(x1)} ${n(y)}`;
  for (let x = x1; x < x2; x += passo) {
    d += `Q${n(x + passo / 4)} ${n(y - amp)} ${n(x + passo / 2)} ${n(y)}T${n(Math.min(x + passo, x2))} ${n(y)}`;
  }
  if (preenchimento !== 'none') d += `V${n(base)}H${n(x1)}Z`;
  return `<path d="${d}" fill="${preenchimento}" stroke="${cor}" stroke-width="0.3" stroke-linecap="round"/>`;
}

export function barco(x: number, y: number, s: number): string {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${s})">` +
    `<line x1="0" y1="0" x2="0" y2="-5.2" stroke="#6b4f3a" stroke-width="0.25"/>` +
    `<path d="M0.3 -5L3.4 -0.6H0.3Z" fill="#fff" stroke="#2c6e91" stroke-width="0.2" stroke-linejoin="round"/>` +
    `<path d="M-0.3 -4.4L-2.6 -0.6H-0.3Z" fill="#f2a65a" stroke="#c97a2f" stroke-width="0.2" stroke-linejoin="round"/>` +
    `<path d="M-3.6 0H3.8L2.8 1.4H-2.6Z" fill="#c8553d"/>` +
    `<path d="M0 -5.2L1.3 -4.8L0 -4.4Z" fill="#2c6e91"/></g>`;
}

export function gaivota(x: number, y: number, s: number, cor: string): string {
  return `<path d="M-1.2 0Q-0.6 -0.7 0 0Q0.6 -0.7 1.2 0" fill="none" stroke="${cor}" stroke-width="${n(0.22 / s)}" stroke-linecap="round" transform="translate(${n(x)} ${n(y)}) scale(${s})"/>`;
}

/** Violino estilizado, desenhado de pé e girado. */
export function violino(x: number, y: number, s: number, giro: number): string {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${giro}) scale(${s})">` +
    `<rect x="-0.32" y="-8.4" width="0.64" height="6.2" rx="0.2" fill="#2e1d12"/>` +
    `<circle cx="0" cy="-8.6" r="0.55" fill="#5a3418"/>` +
    `<path d="M0 -2.9C-1.3 -2.9 -1.9 -2.3 -1.9 -1.4C-1.9 -0.7 -1.2 -0.4 -1.2 0.2C-1.2 0.8 -2.2 1.1 -2.2 2.2C-2.2 3.5 -1.2 4.1 0 4.1C1.2 4.1 2.2 3.5 2.2 2.2C2.2 1.1 1.2 0.8 1.2 0.2C1.2 -0.4 1.9 -0.7 1.9 -1.4C1.9 -2.3 1.3 -2.9 0 -2.9Z" fill="#b8662b" stroke="#5a3418" stroke-width="0.14"/>` +
    `<path d="M-0.7 -0.2Q-0.9 0.6 -0.6 1.4M0.7 -0.2Q0.9 0.6 0.6 1.4" fill="none" stroke="#2e1d12" stroke-width="0.12" stroke-linecap="round"/>` +
    `<rect x="-0.75" y="1.7" width="1.5" height="0.22" fill="#e9d2a6"/>` +
    `<path d="M-0.45 3.9L0.45 3.9L0.3 2.8L-0.3 2.8Z" fill="#2e1d12"/>` +
    ['-0.21', '-0.07', '0.07', '0.21'].map((sx) => `<line x1="${sx}" y1="-8" x2="${sx}" y2="3" stroke="#f2e6cf" stroke-width="0.035"/>`).join('') +
    `<line x1="-2.3" y1="3.6" x2="3" y2="-6.4" stroke="#6b4a2b" stroke-width="0.16" stroke-linecap="round"/>` +
    `<line x1="-2.1" y1="3.8" x2="3.2" y2="-6.2" stroke="#e8dcc4" stroke-width="0.07"/></g>`;
}

/** Arabesco de canto. sx/sy = ±1 espelham para cada canto. */
export function cantoneira(x: number, y: number, s: number, sx: 1 | -1, sy: 1 | -1, cor: string): string {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s * sx)} ${n(s * sy)})" fill="none" stroke="${cor}" stroke-linecap="round">` +
    `<path d="M0 9C0 3.5 3.5 0 9 0" stroke-width="0.32"/>` +
    `<path d="M1.4 7.4C1.4 3.8 3.8 1.4 7.4 1.4" stroke-width="0.14"/>` +
    `<path d="M9 0C10.6 0 11.3 1.5 10.4 2.3C9.8 2.8 9 2.3 9.3 1.7" stroke-width="0.26"/>` +
    `<path d="M0 9C0 10.6 1.5 11.3 2.3 10.4C2.8 9.8 2.3 9 1.7 9.3" stroke-width="0.26"/>` +
    `<path d="M2.6 2.6C3.8 3.8 5.2 3.4 5.1 2.2C5 1.4 4 1.3 3.8 2" stroke-width="0.2"/>` +
    `<circle cx="1.2" cy="1.2" r="0.5" fill="${cor}" stroke="none"/></g>`;
}

/** Teclado de piano na horizontal. */
export function teclado(x1: number, x2: number, y: number, altura: number, largura = 2.4): string {
  const qtd = Math.floor((x2 - x1) / largura);
  const inicio = x1 + ((x2 - x1) - qtd * largura) / 2;
  let brancas = '';
  let pretas = '';
  for (let i = 0; i < qtd; i++) {
    const x = inicio + i * largura;
    brancas += `<rect x="${n(x)}" y="${n(y)}" width="${n(largura)}" height="${n(altura)}" fill="#fff" stroke="#2a2a2a" stroke-width="0.16"/>`;
    // teclas pretas depois de dó, ré, fá, sol e lá
    if ([0, 1, 3, 4, 5].includes(i % 7) && i < qtd - 1) {
      pretas += `<rect x="${n(x + largura * 0.68)}" y="${n(y)}" width="${n(largura * 0.64)}" height="${n(altura * 0.6)}" rx="0.15" fill="#1e1e1e"/>`;
    }
  }
  return brancas + pretas;
}

export function trompete(x: number, y: number, s: number, giro: number, cor = '#d1a22e', escuro = '#8a6a1c'): string {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${giro}) scale(${s})" stroke-linejoin="round">` +
    `<path d="M1.6 0.9H8.2Q9.4 0.9 9.4 2.1Q9.4 3.3 8.2 3.3H3.6Q2.4 3.3 2.4 2.1Q2.4 0.9 3.6 0.9" fill="none" stroke="${cor}" stroke-width="0.5"/>` +
    `<line x1="-0.6" y1="0" x2="10.6" y2="0" stroke="${cor}" stroke-width="0.55"/>` +
    `<path d="M-1.4 -0.45H-0.4V0.45H-1.4Z" fill="${escuro}"/>` +
    ['4.4', '5.6', '6.8'].map((vx) => `<rect x="${vx}" y="-1.9" width="0.62" height="2.5" rx="0.15" fill="${cor}" stroke="${escuro}" stroke-width="0.1"/><circle cx="${n(Number(vx) + 0.31)}" cy="-2.15" r="0.42" fill="${escuro}"/>`).join('') +
    `<path d="M10.4 -0.35L14.2 -2.3Q14.9 0 14.2 2.3L10.4 0.35Z" fill="${cor}" stroke="${escuro}" stroke-width="0.12"/>` +
    `<ellipse cx="14.25" cy="0" rx="0.35" ry="2.3" fill="${escuro}"/></g>`;
}

export function espigaTrigo(x: number, y: number, comprimento: number, angulo: number, cor: string): string {
  let graos = '';
  const n_ = 7;
  for (let i = 0; i < n_; i++) {
    const t = 0.45 + (i / n_) * 0.5;
    const px = comprimento * t;
    const tam = 0.95 * (1 - (i / n_) * 0.35);
    graos += `<ellipse cx="${n(px)}" cy="${n(-0.55)}" rx="${n(tam)}" ry="${n(tam * 0.45)}" fill="${cor}" transform="rotate(-32 ${n(px)} -0.55)"/>`;
    graos += `<ellipse cx="${n(px)}" cy="${n(0.55)}" rx="${n(tam)}" ry="${n(tam * 0.45)}" fill="${cor}" transform="rotate(32 ${n(px)} 0.55)"/>`;
  }
  graos += `<ellipse cx="${n(comprimento * 0.98)}" cy="0" rx="0.8" ry="0.35" fill="${cor}"/>`;
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${angulo})">` +
    `<line x1="0" y1="0" x2="${n(comprimento * 0.95)}" y2="0" stroke="${cor}" stroke-width="0.22" stroke-linecap="round"/>` +
    graos + `</g>`;
}

export function cachoUva(x: number, y: number, s: number, cor = '#7b4c8f'): string {
  const pos = [[-1.5, 0], [0, 0], [1.5, 0], [-0.75, 1.3], [0.75, 1.3], [-1.5, -0.05], [0, 2.6], [-2.2, -1.2], [2.2, -1.2]];
  const usados = [[-2.2, -1.2], [-0.75, -1.2], [0.75, -1.2], [2.2, -1.2], ...pos.slice(0, 5), [0, 2.6]];
  let s_ = '';
  for (const [dx, dy] of usados) {
    s_ += `<circle cx="${n(dx)}" cy="${n(dy)}" r="0.82" fill="${cor}"/><circle cx="${n(dx - 0.25)}" cy="${n(dy - 0.28)}" r="0.2" fill="#fff" opacity=".45"/>`;
  }
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${s})">` +
    `<path d="M0 -2Q0.2 -3 1 -3.6" fill="none" stroke="#6b4f2a" stroke-width="0.3" stroke-linecap="round"/>` +
    s_ + `</g>`;
}

export function folhaVideira(x: number, y: number, s: number, giro: number, cor = '#7fa65a'): string {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${giro}) scale(${s})">` +
    `<path d="M0 0C-1 -0.6 -2.6 -0.2 -2.8 -1.4C-2.2 -1.6 -2.2 -2.4 -1.4 -2.4C-1.4 -3.2 -0.4 -3.4 0 -4C0.4 -3.4 1.4 -3.2 1.4 -2.4C2.2 -2.4 2.2 -1.6 2.8 -1.4C2.6 -0.2 1 -0.6 0 0Z" fill="${cor}"/>` +
    `<path d="M0 0V-3.2M0 -1.2L-1.8 -1.8M0 -1.2L1.8 -1.8" stroke="#5c8240" stroke-width="0.12" fill="none"/></g>`;
}

export function gavinha(x: number, y: number, s: number, cor = '#7fa65a'): string {
  return `<path d="M0 0C1 -0.6 1.8 0 1.6 0.8C1.4 1.4 0.6 1.3 0.7 0.7C0.8 0.3 1.2 0.4 1.2 0.6" fill="none" stroke="${cor}" stroke-width="${n(0.14 / s)}" stroke-linecap="round" transform="translate(${n(x)} ${n(y)}) scale(${s})"/>`;
}

export function lavanda(x: number, y: number, comprimento: number, angulo: number): string {
  let botoes = '';
  for (let i = 0; i < 9; i++) {
    const t = 0.55 + (i / 9) * 0.45;
    const px = comprimento * t;
    const lado = i % 2 ? 1 : -1;
    botoes += `<ellipse cx="${n(px)}" cy="${n(lado * 0.38)}" rx="0.5" ry="0.32" fill="${i % 3 ? '#9b7fd1' : '#b49be0'}" transform="rotate(${lado * 30} ${n(px)} ${n(lado * 0.38)})"/>`;
  }
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${angulo})">` +
    `<line x1="0" y1="0" x2="${n(comprimento)}" y2="0" stroke="#7d9a6a" stroke-width="0.2" stroke-linecap="round"/>` +
    folha(comprimento * 0.2, 0, 2, -28, '#9ab58a') +
    botoes + `</g>`;
}

export function balao(x: number, y: number, r: number, cor: string): string {
  return `<path d="M${n(x)} ${n(y + r * 1.2)}q${n(r * 0.5)} ${n(r * 0.8)} 0 ${n(r * 1.6)}t0 ${n(r * 1.6)}" fill="none" stroke="#9a9a9a" stroke-width="0.14"/>` +
    `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r)}" ry="${n(r * 1.2)}" fill="${cor}"/>` +
    `<path d="M${n(x - r * 0.18)} ${n(y + r * 1.32)}L${n(x)} ${n(y + r * 1.15)}L${n(x + r * 0.18)} ${n(y + r * 1.32)}Z" fill="${cor}"/>` +
    `<ellipse cx="${n(x - r * 0.38)}" cy="${n(y - r * 0.45)}" rx="${n(r * 0.18)}" ry="${n(r * 0.32)}" fill="#fff" opacity=".55" transform="rotate(25 ${n(x - r * 0.38)} ${n(y - r * 0.45)})"/>`;
}

export function joaninha(x: number, y: number, s: number, giro = 0): string {
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${giro}) scale(${s})">` +
    `<path d="M-0.4 -1.9Q-0.9 -2.8 -1.4 -2.9M0.4 -1.9Q0.9 -2.8 1.4 -2.9" fill="none" stroke="#2a2a2a" stroke-width="0.14" stroke-linecap="round"/>` +
    `<circle cx="0" cy="-1.5" r="0.85" fill="#2a2a2a"/>` +
    `<circle cx="0" cy="0.2" r="1.75" fill="#e2483d"/>` +
    `<line x1="0" y1="-1.55" x2="0" y2="1.95" stroke="#2a2a2a" stroke-width="0.14"/>` +
    [[-0.8, -0.4, 0.34], [0.8, -0.4, 0.34], [-0.9, 0.8, 0.3], [0.9, 0.8, 0.3], [-0.3, 1.4, 0.2], [0.3, 1.4, 0.2]]
      .map(([dx, dy, r]) => `<circle cx="${dx}" cy="${dy}" r="${r}" fill="#2a2a2a"/>`).join('') +
    `<circle cx="-0.3" cy="-1.7" r="0.16" fill="#fff"/><circle cx="0.3" cy="-1.7" r="0.16" fill="#fff"/></g>`;
}

export function lua(x: number, y: number, r: number, cor: string, fundo = '#fff'): string {
  return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${cor}"/><circle cx="${n(x + r * 0.45)}" cy="${n(y - r * 0.25)}" r="${n(r * 0.85)}" fill="${fundo}"/>`;
}
