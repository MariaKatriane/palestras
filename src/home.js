// A lista da home é montada a partir dos meta.json de cada pasta em palestras/.
// Basta criar a pasta com um meta.json que ela aparece aqui.
const arquivos = import.meta.glob('../palestras/*/meta.json', { eager: true })

const palestras = Object.entries(arquivos)
  .map(([caminho, modulo]) => ({
    slug: caminho.split('/').at(-2),
    ...(modulo.default ?? modulo)
  }))
  .sort((a, b) => String(b.data ?? '').localeCompare(String(a.data ?? '')))

const formatarData = (data) => {
  if (!data) return ''
  const [ano, mes, dia] = String(data).split('-').map(Number)
  if (!ano) return ''
  const d = new Date(Date.UTC(ano, (mes || 1) - 1, dia || 1))
  return new Intl.DateTimeFormat('pt-BR', {
    day: mes && dia ? '2-digit' : undefined,
    month: mes ? 'long' : undefined,
    year: 'numeric',
    timeZone: 'UTC'
  }).format(d)
}

const escapar = (texto) =>
  String(texto ?? '').replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]
  )

const contexto = (palestra) =>
  [palestra.evento, formatarData(palestra.data), palestra.local].filter(Boolean).join(', ')

const lista = document.querySelector('#lista')
const contagem = document.querySelector('#contagem')

if (palestras.length === 0) {
  lista.innerHTML = `
    <p class="vazio">
      Nenhuma palestra ainda. Rode <code>npm run nova "Título da palestra"</code> para criar a
      primeira.
    </p>`
} else {
  lista.innerHTML = palestras
    .map((palestra) => {
      const ano = String(palestra.data ?? '').slice(0, 4)
      const detalhes = contexto(palestra)
      return `
        <article class="palestra">
          ${ano ? `<span class="palestra__ano">${escapar(ano)}</span>` : ''}
          <h2 class="palestra__titulo">${escapar(palestra.titulo ?? palestra.slug)}</h2>
          <p class="palestra__descricao">${escapar(palestra.descricao ?? '')}</p>
          ${detalhes ? `<p class="palestra__contexto">${escapar(detalhes)}</p>` : ''}
          <a class="palestra__acao" href="palestras/${escapar(palestra.slug)}/">
            Abrir apresentação
          </a>
        </article>`
    })
    .join('')
}

contagem.textContent =
  palestras.length === 1 ? '1 palestra no acervo' : `${palestras.length} palestras no acervo`
