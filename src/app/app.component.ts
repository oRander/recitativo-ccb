import { CommonModule } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

import { Livro, buscarCapitulo, buscarLivros } from './biblia';
import { CATEGORIAS, Categoria, MODELOS, Modelo, modeloPorId } from './cartao/modelos';
import { ModoVerso, POR_FOLHA, TipoPdf, gerarPdf } from './cartao/pdf';
import { DadosCartao, carregarFontes, envolverSvg, frenteSvg, versoSvg } from './cartao/render';

interface Verso {
  numero: number;
  texto: string;
  selecionado: boolean;
}

type Conjunto = 1 | 2 | 3 | 4;

const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho',
  'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

const MAX_CARTOES = 300;
const PREFS = 'recitativo:prefs';
const HISTORICO = 'recitativo:historico';
const MAX_HISTORICO = 8;

const EXEMPLO: DadosCartao = {
  livro: 'Salmos', capitulo: 23, verso: 1,
  texto: 'O SENHOR é o meu pastor: nada me faltará.',
  data: '14 de dezembro de 2026', auxiliar: 'Maria', comum: '',
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly modelos = MODELOS;
  readonly categorias = CATEGORIAS;
  readonly porFolha = POR_FOLHA;

  // ---- passagem
  livros = signal<Livro[]>([]);
  codigoLivro = signal('');
  capitulo = signal(23);
  carregandoLivros = signal(false);
  carregandoCapitulo = signal(false);
  livroCarregado = signal('');
  capituloCarregado = signal(0);
  versos = signal<Verso[]>([]);

  // ---- recitativos
  conjunto = signal<Conjunto>(2);
  quantidade = signal(10);
  versoUnico = signal<number | null>(null);

  // ---- dados do cartão
  data = signal('');
  auxiliar = signal('');
  comum = signal('');

  // ---- histórico para sugestões
  historicoAuxiliar = signal<string[]>([]);
  historicoComum = signal<string[]>([]);

  // ---- modelo e impressão
  categoria = signal<Categoria | 'Todos'>('Todos');
  modeloId = signal('classico');
  modoVerso = signal<ModoVerso>('mirror-horizontal');
  lado = signal<'frente' | 'verso'>('frente');
  indicePrevia = signal(0);

  fontesProntas = signal(false);
  gerando = signal<TipoPdf | null>(null);
  progresso = signal(0);
  erro = signal('');
  ajudaAberta = signal(false);

  // ------------------------------------------------------------ derivados

  modelo = computed<Modelo>(() => modeloPorId(this.modeloId()));

  selecionados = computed(() => this.versos().filter((v) => v.selecionado));

  dataExtenso = computed(() => {
    const v = this.data();
    if (!v) return '';
    const [ano, mes, dia] = v.split('-');
    return `${Number(dia)} de ${MESES[Number(mes) - 1]} de ${ano}`;
  });

  cartoes = computed<DadosCartao[]>(() => {
    const base = {
      livro: this.livroCarregado(),
      capitulo: this.capituloCarregado(),
      data: this.dataExtenso(),
      auxiliar: this.auxiliar().trim(),
      comum: this.comum().trim(),
    };
    if (this.conjunto() === 1) {
      const v = this.versos().find((x) => x.numero === this.versoUnico());
      if (!v) return [];
      const qtd = Math.min(Math.max(1, Math.floor(this.quantidade() || 1)), MAX_CARTOES);
      return Array.from({ length: qtd }, () => ({ ...base, verso: v.numero, texto: v.texto }));
    }
    return this.selecionados().map((v) => ({ ...base, verso: v.numero, texto: v.texto }));
  });

  folhas = computed(() => Math.ceil(this.cartoes().length / POR_FOLHA));

  /** Cartões distintos para navegar na prévia (no 1º conjunto todos são iguais). */
  cartoesPrevia = computed(() => (this.conjunto() === 1 ? this.cartoes().slice(0, 1) : this.cartoes()));

  cartaoAtual = computed<DadosCartao>(() => {
    const lista = this.cartoesPrevia();
    if (!lista.length) {
      return {
        ...EXEMPLO,
        livro: this.livroCarregado() || EXEMPLO.livro,
        capitulo: this.capituloCarregado() || EXEMPLO.capitulo,
        data: this.dataExtenso() || EXEMPLO.data,
        auxiliar: this.auxiliar().trim() || EXEMPLO.auxiliar,
        comum: this.comum().trim(),
        verso: this.versos()[0]?.numero ?? EXEMPLO.verso,
        texto: this.versos()[0]?.texto ?? EXEMPLO.texto,
      };
    }
    return lista[Math.min(this.indicePrevia(), lista.length - 1)];
  });

  previa = computed<SafeHtml>(() => {
    if (!this.fontesProntas()) return '';
    const m = this.modelo();
    const d = this.cartaoAtual();
    const svg = this.lado() === 'frente' ? frenteSvg(m, d) : versoSvg(m, d);
    return this.sanitizer.bypassSecurityTrustHtml(envolverSvg(svg, 'class="cartao-svg" role="img"'));
  });

  miniaturas = computed(() => {
    if (!this.fontesProntas()) return [];
    const d = this.cartaoAtual();
    const cat = this.categoria();
    return MODELOS.filter((m) => cat === 'Todos' || m.categoria === cat || m.id === this.modeloId()).map((m) => ({
      modelo: m,
      svg: this.sanitizer.bypassSecurityTrustHtml(envolverSvg(frenteSvg(m, d), 'aria-hidden="true"')),
    }));
  });

  podeGerar = computed(() => this.cartoes().length > 0 && !this.gerando());

  pendencias = computed(() => {
    const p: string[] = [];
    if (!this.versos().length) p.push('busque um capítulo');
    else if (!this.cartoes().length) p.push(this.conjunto() === 1 ? 'escolha o versículo' : 'marque ao menos um versículo');
    if (!this.data()) p.push('informe a data');
    if (!this.auxiliar().trim()) p.push('informe a auxiliar');
    return p;
  });

  constructor() {
    this.restaurarPreferencias();
    carregarFontes().then(() => this.fontesProntas.set(true)).catch(() => this.fontesProntas.set(true));
    this.carregarLivros();

    effect(() => {
      const prefs = {
        auxiliar: this.auxiliar(), comum: this.comum(), modelo: this.modeloId(), modo: this.modoVerso(),
      };
      localStorage.setItem(PREFS, JSON.stringify(prefs));
    });
  }

  private restaurarPreferencias(): void {
    try {
      const p = JSON.parse(localStorage.getItem(PREFS) ?? '{}');
      if (typeof p.auxiliar === 'string') this.auxiliar.set(p.auxiliar);
      if (typeof p.comum === 'string') this.comum.set(p.comum);
      if (typeof p.modelo === 'string') this.modeloId.set(modeloPorId(p.modelo).id);
      if (['mirror-horizontal', 'mirror-vertical', 'rotate-180', 'same'].includes(p.modo)) this.modoVerso.set(p.modo);
      const h = JSON.parse(localStorage.getItem(HISTORICO) ?? '{}');
      if (Array.isArray(h.auxiliar)) this.historicoAuxiliar.set(h.auxiliar.filter((x: unknown) => typeof x === 'string'));
      if (Array.isArray(h.comum)) this.historicoComum.set(h.comum.filter((x: unknown) => typeof x === 'string'));
    } catch { /* preferências inválidas: ignora */ }
  }

  /** Guarda auxiliar e comum usados para sugerir da próxima vez. */
  private lembrar(): void {
    const junta = (lista: string[], valor: string) => {
      const v = valor.trim();
      if (!v) return lista;
      return [v, ...lista.filter((x) => x.toLocaleLowerCase('pt-BR') !== v.toLocaleLowerCase('pt-BR'))].slice(0, MAX_HISTORICO);
    };
    this.historicoAuxiliar.set(junta(this.historicoAuxiliar(), this.auxiliar()));
    this.historicoComum.set(junta(this.historicoComum(), this.comum()));
    localStorage.setItem(HISTORICO, JSON.stringify({ auxiliar: this.historicoAuxiliar(), comum: this.historicoComum() }));
  }

  esquecerHistorico(): void {
    this.historicoAuxiliar.set([]);
    this.historicoComum.set([]);
    localStorage.removeItem(HISTORICO);
  }

  // ------------------------------------------------------------- passagem

  async carregarLivros(): Promise<void> {
    this.carregandoLivros.set(true);
    try {
      const livros = await buscarLivros();
      this.livros.set(livros);
      const inicial = livros.find((l) => l.code === 'sal') ?? livros[0];
      if (inicial) this.codigoLivro.set(inicial.code);
    } catch {
      this.erro.set('Não foi possível carregar a lista de livros. Verifique sua conexão e recarregue a página.');
    } finally {
      this.carregandoLivros.set(false);
    }
  }

  mudarCapitulo(delta: number): void {
    this.capitulo.set(Math.max(1, (Number(this.capitulo()) || 1) + delta));
  }

  async buscar(): Promise<void> {
    this.erro.set('');
    const cap = Math.floor(Number(this.capitulo()));
    if (!this.codigoLivro()) return this.erro.set('Selecione um livro.');
    if (!cap || cap < 1) return this.erro.set('Informe um capítulo válido.');

    this.carregandoCapitulo.set(true);
    try {
      const versos = await buscarCapitulo(this.codigoLivro(), cap);
      if (!versos.length) throw Object.assign(new Error(), { status: 404 });
      const livro = this.livros().find((l) => l.code === this.codigoLivro());
      this.livroCarregado.set(livro?.name ?? this.codigoLivro());
      this.capituloCarregado.set(cap);
      this.versos.set(versos.map((v) => ({ numero: v.number, texto: v.text, selecionado: true })));
      this.versoUnico.set(versos[0].number);
      this.indicePrevia.set(0);
    } catch (e) {
      const status = (e as { status?: number }).status;
      this.erro.set(status === 404
        ? 'Esse capítulo não existe neste livro.'
        : 'Não foi possível buscar o capítulo. Tente novamente em instantes.');
    } finally {
      this.carregandoCapitulo.set(false);
    }
  }

  // ----------------------------------------------------------- recitativos

  escolherConjunto(c: Conjunto): void {
    this.conjunto.set(c);
    this.indicePrevia.set(0);
  }

  alternar(numero: number): void {
    if (this.conjunto() === 1) {
      this.versoUnico.set(numero);
      return;
    }
    this.versos.update((lista) => lista.map((v) => (v.numero === numero ? { ...v, selecionado: !v.selecionado } : v)));
    this.indicePrevia.set(0);
  }

  marcarTodos(valor: boolean): void {
    this.versos.update((lista) => lista.map((v) => ({ ...v, selecionado: valor })));
    this.indicePrevia.set(0);
  }

  editarTexto(numero: number, texto: string): void {
    this.versos.update((lista) => lista.map((v) => (v.numero === numero ? { ...v, texto } : v)));
  }

  mudarQuantidade(delta: number): void {
    this.quantidade.set(Math.min(MAX_CARTOES, Math.max(1, (Number(this.quantidade()) || 1) + delta)));
  }

  focarVerso(numero: number): void {
    const i = this.cartoesPrevia().findIndex((c) => c.verso === numero);
    if (i >= 0) this.indicePrevia.set(i);
  }

  // --------------------------------------------------------------- prévia

  navegar(delta: number): void {
    const total = this.cartoesPrevia().length;
    if (!total) return;
    this.indicePrevia.set((this.indicePrevia() + delta + total) % total);
  }

  // -------------------------------------------------------------------- PDF

  async baixar(tipo: TipoPdf): Promise<void> {
    this.erro.set('');
    const faltando = this.pendencias();
    if (faltando.length) {
      this.erro.set(`Antes de gerar: ${faltando.join(', ')}.`);
      return;
    }
    this.gerando.set(tipo);
    this.progresso.set(0);
    try {
      await carregarFontes();
      const blob = await gerarPdf(this.cartoes(), this.modelo(), tipo, this.modoVerso(),
        (feito, total) => this.progresso.set(Math.round((feito / total) * 100)));
      this.salvar(blob, this.nomeArquivo(tipo));
      this.lembrar();
    } catch (e) {
      console.error(e);
      this.erro.set('Não foi possível gerar o PDF. Tente novamente.');
    } finally {
      this.gerando.set(null);
    }
  }

  private salvar(blob: Blob, nome: string): void {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nome;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }

  private nomeArquivo(tipo: TipoPdf): string {
    const livro = this.livroCarregado().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-');
    const conj = this.conjunto() === 1 ? '-1o-conjunto' : '';
    return `recitativo-${livro}-${this.capituloCarregado()}${conj}-${tipo}.pdf`;
  }
}
