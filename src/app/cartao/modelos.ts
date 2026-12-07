import {
  abelha, arcoIris, barco, biblia, borboleta, cantoneira, coracao, estrela, eucalipto, favo, flor, folha,
  gaivota, galho, girassol, losango, moldura, nota, nuvem, ondas, ovelha, pauta, raios, sol, violino,
} from './desenhos';

export type Categoria = 'Simples' | 'Música' | 'Infantil' | 'Delicado';
export const CATEGORIAS: Categoria[] = ['Simples', 'Música', 'Infantil', 'Delicado'];

export interface Modelo {
  id: string;
  nome: string;
  descricao: string;
  categoria: Categoria;
  /** Cor de amostra para a galeria. */
  amostra: string;
  cores: {
    titulo: string;
    rotulo: string;
    valor: string;
    linha: string;
    bencao: string;
    referencia: string;
    texto: string;
  };
  /** Margem esquerda do conteúdo (mm). */
  esquerda: number;
  /** Largura máxima do título (mm). */
  tituloMax: number;
  /** Onde termina a linha de cada campo: nome, livro, capítulo, após, data, auxiliar. */
  linhaFim: [number, number, number, number, number, number];
  bencao: { x: number; y: number; ancora: 'start' | 'middle' | 'end'; tamanho: number } | null;
  /** Altura da última linha de campo (mm); padrão 48,6. */
  ultimaLinha?: number;
  /** Linha decorativa sob o título. */
  divisor?: string;
  frente: string;
  verso: string;
  versoArea: { x: number; y: number; w: number; h: number };
}

const FIM_PADRAO: Modelo['linhaFim'] = [98, 98, 98, 98, 98, 98];

/* --------------------------------------------------------------- Clássico */

const classico: Modelo = {
  id: 'classico',
  categoria: 'Simples',
  nome: 'Clássico',
  descricao: 'Moldura simples, gasta pouca tinta',
  amostra: '#2b2b2b',
  cores: { titulo: '#1c1c1c', rotulo: '#3a3a3a', valor: '#111', linha: '#9a9a9a', bencao: '#333', referencia: '#1c1c1c', texto: '#1c1c1c' },
  esquerda: 7,
  tituloMax: 82,
  linhaFim: FIM_PADRAO,
  bencao: { x: 97.5, y: 54.3, ancora: 'end', tamanho: 3.6 },
  frente: moldura(3, '#1c1c1c', 0.35, 1.2) + moldura(3.9, '#1c1c1c', 0.12, 0.8),
  verso: moldura(3, '#1c1c1c', 0.35, 1.2) + moldura(3.9, '#1c1c1c', 0.12, 0.8),
  versoArea: { x: 9, y: 7.5, w: 87, h: 45 },
};

/* -------------------------------------------------------------- Partitura */

const partitura: Modelo = {
  id: 'partitura',
  categoria: 'Música',
  nome: 'Partitura',
  descricao: 'Pauta e notas musicais, preto e branco',
  amostra: '#444',
  cores: { titulo: '#151515', rotulo: '#333', valor: '#111', linha: '#8c8c8c', bencao: '#222', referencia: '#151515', texto: '#1a1a1a' },
  esquerda: 6.5,
  tituloMax: 76,
  linhaFim: [98, 98, 98, 98, 98, 98],
  bencao: { x: 98, y: 55.2, ancora: 'end', tamanho: 3.6 },
  ultimaLinha: 46.6,
  frente:
    pauta(3.5, 52.4, 52, 1.2, '#2a2a2a', [0.36, 0.52, 0.68, 0.84]) +
    nota(95.5, 10.2, 5.2, '#2a2a2a', true) +
    nota(100.2, 6.8, 3.6, '#2a2a2a'),
  verso:
    pauta(3, 3.2, 44, -1.4, '#2a2a2a', [0.4, 0.58, 0.76]) +
    pauta(56, 52.6, 102, 1.4, '#2a2a2a', [0.35, 0.55, 0.75]),
  versoArea: { x: 9, y: 9.5, w: 87, h: 41 },
};

/* ----------------------------------------------------------------- Floral */

const ROSA = '#f2a7c3';
const LILAS = '#c9a7e8';
const ROSA_CLARO = '#f9cfe0';
const MIOLO = '#f4cf63';
const VERDE = '#8fbf8a';

