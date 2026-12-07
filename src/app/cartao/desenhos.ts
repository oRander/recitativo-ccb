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
  return `<rect x="${inset}" y="${inset}" width="${n(105 - inset * 2)}" height="${n(59.4 - inset * 2)}" rx="${raio}" fill="none" stroke="${cor}" stroke-width="${espessura}"${tracejado ? ` stroke-dasharray="${tracejado}"` : ''}/>`;
}
