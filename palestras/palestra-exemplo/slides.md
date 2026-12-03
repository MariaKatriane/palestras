# Palestra de exemplo

Como usar imagens nos slides

Nota: este deck serve de referência. Copie os trechos que precisar e apague o resto.

---

## Onde ficam as imagens

Dentro da própria pasta da palestra:

```
palestras/palestra-exemplo/
├── index.html
├── slides.md
├── meta.json
└── imagens/
    ├── exemplo.svg
    ├── diagrama.svg
    └── fundo.svg
```

No Markdown, o caminho é sempre `imagens/arquivo.svg`.

---

## Imagem simples

```markdown
![Diagrama de uma interface e duas implementações](imagens/diagrama.svg)
```

![Diagrama de uma interface e duas implementações](imagens/diagrama.svg)

---

## Ocupar a altura do slide

Use a classe `r-stretch` para a imagem crescer até o limite do slide:

```markdown
![Imagem de exemplo](imagens/exemplo.svg)
<!-- .element: class="r-stretch" -->
```

![Imagem de exemplo](imagens/exemplo.svg)
<!-- .element: class="r-stretch" -->

---

## Largura fixa

Quando precisar de controle exato, escreva HTML no meio do Markdown:

```html
<img src="imagens/diagrama.svg" alt="Diagrama" width="480" />
```

<img src="imagens/diagrama.svg" alt="Diagrama" width="480" />

---

<!-- .slide: data-background-image="imagens/fundo.svg" data-background-size="cover" -->

## Imagem de fundo

A primeira linha do slide define o fundo:

```markdown
<!-- .slide: data-background-image="imagens/fundo.svg" data-background-size="cover" -->
```

---

## Duas imagens lado a lado

```html
<div class="r-hstack">
  <img src="imagens/exemplo.svg" alt="Antes" width="420" />
  <img src="imagens/diagrama.svg" alt="Depois" width="420" />
</div>
```

<div class="r-hstack">
  <img src="imagens/exemplo.svg" alt="Antes" width="420" />
  <img src="imagens/diagrama.svg" alt="Depois" width="420" />
</div>

---

## Aparecer depois

Junte `fragment` com a imagem para revelá-la no meio da fala:

```markdown
![Resultado](imagens/exemplo.svg)
<!-- .element: class="fragment" width="520" -->
```

![Resultado](imagens/exemplo.svg)
<!-- .element: class="fragment" width="520" -->

---

## Resumo

- Coloque o arquivo em `imagens/` dentro da pasta da palestra
- Use `imagens/arquivo.svg` no Markdown
- `r-stretch` para preencher, `width` para tamanho fixo
- `data-background-image` para fundo de slide inteiro
