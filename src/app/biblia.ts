const API = 'https://recitativo-ccb-api-novo.vercel.app/api/biblia';

export interface Livro {
  name: string;
  code: string;
}

export interface VersoApi {
  number: number;
  text: string;
}

// Reserva, caso a API não traga a lista (códigos do bibliaccb.com.br).
const LIVROS_RESERVA: Livro[] = [
  { code: "gen", name: "Gênesis" },
  { code: "ex", name: "Êxodo" },
  { code: "lev", name: "Levítico" },
  { code: "num", name: "Números" },
  { code: "deut", name: "Deuteronômio" },
  { code: "jos", name: "Josué" },
  { code: "jui", name: "Juízes" },
  { code: "rute", name: "Rute" },
  { code: "1sam", name: "1 Samuel" },
  { code: "2sam", name: "2 Samuel" },
  { code: "1reis", name: "1 Reis" },
  { code: "2reis", name: "2 Reis" },
  { code: "1cron", name: "1 Crônicas" },
  { code: "2cron", name: "2 Crônicas" },
  { code: "esd", name: "Esdras" },
  { code: "neem", name: "Neemias" },
  { code: "ester", name: "Ester" },
  { code: "jo", name: "Jó" },
  { code: "sal", name: "Salmos" },
  { code: "prov", name: "Provérbios" },
  { code: "ecl", name: "Eclesiastes" },
  { code: "cant", name: "Cânticos" },
  { code: "is", name: "Isaías" },
  { code: "jer", name: "Jeremias" },
  { code: "lam", name: "Lamentações" },
  { code: "ez", name: "Ezequiel" },
  { code: "dan", name: "Daniel" },
  { code: "os", name: "Oséias" },
  { code: "joel", name: "Joel" },
  { code: "amos", name: "Amós" },
  { code: "ob", name: "Obadias" },
  { code: "jon", name: "Jonas" },
  { code: "miq", name: "Miquéias" },
  { code: "na", name: "Naum" },
  { code: "hab", name: "Habacuque" },
  { code: "sof", name: "Sofonias" },
  { code: "ag", name: "Ageu" },
  { code: "zac", name: "Zacarias" },
  { code: "mal", name: "Malaquias" },
  { code: "mat", name: "Mateus" },
  { code: "mac", name: "Marcos" },
  { code: "luc", name: "Lucas" },
  { code: "joao", name: "João" },
  { code: "at", name: "Atos" },
  { code: "rom", name: "Romanos" },
  { code: "1cor", name: "1 Aos Coríntios" },
  { code: "2cor", name: "2 Aos Coríntios" },
  { code: "gal", name: "Gálatas" },
  { code: "ef", name: "Efésios" },
  { code: "flp", name: "Filipenses" },
  { code: "col", name: "Aos Colossenses" },
  { code: "1tess", name: "1 Aos Tessalonicenses" },
  { code: "2tess", name: "2 Aos Tessalonicenses" },
  { code: "1tim", name: "1 Timóteo" },
  { code: "2tim", name: "2 Timóteo" },
  { code: "tito", name: "Tito" },
  { code: "flm", name: "Filemom" },
  { code: "heb", name: "Hebreus" },
  { code: "tiago", name: "Tiago" },
  { code: "1ped", name: "1 Pedro" },
  { code: "2ped", name: "2 Pedro" },
  { code: "1joao", name: "1 João" },
  { code: "2joao", name: "2 João" },
  { code: "3joao", name: "3 João" },
  { code: "jud", name: "Judas" },
  { code: "apoc", name: "Apocalipse" },
];

async function obter<T>(url: string, chaveCache: string, guardar: (d: T) => boolean = () => true): Promise<T> {
  const salvo = sessionStorage.getItem(chaveCache);
  if (salvo) return JSON.parse(salvo) as T;

  const resp = await fetch(url);
  if (!resp.ok) {
    const erro = new Error(`HTTP ${resp.status}`) as Error & { status?: number };
    erro.status = resp.status;
    throw erro;
  }
  const dados = (await resp.json()) as T;
  if (guardar(dados)) try { sessionStorage.setItem(chaveCache, JSON.stringify(dados)); } catch { /* cota cheia */ }
  return dados;
}

export async function buscarLivros(): Promise<Livro[]> {
  try {
    const dados = await obter<{ livros?: Livro[] }>(
      `${API}?acao=livros`, 'biblia:livros', (d) => (d.livros?.length ?? 0) > 0);
    if (dados.livros?.length) return dados.livros;
  } catch { /* usa a reserva */ }
  return LIVROS_RESERVA;
}

export async function buscarCapitulo(livro: string, capitulo: number): Promise<VersoApi[]> {
  const url = `${API}?livro=${encodeURIComponent(livro)}&capitulo=${capitulo}`;
  const dados = await obter<{ versos?: VersoApi[] }>(url, `biblia:${livro}:${capitulo}`);
  return (dados.versos ?? []).map((v) => ({ number: Number(v.number), text: v.text }));
}
