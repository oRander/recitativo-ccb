import { Modelo } from './modelos';

/** Tamanho do cartão em milímetros: 10 por folha A4 (2 × 5). */
export const CARTAO_L = 105;
export const CARTAO_A = 59.4;

export interface DadosCartao {
  livro: string;
  capitulo: number;
  verso: number;
  texto: string;
  /** Data já formatada por extenso. */
  data: string;
  auxiliar: string;
  comum: string;
}

const TITULO = 'CONGREGAÇÃO CRISTÃ NO BRASIL';

/* ------------------------------------------------------------------ fontes */

export const FONTES = [
  { familia: 'Cormorant Garamond', peso: '700', estilo: 'normal', arquivo: 'cormorant-700.woff2' },
  { familia: 'Cormorant Garamond', peso: '500', estilo: 'normal', arquivo: 'cormorant-500.woff2' },
  { familia: 'Montserrat', peso: '500', estilo: 'normal', arquivo: 'montserrat-500.woff2' },
  { familia: 'Montserrat', peso: '700', estilo: 'normal', arquivo: 'montserrat-700.woff2' },
  { familia: 'Dancing Script', peso: '600', estilo: 'normal', arquivo: 'dancing-600.woff2' },
  { familia: 'Lora', peso: '400', estilo: 'normal', arquivo: 'lora-400.woff2' },
  { familia: 'Lora', peso: '400', estilo: 'italic', arquivo: 'lora-400i.woff2' },
  { familia: 'Noto Music', peso: '400', estilo: 'normal', arquivo: 'noto-music.woff2' },
];

function urlFonte(arquivo: string): string {
  return new URL(`fonts/${arquivo}`, document.baseURI).href;
}

let fontesCarregadas: Promise<void> | null = null;

/** Registra as fontes no documento (para a prévia e para medir textos). */
export function carregarFontes(): Promise<void> {
  fontesCarregadas ??= Promise.all(
    FONTES.map(async (f) => {
      const face = new FontFace(f.familia, `url(${urlFonte(f.arquivo)})`, { weight: f.peso, style: f.estilo });
      (document.fonts as unknown as Set<FontFace>).add(await face.load());
    }),
  ).then(() => undefined);
  return fontesCarregadas;
}

let cssEmbutido: Promise<string> | null = null;

/** @font-face com as fontes em base64, necessário para rasterizar o SVG. */
function fontesEmbutidas(): Promise<string> {
  cssEmbutido ??= Promise.all(
    FONTES.map(async (f) => {
      const blob = await (await fetch(urlFonte(f.arquivo))).blob();
      const dataUrl = await new Promise<string>((ok, erro) => {
        const leitor = new FileReader();
        leitor.onload = () => ok(leitor.result as string);
        leitor.onerror = erro;
        leitor.readAsDataURL(blob);
      });
      return `@font-face{font-family:'${f.familia}';font-weight:${f.peso};font-style:${f.estilo};src:url(${dataUrl}) format('woff2');}`;
    }),
  ).then((regras) => regras.join(''));
  return cssEmbutido;
}

/* ---------------------------------------------------------------- medição */

const ctx = document.createElement('canvas').getContext('2d')!;

function largura(texto: string, familia: string, peso: string, tamanho: number, italico = false): number {
  ctx.font = `${italico ? 'italic ' : ''}${peso} 100px "${familia}"`;
  return (ctx.measureText(texto).width / 100) * tamanho;
}

/** Reduz o tamanho da fonte até o texto caber na largura. */
function caber(texto: string, familia: string, peso: string, tamanho: number, max: number): number {
  const w = largura(texto, familia, peso, tamanho);
  return w > max ? tamanho * (max / w) : tamanho;
}

function quebrarLinhas(texto: string, familia: string, peso: string, tamanho: number, max: number, italico: boolean): string[] {
  const linhas: string[] = [];
  let atual = '';
  for (const palavra of texto.split(/\s+/).filter(Boolean)) {
    const tentativa = atual ? `${atual} ${palavra}` : palavra;
    if (atual && largura(tentativa, familia, peso, tamanho, italico) > max) {
      linhas.push(atual);
      atual = palavra;
    } else {
      atual = tentativa;
    }
  }
  if (atual) linhas.push(atual);
  return linhas;
}

