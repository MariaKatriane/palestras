import Reveal from 'reveal.js'
import Highlight from 'reveal.js/plugin/highlight/highlight.esm.js'
import Markdown from 'reveal.js/plugin/markdown/markdown.esm.js'
import Notes from 'reveal.js/plugin/notes/notes.esm.js'
import Search from 'reveal.js/plugin/search/search.esm.js'
import Zoom from 'reveal.js/plugin/zoom/zoom.esm.js'

import 'reveal.js/dist/reveal.css'
import 'reveal.js/dist/theme/night.css'
import 'reveal.js/plugin/highlight/monokai.css'
import './apresentacao.css'

const SEPARADOR = '^\\r?\\n---\\r?\\n$'
const SEPARADOR_VERTICAL = '^\\r?\\n--\\r?\\n$'
const SEPARADOR_NOTAS = '^Nota:'

/**
 * Troca os caminhos `imagens/...` do Markdown pelas URLs finais geradas pelo Vite,
 * para que as imagens continuem funcionando depois do build.
 */
function resolverImagens(markdown, imagens) {
  const urls = new Map(
    Object.entries(imagens).map(([caminho, url]) => [caminho.replace(/^\.\//, ''), url])
  )

  if (urls.size === 0) return markdown

  const trocar = (texto) =>
    texto.replace(/(?:\.\/)?(imagens\/[\w.\-@/]+)/g, (trecho, caminho) => {
      const url = urls.get(caminho)
      if (!url) console.warn(`Imagem não encontrada: ${caminho}`)
      return url ?? trecho
    })

  // Blocos de código e trechos entre crases ficam intactos: neles o caminho
  // é o próprio exemplo que se quer mostrar.
  let dentroDeBloco = false

  return markdown
    .split('\n')
    .map((linha) => {
      if (/^\s*(```|~~~)/.test(linha)) {
        dentroDeBloco = !dentroDeBloco
        return linha
      }
      if (dentroDeBloco) return linha

      return linha
        .split(/(`[^`]*`)/)
        .map((parte) => (parte.startsWith('`') ? parte : trocar(parte)))
        .join('')
    })
    .join('\n')
}

/**
 * Monta o deck a partir do conteúdo Markdown da palestra.
 *
 * @param {string} markdown conteúdo de slides.md, importado com `?raw`
 * @param {object} [opcoes] opções do Reveal.initialize(), mais `imagens`
 * @param {object} [opcoes.imagens] mapa de imagens vindo de import.meta.glob
 */
export function iniciar(markdown, { imagens = {}, ...configuracao } = {}) {
  const slides = document.querySelector('.reveal .slides')

  const secao = document.createElement('section')
  secao.setAttribute('data-markdown', '')
  secao.setAttribute('data-separator', SEPARADOR)
  secao.setAttribute('data-separator-vertical', SEPARADOR_VERTICAL)
  secao.setAttribute('data-separator-notes', SEPARADOR_NOTAS)

  const modelo = document.createElement('script')
  modelo.type = 'text/template'
  modelo.textContent = resolverImagens(markdown, imagens)
  secao.appendChild(modelo)
  slides.appendChild(secao)

  const deck = new Reveal({
    plugins: [Markdown, Highlight, Notes, Search, Zoom],
    hash: true,
    slideNumber: 'c/t',
    transition: 'slide',
    ...configuracao
  })

  return deck.initialize().then(async () => {
    await desenharDiagramas()
    deck.layout()
  })
}

/** Troca blocos ```mermaid por diagramas desenhados. Só carrega a biblioteca se houver algum. */
async function desenharDiagramas() {
  const blocos = [...document.querySelectorAll('pre code.language-mermaid, pre code.mermaid')]
  if (blocos.length === 0) return

  const { default: mermaid } = await import('mermaid')
  mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    themeVariables: {
      fontFamily: 'Poppins, sans-serif',
      primaryColor: '#fcd5e3',
      primaryBorderColor: '#d6336c',
      primaryTextColor: '#3b1a2c',
      lineColor: '#a61e4d',
      secondaryColor: '#e9d8fd',
      tertiaryColor: '#fff0f6'
    }
  })

  for (const [i, codigo] of blocos.entries()) {
    try {
      const { svg } = await mermaid.render(`diagrama-${i}`, codigo.textContent)
      const figura = document.createElement('div')
      figura.className = 'diagrama'
      figura.innerHTML = svg
      codigo.closest('pre').replaceWith(figura)
    } catch (erro) {
      console.warn('Mermaid: diagrama inválido', erro)
    }
  }
}