function buqueCanto(x: number, y: number, espelho: 1 | -1): string {
  return (
    folha(x + 2.2 * espelho, y + 3.2, 3.2, espelho > 0 ? 35 : 145, VERDE) +
    folha(x + 4.2 * espelho, y + 0.2, 3, espelho > 0 ? -10 : 190, VERDE) +
    flor(x + 3.9 * espelho, y - 1.6, 1.9, LILAS, MIOLO, 10) +
    flor(x, y, 2.7, ROSA, MIOLO) +
    flor(x - 0.6 * espelho, y + 4.6, 1.5, ROSA_CLARO, MIOLO, 30)
  );
}

const floral: Modelo = {
  id: 'floral',
  categoria: 'Delicado',
  nome: 'Jardim',
  descricao: 'Flores rosa e lilás',
  amostra: ROSA,
  cores: { titulo: '#7d3456', rotulo: '#6b4a5a', valor: '#3a1f2c', linha: '#d9a3bb', bencao: '#b0507a', referencia: '#7d3456', texto: '#3a2730' },
  esquerda: 7,
  tituloMax: 70,
  linhaFim: [97, 98, 98, 98, 89, 85],
  bencao: { x: 85, y: 55.4, ancora: 'end', tamanho: 3.7 },
  frente:
    moldura(3, '#e3a6bf', 0.3, 2) +
    buqueCanto(6.4, 6.2, 1) +
    buqueCanto(98.6, 6.2, -1) +
    folha(88.5, 54.8, 3.4, -150, VERDE) +
    folha(95, 46.5, 3, -100, VERDE) +
    flor(97, 52.2, 3.3, ROSA, MIOLO) +
    flor(91, 55, 2.2, LILAS, MIOLO, 20) +
    flor(99.6, 46.2, 1.7, ROSA_CLARO, MIOLO, 12) +
    borboleta(10.5, 54.2, 0.9, LILAS, -15),
  verso:
    moldura(3, '#e3a6bf', 0.3, 2) +
    buqueCanto(6.4, 6.2, 1) +
    buqueCanto(98.6, 6.2, -1) +
    flor(97, 52.2, 2.6, ROSA, MIOLO) +
    flor(8, 52.2, 2.6, LILAS, MIOLO, 18) +
    borboleta(52.5, 54.4, 0.8, LILAS),
  versoArea: { x: 12, y: 8, w: 81, h: 42 },
};

/* ------------------------------------------------------------------- Céu */

const ceu: Modelo = {
  id: 'ceu',
  categoria: 'Infantil',
  nome: 'Céu azul',
  descricao: 'Nuvens e estrelas em tons de azul',
  amostra: '#6fa8dc',
  cores: { titulo: '#1f4e85', rotulo: '#3f5f80', valor: '#14304f', linha: '#9fbfdf', bencao: '#2f6fae', referencia: '#1f4e85', texto: '#1b2f45' },
  esquerda: 7,
  tituloMax: 72,
  linhaFim: FIM_PADRAO,
  bencao: { x: 97.5, y: 53.6, ancora: 'end', tamanho: 3.6 },
  frente:
    moldura(3, '#8fb8e0', 0.3, 2) +
    `<path d="M3 54.4Q15 52.6 27 54.4T51 54.4T75 54.4T102 54.2V56.4H3Z" fill="#e3eefa"/>` +
    nuvem(6, 7.2, 0.9, '#eef5fd', '#9cc3e6') +
    nuvem(93.6, 7.6, 0.95, '#eef5fd', '#9cc3e6') +
    estrela(17, 5.2, 0.9, '#f2c14e') +
    estrela(88.5, 4.6, 0.7, '#f2c14e') +
    estrela(100, 13, 0.6, '#f2c14e') +
    estrela(5.4, 13.4, 0.55, '#f2c14e'),
  verso:
    moldura(3, '#8fb8e0', 0.3, 2) +
    `<path d="M3 54.4Q15 52.6 27 54.4T51 54.4T75 54.4T102 54.2V56.4H3Z" fill="#e3eefa"/>` +
    nuvem(6, 7.2, 0.9, '#eef5fd', '#9cc3e6') +
    estrela(97, 6.6, 0.9, '#f2c14e') +
    estrela(92, 9.6, 0.55, '#f2c14e'),
  versoArea: { x: 10, y: 8, w: 85, h: 43 },
};

/* --------------------------------------------------------------- Abelhas */

