import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const raiz = import.meta.dirname

// Cada pasta em palestras/ ou privadas/ com um index.html vira uma página do build.
// Criar uma palestra nova não exige mexer neste arquivo.
// As de privadas/ entram no build, mas ficam fora da home (o glob de src/home.js só olha palestras/).
const paginasDe = (pasta) => {
  const base = resolve(raiz, pasta)
  if (!existsSync(base)) return []
  return readdirSync(base, { withFileTypes: true })
    .filter((item) => item.isDirectory())
    .map((item) => resolve(base, item.name, 'index.html'))
    .filter((caminho) => existsSync(caminho))
    .map((caminho) => [`${pasta}-${caminho.split('/').at(-2)}`, caminho])
}

const paginasDasPalestras = Object.fromEntries([...paginasDe('palestras'), ...paginasDe('privadas')])

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        indice: resolve(raiz, 'index.html'),
        ...paginasDasPalestras
      }
    }
  }
})
