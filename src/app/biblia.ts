const API = 'https://recitativo-ccb-api-novo.vercel.app/api/biblia';

export interface Livro {
  name: string;
  code: string;
}

export interface VersoApi {
  number: number;
  text: string;
}

async function obter<T>(url: string, chaveCache: string): Promise<T> {
  const salvo = sessionStorage.getItem(chaveCache);
  if (salvo) return JSON.parse(salvo) as T;

  const resp = await fetch(url);
  if (!resp.ok) {
    const erro = new Error(`HTTP ${resp.status}`) as Error & { status?: number };
    erro.status = resp.status;
    throw erro;
  }
  const dados = (await resp.json()) as T;
  try { sessionStorage.setItem(chaveCache, JSON.stringify(dados)); } catch { /* cota cheia */ }
  return dados;
}

export async function buscarLivros(): Promise<Livro[]> {
  const dados = await obter<{ livros?: Livro[] }>(`${API}?acao=livros`, 'biblia:livros');
  return dados.livros ?? [];
}

export async function buscarCapitulo(livro: string, capitulo: number): Promise<VersoApi[]> {
  const url = `${API}?livro=${encodeURIComponent(livro)}&capitulo=${capitulo}`;
  const dados = await obter<{ versos?: VersoApi[] }>(url, `biblia:${livro}:${capitulo}`);
  return (dados.versos ?? []).map((v) => ({ number: Number(v.number), text: v.text }));
}