const abelhas: Modelo = {
  id: 'abelhas',
  categoria: 'Infantil',
  nome: 'Abelhinhas',
  descricao: 'Favos de mel e abelhas',
  amostra: '#f2c230',
  cores: { titulo: '#6b4a06', rotulo: '#6b5520', valor: '#3d2a05', linha: '#e0bd5c', bencao: '#9a6b00', referencia: '#6b4a06', texto: '#3d2c0b' },
  esquerda: 7,
  tituloMax: 72,
  linhaFim: [98, 98, 98, 98, 90, 88],
  bencao: { x: 88, y: 55.3, ancora: 'end', tamanho: 3.6 },
  frente:
    moldura(3, '#d9a521', 0.35, 1.5) +
    favo(5.4, 5.6, 1.7, [true, false, true, false, true]) +
    abelha(96.5, 8.6, 1, -12) +
    `<path d="M93 9.8C88 13 90 15.5 86.5 14" fill="none" stroke="#c9a227" stroke-width="0.2" stroke-dasharray="0.7 0.7"/>` +
    abelha(96, 50.5, 1.1, 8) +
    `<path d="M92.5 51.2C88 48 90.5 45 93 46.5S96 44 94 42" fill="none" stroke="#c9a227" stroke-width="0.2" stroke-dasharray="0.7 0.7"/>`,
  verso:
    moldura(3, '#d9a521', 0.35, 1.5) +
    favo(5.4, 5.6, 1.7, [true, false, true, false, true]) +
    favo(99.6, 50.4, 1.7, [false, true]) +
    abelha(96.5, 8.6, 1, -12),
  versoArea: { x: 12, y: 8, w: 81, h: 42 },
};

/* --------------------------------------------------------------- Dourado */

const OURO = '#b38b3a';

function cantosDourados(): string {
  return (
    moldura(3, OURO, 0.45) +
    moldura(4.2, OURO, 0.15) +
    losango(3, 3, 0.9, OURO) + losango(102, 3, 0.9, OURO) +
    losango(3, 56.4, 0.9, OURO) + losango(102, 56.4, 0.9, OURO)
  );
}

const dourado: Modelo = {
  id: 'dourado',
  categoria: 'Música',
  nome: 'Dourado',
  descricao: 'Moldura dupla e notas em dourado',
  amostra: OURO,
  cores: { titulo: '#2b2216', rotulo: '#4a3d2a', valor: '#1f170c', linha: '#cdb27a', bencao: '#8a6a2a', referencia: '#2b2216', texto: '#251d12' },
  esquerda: 7.5,
  tituloMax: 80,
  linhaFim: [97, 93, 93, 93, 93, 97],
  bencao: { x: 97, y: 53.8, ancora: 'end', tamanho: 3.6 },
  divisor: OURO,
  frente:
    cantosDourados() +
    nota(96.4, 25.5, 4.4, OURO) +
    nota(95.4, 39.5, 3.6, OURO, true),
  verso: cantosDourados() + nota(7, 53, 3.4, OURO, true) + nota(95, 53, 3.4, OURO),
  versoArea: { x: 10, y: 8, w: 85, h: 42 },
};

/* ---------------------------------------------------------------- Campo */

const campo: Modelo = {
  id: 'campo',
  categoria: 'Infantil',
  nome: 'Ovelhinha',
  descricao: 'Campo verde, sol e ovelha',
  amostra: '#8cc26b',
  cores: { titulo: '#2f5d2a', rotulo: '#46613f', valor: '#1e3a1a', linha: '#a9cf97', bencao: '#3c7a33', referencia: '#2f5d2a', texto: '#1f2e1c' },
  esquerda: 7,
  tituloMax: 74,
  linhaFim: [98, 98, 98, 98, 86, 82],
  bencao: { x: 78, y: 54.9, ancora: 'end', tamanho: 3.5 },
  frente:
    moldura(3, '#9cc58a', 0.3, 2) +
    `<path d="M3 56.4V53.6Q22 50.6 44 54Q66 56.6 84 52.4Q95 50.4 102 51.8V56.4Z" fill="#dcefcf"/>` +
    sol(97.2, 8.2, 2.1, '#f6c445') +
    ovelha(89.6, 47.6, 1.5) +
    `<circle cx="60" cy="55.3" r="0.45" fill="#fff"/><circle cx="61" cy="55.9" r="0.35" fill="#f9e27a"/>` +
    `<circle cx="20" cy="54.4" r="0.45" fill="#fff"/>`,
  verso:
    moldura(3, '#9cc58a', 0.3, 2) +
    `<path d="M3 56.4V54.4Q30 51.8 52 54.6Q78 56.8 102 53.2V56.4Z" fill="#dcefcf"/>` +
    sol(97.2, 8.2, 1.8, '#f6c445'),
  versoArea: { x: 10, y: 8, w: 83, h: 42 },
};

