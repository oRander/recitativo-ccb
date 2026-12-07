# Recitativo — gerador de cartões (CCB)

Gera cartões de recitativo prontos para imprimir: escolha a passagem, marque os versículos, escolha um modelo e baixe o PDF.

**Site:** https://orander.github.io/recitativo-ccb/

## O que ele faz

- Busca qualquer capítulo da Bíblia e separa os versículos (texto da bibliaccb.com.br).
- **1º conjunto:** o mesmo versículo repetido para todas as crianças, na quantidade que você escolher.
- **2º, 3º e 4º conjuntos:** um cartão para cada versículo marcado.
- O texto de cada versículo pode ser corrigido antes de imprimir.
- **30 modelos**, todos com o mesmo tamanho, com filtro por categoria:
  - Simples: Clássico, Minimalista, Moldura fina, Cantos, Faixa cinza, Linhas duplas, Pontilhado, Areia, Vintage, Bíblia
  - Música: Partitura, Dourado, Violino, Teclado, Trompete
  - Infantil: Céu azul, Abelhinhas, Ovelhinha, Arco-íris, Barquinho, Balões, Joaninha, Estrelinhas
  - Delicado: Jardim, Girassol, Folhagem, Corações, Trigo, Videira, Lavanda
- Prévia ao vivo da frente e do verso, cartão por cartão.
- Campo opcional para o nome da comum.
- Lembra a auxiliar, a comum, o modelo e o modo de impressão para a próxima vez, e sugere os últimos nomes de auxiliar e comum usados (tudo salvo só no navegador).

## Cartão e folha

- Cartão de **105 × 59,4 mm**, 10 por folha A4 (2 colunas × 5 linhas), com linhas tracejadas de corte.
- **Frente:** Nome (em branco), Livro, Capítulo, Versos, Após (em branco), Recitativo para o dia, Auxiliar.
- **Verso:** referência e texto do versículo, com o tamanho da letra ajustado automaticamente.
- O conteúdo fica a pelo menos 5 mm da borda, para não ser cortado pela margem da impressora.

## Imprimindo

| Impressora | Como fazer |
| --- | --- |
| Com frente e verso automático | Baixe o **PDF completo** e imprima em frente e verso pela borda longa. As páginas já vêm intercaladas (frentes da folha 1, versos da folha 1, …). |
| Sem frente e verso | Imprima **Só frentes**, recoloque as folhas na bandeja e imprima **Só versos**. |

Teste primeiro com uma folha. Se o verso não cair atrás da frente certa, troque a opção **Ao virar a folha**.

## Rodando localmente

```powershell
npm install
npm start
```

Acesse http://localhost:4200.

## Publicação

Cada push na `main` publica no GitHub Pages pelo workflow `.github/workflows/deploy.yml`.

## Estrutura

```
src/app/app.component.*     interface
src/app/biblia.ts           acesso à API da Bíblia (com cache na sessão)
src/app/cartao/modelos.ts   os modelos de cartão (cores, posições, enfeites)
src/app/cartao/desenhos.ts  ilustrações vetoriais (flores, abelhas, pauta...)
src/app/cartao/render.ts    monta o SVG da frente e do verso
src/app/cartao/pdf.ts       monta o PDF A4
public/fonts/               fontes dos cartões (licença OFL)
recitativo-ccb-api/         função da Vercel que busca os capítulos
```

O mesmo SVG é usado na prévia e no PDF (rasterizado a 300 dpi), então o que aparece na tela é o que sai impresso.

### Adicionando um modelo

Crie um objeto `Modelo` em `src/app/cartao/modelos.ts` (cores, onde terminam as linhas, enfeites da frente e do verso) e inclua-o em `MODELOS`. Ele aparece sozinho na galeria.

## Fontes

Cormorant Garamond, Montserrat, Dancing Script, Lora e Noto Music, todas do Google Fonts sob a SIL Open Font License.
