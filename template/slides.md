# {{TITULO}}

Subtítulo da palestra

Nota: notas do palestrante ficam depois de `Nota:` e aparecem com a tecla S.

---

## Como escrever os slides

- Este arquivo é Markdown puro
- `---` em uma linha sozinha separa um slide do próximo
- `--` separa slides verticais (sub-slides do mesmo tema)

--

### Slide vertical

Use para detalhar um tópico sem quebrar a linha principal da apresentação.

---

## Código

```php
final class Exemplo
{
    public function __invoke(): string
    {
        return 'destaque de sintaxe já vem ligado';
    }
}
```

---

## Imagens

Coloque o arquivo em `imagens/` (dentro desta pasta) e use o caminho direto:

```markdown
![Legenda da imagem](imagens/exemplo.svg)
<!-- .element: class="r-stretch" -->
```

![Legenda da imagem](imagens/exemplo.svg)
<!-- .element: class="r-stretch" -->

--

### Outras formas

- Largura fixa: `<img src="imagens/diagrama.svg" alt="Diagrama" width="480" />`
- Fundo do slide, na primeira linha:
  `<!-- .slide: data-background-image="imagens/fundo.svg" data-background-size="cover" -->`
- Revelar depois: `<!-- .element: class="fragment" -->` na linha seguinte à imagem

---

## Obrigado

Perguntas?