/* ----------------------------------------------------------------- helpers */

const r2 = (v: number) => Math.round(v * 100) / 100;

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function texto(x: number, y: number, conteudo: string, familia: string, peso: string, tamanho: number, cor: string,
  ancora: 'start' | 'middle' | 'end' = 'start', italico = false): string {
  return `<text x="${r2(x)}" y="${r2(y)}" font-family="${familia}" font-weight="${peso}"${italico ? ' font-style="italic"' : ''} font-size="${r2(tamanho)}" fill="${cor}" text-anchor="${ancora}">${esc(conteudo)}</text>`;
}

function linha(x1: number, x2: number, y: number, cor: string): string {
  return `<line x1="${r2(x1)}" y1="${r2(y)}" x2="${r2(x2)}" y2="${r2(y)}" stroke="${cor}" stroke-width="0.18"/>`;
}

const ROTULO_TAM = 2.3;
const VALOR_TAM = 2.85;

function rotulo(m: Modelo, x: number, y: number, s: string): [string, number] {
  return [texto(x, y, s, 'Montserrat', '500', ROTULO_TAM, m.cores.rotulo), x + largura(s, 'Montserrat', '500', ROTULO_TAM)];
}

/** Campo "RÓTULO: ________ valor" e devolve o SVG. */
function campo(m: Modelo, y: number, nome: string, fim: number, valor = '', script = false): string {
  const [svgRotulo, depois] = rotulo(m, m.esquerda, y, nome);
  const inicio = depois + 1;
  let s = svgRotulo + linha(inicio, fim, y + 0.6, m.cores.linha);
  if (valor) {
    const disponivel = fim - inicio - 2;
    if (script) {
      const tam = caber(valor, 'Dancing Script', '600', 4.1, disponivel);
      s += texto(inicio + 1.5, y - 0.15, valor, 'Dancing Script', '600', tam, m.cores.valor);
    } else {
      const tam = caber(valor, 'Montserrat', '700', VALOR_TAM, disponivel);
      s += texto(inicio + 1.5, y - 0.15, valor, 'Montserrat', '700', tam, m.cores.valor);
    }
  }
  return s;
}

/** Linha "CAPÍTULO: __ VERSOS: __ AO __". */
function campoCapitulo(m: Modelo, y: number, fim: number, capitulo: string, verso: string): string {
  let s = '';
  let x = m.esquerda;
  const pedacos: [string, number, string][] = [
    ['CAPÍTULO:', 12, capitulo],
    ['VERSOS:', 11, verso],
    ['AO', 0, verso],
  ];
  pedacos.forEach(([nome, larg, valor], i) => {
    const [svg, depois] = rotulo(m, x, y, nome);
    const ini = depois + 1;
    const end = i === pedacos.length - 1 ? Math.max(fim, ini + 9) : ini + larg;
    s += svg + linha(ini, end, y + 0.6, m.cores.linha);
    if (valor) {
      const meio = i === pedacos.length - 1 ? ini + Math.min(end - ini, 12) / 2 : (ini + end) / 2;
      s += texto(meio, y - 0.15, valor, 'Montserrat', '700', VALOR_TAM, m.cores.valor, 'middle');
    }
    x = end + 2.4;
  });
  return s;
}

/* ----------------------------------------------------------------- frente */

