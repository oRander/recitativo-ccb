import { jsPDF } from 'jspdf';
import { Modelo } from './modelos';
import { CARTAO_A, CARTAO_L, DadosCartao, cartaoParaImagem, frenteSvg, versoSvg } from './render';

export type ModoVerso = 'mirror-horizontal' | 'mirror-vertical' | 'rotate-180' | 'same';
export type TipoPdf = 'frentes' | 'versos' | 'completo';

export const POR_FOLHA = 10;
const COLUNAS = 2;
const LINHAS = 5;

/** Posição do verso na folha virada, para que caia atrás da frente certa. */
function posicaoVerso(indice: number, modo: ModoVerso): number {
  const linha = Math.floor(indice / COLUNAS);
  const coluna = indice % COLUNAS;
  switch (modo) {
    case 'mirror-horizontal': return linha * COLUNAS + (COLUNAS - 1 - coluna);
    case 'mirror-vertical': return (LINHAS - 1 - linha) * COLUNAS + coluna;
    case 'rotate-180': return (LINHAS - 1 - linha) * COLUNAS + (COLUNAS - 1 - coluna);
    case 'same': return indice;
  }
}

function linhasDeCorte(pdf: jsPDF): void {
  pdf.setDrawColor(200, 200, 200);
  pdf.setLineWidth(0.1);
  pdf.setLineDashPattern([1.2, 1.2], 0);
  for (let c = 1; c < COLUNAS; c++) pdf.line(c * CARTAO_L, 0, c * CARTAO_L, 297);
  for (let l = 1; l < LINHAS; l++) pdf.line(0, l * CARTAO_A, 210, l * CARTAO_A);
  pdf.setLineDashPattern([], 0);
}

export async function gerarPdf(
  cartoes: DadosCartao[],
  modelo: Modelo,
  tipo: TipoPdf,
  modo: ModoVerso,
  progresso?: (feito: number, total: number) => void,
): Promise<Blob> {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  const cache = new Map<string, string>();
  const folhas = Math.ceil(cartoes.length / POR_FOLHA);
  const lados = tipo === 'completo' ? 2 : 1;
  const total = cartoes.length * lados;
  let feito = 0;
  let primeira = true;

  const imagem = async (svg: string) => {
    let img = cache.get(svg);
    if (!img) {
      img = await cartaoParaImagem(svg);
      cache.set(svg, img);
    }
    progresso?.(++feito, total);
    return img;
  };

  const desenharFolha = async (itens: DadosCartao[], lado: 'frente' | 'verso') => {
    if (!primeira) pdf.addPage();
    primeira = false;
    for (let i = 0; i < itens.length; i++) {
      const pos = lado === 'verso' ? posicaoVerso(i, modo) : i;
      const x = (pos % COLUNAS) * CARTAO_L;
      const y = Math.floor(pos / COLUNAS) * CARTAO_A;
      const svg = lado === 'frente' ? frenteSvg(modelo, itens[i]) : versoSvg(modelo, itens[i]);
      pdf.addImage(await imagem(svg), 'JPEG', x, y, CARTAO_L, CARTAO_A, undefined, 'FAST');
    }
    linhasDeCorte(pdf);
  };

  // No PDF completo, frente e verso de cada folha ficam intercalados
  // (página 1 = frentes da folha 1, página 2 = versos da folha 1, ...),
  // que é a ordem que a impressora frente e verso espera.
  for (let f = 0; f < folhas; f++) {
    const itens = cartoes.slice(f * POR_FOLHA, (f + 1) * POR_FOLHA);
    if (tipo !== 'versos') await desenharFolha(itens, 'frente');
    if (tipo !== 'frentes') await desenharFolha(itens, 'verso');
  }

  return pdf.output('blob');
}
