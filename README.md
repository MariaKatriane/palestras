# Palestras

Acervo pessoal das minhas palestras. A página inicial lista todas, com uma descrição curta e um
botão que abre a apresentação completa. Cada apresentação é um deck [reveal.js](https://revealjs.com)
escrito em Markdown.

## Rodar localmente

```bash
npm install
npm run dev
```

- Índice: http://localhost:5173
- Uma palestra: http://localhost:5173/palestras/&lt;slug&gt;/

## Criar uma palestra nova

```bash
npm run nova "Filas no Laravel"
```

Isso cria `palestras/filas-no-laravel/` com três arquivos:

| Arquivo      | Para que serve                                                        |
| ------------ | --------------------------------------------------------------------- |
| `slides.md`  | O conteúdo dos slides, em Markdown                                    |
| `meta.json`  | Título, descrição, data e evento — é o que aparece na página inicial  |
| `index.html` | A casca do deck; normalmente não precisa ser editada                  |

Não é preciso registrar a palestra em lugar nenhum: a página inicial e o build descobrem sozinhos
qualquer pasta dentro de `palestras/`.

### Palestras privadas

```bash
npm run nova -- --privada "Filas no Laravel"
```

Cria em `privadas/filas-no-laravel/` em vez de `palestras/`. Ela entra no build e abre em
`/privadas/<slug>/`, mas não aparece na página inicial nem no bundle dela. Quem tiver o link
consegue abrir, e o conteúdo fica visível no repositório: é uma palestra fora da lista, não uma
palestra protegida.

### Escrevendo os slides

```markdown
# Título do slide

Conteúdo

Nota: notas do palestrante, visíveis com a tecla S

---

## Próximo slide

--

### Slide vertical, dentro do mesmo tema
```

- `---` sozinho em uma linha separa slides horizontais
- `--` separa slides verticais
- Blocos de código já saem com destaque de sintaxe

### Imagens

Coloque os arquivos em `imagens/`, dentro da pasta da palestra, e use o caminho direto no
Markdown:

```
palestras/filas-no-laravel/
├── slides.md
├── meta.json
├── index.html
└── imagens/
    └── diagrama.png
```

| Para                        | Escreva                                                                                  |
| --------------------------- | ---------------------------------------------------------------------------------------- |
| Imagem simples              | `![Legenda](imagens/diagrama.png)`                                                        |
| Preencher a altura do slide | a linha `<!-- .element: class="r-stretch" -->` logo abaixo da imagem                       |
| Largura fixa                | `<img src="imagens/diagrama.png" alt="Legenda" width="480" />`                             |
| Fundo do slide              | `<!-- .slide: data-background-image="imagens/fundo.png" data-background-size="cover" -->`  |
| Lado a lado                 | duas `<img>` dentro de `<div class="r-hstack">`                                            |
| Revelar durante a fala      | a linha `<!-- .element: class="fragment" -->` logo abaixo da imagem                        |

Os caminhos são resolvidos pelo Vite no carregamento do deck, então as imagens continuam
funcionando depois do build (as pequenas viram data URI, as maiores ganham hash e vão para
`dist/assets`). Caminhos escritos dentro de blocos de código não são tocados — dá para mostrar o
exemplo e a imagem no mesmo slide.

A palestra "Palestra de exemplo" é um deck de referência com todos esses casos lado a lado. Apague-a
quando não precisar mais.

### meta.json

```json
{
  "titulo": "Filas no Laravel",
  "descricao": "Uma ou duas frases sobre o tema e para quem é.",
  "data": "2026-03-14",
  "evento": "PHP Piauí",
  "local": "Teresina"
}
```

`data` no formato `AAAA-MM-DD` — a lista é ordenada da mais recente para a mais antiga, e o ano
aparece acima do título. `evento` e `local` são opcionais.

## Atalhos durante a apresentação

| Tecla          | Ação                            |
| -------------- | ------------------------------- |
| setas / espaço | Navegar                         |
| `Esc`          | Ver todos os slides             |
| `S`            | Notas do palestrante            |
| `F`            | Tela cheia                      |
| `B`            | Escurecer a tela                |
| `Ctrl+Shift+F` | Buscar texto nos slides         |

Para exportar em PDF, abra a apresentação com `?print-pdf` no final da URL e imprima pelo navegador.

## Publicar na Vercel

O projeto é um site estático Vite. Na Vercel, basta importar o repositório: ela detecta o Vite
sozinha (build `npm run build`, saída `dist`). Cada push na `main` gera um novo deploy.

## Estrutura

```
index.html              página inicial
src/home.js             monta a lista a partir dos meta.json
src/home.css            estilos da página inicial
src/apresentacao.js     reveal.js + plugins, compartilhado por todos os decks
src/apresentacao.css    ajustes de tema dos decks
palestras/<slug>/       uma pasta por palestra
privadas/<slug>/        palestras fora da página inicial
template/               modelo usado pelo "npm run nova"
scripts/nova-palestra.mjs
```