/* --------------------------------------------------------------- Violino */

const violinoModelo: Modelo = {
  id: 'violino',
  categoria: 'Música',
  nome: 'Violino',
  descricao: 'Violino e notas, tons de madeira',
  amostra: '#b8662b',
  cores: { titulo: '#4a2412', rotulo: '#5e4334', valor: '#2e1a10', linha: '#d2b59c', bencao: '#8a4a22', referencia: '#4a2412', texto: '#2b1d15' },
  esquerda: 7,
  tituloMax: 76,
  linhaFim: [98, 85, 85, 85, 85, 85],
  bencao: { x: 84, y: 55, ancora: 'end', tamanho: 3.6 },
  frente:
    moldura(3, '#a4704b', 0.35, 1.2) +
    violino(94.6, 37, 2.15, 22) +
    nota(87, 25.5, 3.4, '#a4704b') +
    nota(99.2, 18.6, 2.8, '#a4704b', true),
  verso:
    moldura(3, '#a4704b', 0.35, 1.2) +
    violino(94.6, 45.6, 1.2, 22) +
    nota(7, 53, 3.2, '#a4704b', true),
  versoArea: { x: 10, y: 8, w: 81, h: 42 },
};

/* ------------------------------------------------------------- Arco-íris */

const arco: Modelo = {
  id: 'arco',
  categoria: 'Infantil',
  nome: 'Arco-íris',
  descricao: 'Arco-íris com nuvens, cores suaves',
  amostra: '#f9c48b',
  cores: { titulo: '#3b4a7a', rotulo: '#56607a', valor: '#232b45', linha: '#b8c4de', bencao: '#c0598a', referencia: '#3b4a7a', texto: '#232b45' },
  esquerda: 7,
  tituloMax: 72,
  linhaFim: [98, 98, 98, 98, 98, 82],
  bencao: { x: 81, y: 55.2, ancora: 'end', tamanho: 3.6 },
  frente:
    moldura(3, '#b8c4de', 0.3, 2) +
    arcoIris(94, 55.2, 8.4, 1) +
    nuvem(84.6, 54.2, 0.8, '#ffffff', '#b8c4de') +
    nuvem(98.4, 54.2, 0.8, '#ffffff', '#b8c4de') +
    coracao(7.5, 7.5, 0.9, '#f4a3a0', -12) +
    estrela(98, 7, 1, '#f9d56b') +
    coracao(93.5, 10, 0.6, '#a3c9ec', 15),
  verso:
    moldura(3, '#b8c4de', 0.3, 2) +
    arcoIris(52.5, 56.4, 7, 0.85) +
    nuvem(43.6, 55.4, 0.75, '#ffffff', '#b8c4de') +
    nuvem(56.6, 55.4, 0.75, '#ffffff', '#b8c4de') +
    estrela(8, 7.5, 0.9, '#f9d56b') +
    coracao(97, 7.5, 0.8, '#f4a3a0', 12),
  versoArea: { x: 10, y: 8, w: 85, h: 38 },
};

/* --------------------------------------------------------------- Girassol */

const girassolModelo: Modelo = {
  id: 'girassol',
  categoria: 'Delicado',
  nome: 'Girassol',
  descricao: 'Girassóis e folhas verdes',
  amostra: '#f2b705',
  cores: { titulo: '#5b3d0a', rotulo: '#5f5235', valor: '#33260a', linha: '#d9c27e', bencao: '#8f6207', referencia: '#5b3d0a', texto: '#2f2410' },
  esquerda: 7,
  tituloMax: 72,
  linhaFim: [98, 98, 98, 98, 88, 84],
  bencao: { x: 84, y: 55.3, ancora: 'end', tamanho: 3.6 },
  frente:
    moldura(3, '#d9b54a', 0.3, 1.6) +
    folha(4.8, 12, 3.4, -60, '#7aa35a') + folha(12, 4.6, 3, 10, '#7aa35a') +
    girassol(6.6, 6.4, 4) +
    folha(92.4, 55.8, 3.8, 200, '#7aa35a') + folha(97, 45.2, 3.4, -80, '#7aa35a') +
    girassol(97.2, 52, 5) +
    girassol(90, 56.2, 2.8) +
    girassol(98.5, 7.4, 2.6),
  verso:
    moldura(3, '#d9b54a', 0.3, 1.6) +
    folha(4.8, 12, 3.4, -60, '#7aa35a') + girassol(6.6, 6.4, 3.6) +
    folha(92.4, 55.8, 3.4, 200, '#7aa35a') + girassol(97.6, 52.6, 3.8),
  versoArea: { x: 12, y: 8, w: 81, h: 42 },
};