export function frenteSvg(m: Modelo, d: DadosCartao): string {
  const partes: string[] = [`<rect width="${CARTAO_L}" height="${CARTAO_A}" fill="#fff"/>`, m.frente];

  const tituloY = 10.4;
  const [fonteT, pesoT, baseT] = m.tituloSans ? ['Montserrat', '700', 3.5] as const : ['Cormorant Garamond', '700', 4.9] as const;
  const tamTitulo = caber(TITULO, fonteT, pesoT, baseT, m.tituloMax);
  partes.push(texto(52.5, tituloY, TITULO, fonteT, pesoT, tamTitulo, m.cores.titulo, 'middle'));

  let proxY = tituloY;
  if (m.divisor) {
    proxY += 2.3;
    partes.push(
      linha(38, 50.6, proxY, m.divisor) + linha(54.4, 67, proxY, m.divisor) +
      `<path d="M52.5 ${r2(proxY - 0.9)}L53.4 ${r2(proxY)}L52.5 ${r2(proxY + 0.9)}L51.6 ${r2(proxY)}Z" fill="${m.divisor}"/>`,
    );
  }

  const comum = d.comum.trim().toUpperCase();
  if (comum) {
    proxY += 3.6;
    const tam = caber(comum, 'Montserrat', '500', 2.1, m.tituloMax - 4);
    partes.push(texto(52.5, proxY, comum, 'Montserrat', '500', tam, m.cores.rotulo, 'middle'));
  }

  // seis campos distribuídos entre o cabeçalho e a base
  const primeira = Math.max(17.6, proxY + 6.2);
  const ultima = m.ultimaLinha ?? 48.6;
  const passo = (ultima - primeira) / 5;
  const ys = Array.from({ length: 6 }, (_, i) => primeira + passo * i);
  const fim = m.linhaFim;

  partes.push(
    campo(m, ys[0], 'NOME:', fim[0]),
    campo(m, ys[1], 'LIVRO:', fim[1], d.livro),
    campoCapitulo(m, ys[2], fim[2], d.capitulo ? String(d.capitulo) : '', d.verso ? String(d.verso) : ''),
    campo(m, ys[3], 'APÓS:', fim[3]),
    campo(m, ys[4], 'RECITATIVO PARA O DIA:', fim[4], d.data),
    campo(m, ys[5], 'AUXILIAR:', fim[5], d.auxiliar, true),
  );

  if (m.bencao) {
    const b = m.bencao;
    partes.push(texto(b.x, b.y, 'Deus te abençoe!', 'Dancing Script', '600', b.tamanho, m.cores.bencao, b.ancora));
  }

  return partes.join('');
}

/* ------------------------------------------------------------------ verso */

export function versoSvg(m: Modelo, d: DadosCartao): string {
  const a = m.versoArea;
  const partes: string[] = [`<rect width="${CARTAO_L}" height="${CARTAO_A}" fill="#fff"/>`, m.verso];

  const ref = `${d.livro.toUpperCase()} ${d.capitulo}:${d.verso}`;
  const [fonteR, baseR] = m.tituloSans ? ['Montserrat', 3.4] as const : ['Cormorant Garamond', 4.4] as const;
  const tamRef = caber(ref, fonteR, '700', baseR, a.w);
  const refY = a.y + 3.4;
  partes.push(texto(52.5, refY, ref, fonteR, '700', tamRef, m.cores.referencia, 'middle'));
  partes.push(linha(46, 59, refY + 2, m.cores.linha));

  const topo = refY + 4;
  const base = a.y + a.h;
  const altura = base - topo;
  const conteudo = d.texto.trim() || 'Texto do versículo';

  let tam = 5.2;
  let linhas: string[] = [];
  const entrelinha = 1.32;
  for (; tam >= 2.2; tam -= 0.1) {
    linhas = quebrarLinhas(conteudo, 'Lora', '400', tam, a.w, false);
    if (linhas.length * tam * entrelinha <= altura) break;
  }
  const lh = tam * entrelinha;
  const blocoAltura = linhas.length * lh;
  // primeira linha de base: centraliza o bloco considerando ascendente ≈ 0.72em
  let y = topo + Math.max(0, (altura - blocoAltura) / 2) + tam * 0.95;
  for (const l of linhas) {
    partes.push(texto(52.5, y, l, 'Lora', '400', tam, m.cores.texto, 'middle'));
    y += lh;
  }
  return partes.join('');
}

/* --------------------------------------------------------------- saída */

export function envolverSvg(conteudo: string, extra = ''): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CARTAO_L} ${CARTAO_A}" ${extra}>${conteudo}</svg>`;
}

/** Rasteriza um cartão em JPEG (para o PDF). */
export async function cartaoParaImagem(conteudo: string, dpi = 300): Promise<string> {
  const css = await fontesEmbutidas();
  const svg = envolverSvg(`<style>${css}</style>${conteudo}`, `width="${CARTAO_L}mm" height="${CARTAO_A}mm"`);
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await img.decode();

  const canvas = document.createElement('canvas');
  canvas.width = Math.round((CARTAO_L / 25.4) * dpi);
  canvas.height = Math.round((CARTAO_A / 25.4) * dpi);
  const c = canvas.getContext('2d')!;
  c.fillStyle = '#fff';
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.92);
}