/* --------------------------------------------------------------- Folhagem */

const SALVIA = '#9db59a';
const folhagem: Modelo = {
  id: 'folhagem',
  categoria: 'Delicado',
  nome: 'Folhagem',
  descricao: 'Ramos verdes, estilo botânico',
  amostra: SALVIA,
  cores: { titulo: '#34503a', rotulo: '#52624f', valor: '#1f3022', linha: '#bccdb8', bencao: '#4f7a55', referencia: '#34503a', texto: '#1f2b20' },
  esquerda: 7.5,
  tituloMax: 74,
  linhaFim: [97, 98, 98, 98, 89, 83],
  bencao: { x: 83, y: 55.2, ancora: 'end', tamanho: 3.6 },
  frente:
    galho(3.2, 16, 5, 5, 17, 3.4, '#5f8060', SALVIA, 6, 3.4) +
    eucalipto(4, 4, 12.5, 9.5, '#5f8060', '#adc4a8', 4) +
    eucalipto(102, 39, 95, 56.4, '#5f8060', '#adc4a8', 5) +
    galho(102.2, 56.4, 96, 47, 85, 56.8, '#5f8060', SALVIA, 6, 3.2),
  verso:
    galho(3.2, 16, 5, 5, 17, 3.4, '#5f8060', SALVIA, 6, 3.2) +
    galho(101.8, 43.4, 99, 53.6, 88, 56.6, '#5f8060', SALVIA, 6, 3.2),
  versoArea: { x: 12, y: 8, w: 81, h: 42 },
};

/* --------------------------------------------------------------- Corações */

const coracoes: Modelo = {
  id: 'coracoes',
  categoria: 'Delicado',
  nome: 'Corações',
  descricao: 'Coraçõezinhos e borda pontilhada',
  amostra: '#e86a7a',
  cores: { titulo: '#8c2f3c', rotulo: '#6e4a50', valor: '#3f1a20', linha: '#eab3bb', bencao: '#c23f55', referencia: '#8c2f3c', texto: '#3a2226' },
  esquerda: 7,
  tituloMax: 72,
  linhaFim: [98, 98, 98, 98, 98, 90],
  bencao: { x: 97, y: 54.8, ancora: 'end', tamanho: 3.7 },
  frente:
    moldura(3, '#e8a0ab', 0.5, 2, '0.01 1.15') +
    coracao(7.4, 7.6, 1.25, '#e86a7a', -14) +
    coracao(12, 5.6, 0.7, '#f4a7b3', 10) +
    coracao(5.8, 12.6, 0.55, '#f4a7b3', -5) +
    coracao(97.6, 7.6, 1.25, '#e86a7a', 14) +
    coracao(93, 5.6, 0.7, '#f4a7b3', -10) +
    coracao(99.2, 12.6, 0.55, '#f4a7b3', 5) +
    coracao(7.2, 53.4, 0.75, '#f4a7b3', -10),
  verso:
    moldura(3, '#e8a0ab', 0.5, 2, '0.01 1.15') +
    coracao(7.4, 7.6, 1.1, '#e86a7a', -14) +
    coracao(97.6, 52, 1.1, '#e86a7a', 14) +
    coracao(93, 54, 0.6, '#f4a7b3', -10),
  versoArea: { x: 11, y: 8, w: 83, h: 42 },
};

/* ----------------------------------------------------------------- Bíblia */

const AZUL_NOITE = '#2c3e62';
const bibliaModelo: Modelo = {
  id: 'biblia',
  categoria: 'Simples',
  nome: 'Bíblia',
  descricao: 'Bíblia aberta, azul-marinho',
  amostra: AZUL_NOITE,
  cores: { titulo: '#22314f', rotulo: '#4a5670', valor: '#141d30', linha: '#b6bfd2', bencao: '#3b5a95', referencia: '#22314f', texto: '#1a2236' },
  esquerda: 7.5,
  tituloMax: 78,
  linhaFim: [97, 97, 97, 97, 84, 80],
  bencao: { x: 79, y: 54.6, ancora: 'end', tamanho: 3.6 },
  frente:
    moldura(3, AZUL_NOITE, 0.4, 1) + moldura(4, AZUL_NOITE, 0.12, 0.6) +
    raios(91.6, 51.2, 6.6, 9, '#d9b65c') +
    biblia(91.6, 51.4, 1.15, AZUL_NOITE),
  verso:
    moldura(3, AZUL_NOITE, 0.4, 1) + moldura(4, AZUL_NOITE, 0.12, 0.6) +
    raios(52.5, 53.6, 3.8, 5.6, '#d9b65c', 210, 330, 7) +
    biblia(52.5, 53.8, 0.62, AZUL_NOITE),
  versoArea: { x: 10, y: 7.5, w: 85, h: 39.5 },
};

/* ------------------------------------------------------------------- Mar */

const mar: Modelo = {
  id: 'mar',
  categoria: 'Infantil',
  nome: 'Barquinho',
  descricao: 'Mar, barquinho e gaivotas',
  amostra: '#4f9cc7',
  cores: { titulo: '#1c4f6e', rotulo: '#43606f', valor: '#0f2f42', linha: '#a8cbe0', bencao: '#2a7aa6', referencia: '#1c4f6e', texto: '#152a36' },
  esquerda: 7,
  tituloMax: 72,
  linhaFim: [98, 98, 98, 98, 98, 84],
  bencao: { x: 83, y: 54.6, ancora: 'end', tamanho: 3.5 },
  frente:
    moldura(3, '#8fc0dc', 0.3, 2) +
    ondas(3.2, 101.8, 55.4, 0.8, 6, '#8fc0dc', '#e4f1f9', 56.2) +
    barco(93.6, 53.2, 1.2) +
    gaivota(94.8, 9, 1.6, '#4f7d96') + gaivota(99.2, 6.6, 1.1, '#4f7d96') + gaivota(8.6, 8, 1.3, '#4f7d96'),
  verso:
    moldura(3, '#8fc0dc', 0.3, 2) +
    ondas(3.2, 101.8, 55.4, 0.8, 6, '#8fc0dc', '#e4f1f9', 56.2) +
    gaivota(94.8, 9, 1.6, '#4f7d96') + gaivota(99.2, 6.6, 1.1, '#4f7d96'),
  versoArea: { x: 10, y: 8, w: 85, h: 42 },
};

/* ---------------------------------------------------------------- Vintage */

const vintage: Modelo = {
  id: 'vintage',
  categoria: 'Simples',
  nome: 'Vintage',
  descricao: 'Arabescos nos cantos, preto e branco',
  amostra: '#1a1a1a',
  cores: { titulo: '#141414', rotulo: '#333', valor: '#0d0d0d', linha: '#9a9a9a', bencao: '#222', referencia: '#141414', texto: '#151515' },
  esquerda: 8,
  tituloMax: 74,
  linhaFim: [97, 97, 97, 97, 97, 97],
  bencao: { x: 52.5, y: 54.6, ancora: 'middle', tamanho: 3.6 },
  ultimaLinha: 48,
  divisor: '#1a1a1a',
  frente:
    cantoneira(3.6, 3.6, 0.82, 1, 1, '#1a1a1a') + cantoneira(101.4, 3.6, 0.82, -1, 1, '#1a1a1a') +
    cantoneira(3.6, 55.8, 0.82, 1, -1, '#1a1a1a') + cantoneira(101.4, 55.8, 0.82, -1, -1, '#1a1a1a'),
  verso:
    cantoneira(3.6, 3.6, 0.82, 1, 1, '#1a1a1a') + cantoneira(101.4, 3.6, 0.82, -1, 1, '#1a1a1a') +
    cantoneira(3.6, 55.8, 0.82, 1, -1, '#1a1a1a') + cantoneira(101.4, 55.8, 0.82, -1, -1, '#1a1a1a'),
  versoArea: { x: 12, y: 8, w: 81, h: 42 },
};

export const MODELOS: Modelo[] = [
  classico, vintage, bibliaModelo,
  partitura, dourado, violinoModelo,
  ceu, abelhas, campo, arco, mar,
  floral, girassolModelo, folhagem, coracoes,
];

export function modeloPorId(id: string): Modelo {
  return MODELOS.find((m) => m.id === id) ?? classico;
}
