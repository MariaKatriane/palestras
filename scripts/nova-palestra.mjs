#!/usr/bin/env node
// Cria uma palestra nova a partir de template/.
// Uso: npm run nova "Título da palestra"
//      npm run nova -- --privada "Título da palestra"   (cria em privadas/, fora da home)

import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

const raiz = resolve(import.meta.dirname, '..')
const template = resolve(raiz, 'template')

const argumentos = process.argv.slice(2)
const privada = argumentos.includes('--privada')
const pasta = privada ? 'privadas' : 'palestras'
const titulo = argumentos
  .filter((arg) => arg !== '--privada')
  .join(' ')
  .trim()

if (!titulo) {
  console.error('Informe o título. Exemplo: npm run nova "Filas no Laravel"')
  process.exit(1)
}

const slugificar = (texto) =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const slug = slugificar(titulo)
const destino = resolve(raiz, pasta, slug)

if (existsSync(destino)) {
  console.error(`Já existe uma palestra em ${pasta}/${slug}. Escolha outro título.`)
  process.exit(1)
}

const hoje = new Date().toISOString().slice(0, 10)

await mkdir(destino, { recursive: true })
await cp(template, destino, { recursive: true })

for (const arquivo of await readdir(destino, { withFileTypes: true })) {
  if (!arquivo.isFile()) continue
  const caminho = resolve(destino, arquivo.name)
  const conteudo = await readFile(caminho, 'utf8')
  await writeFile(caminho, conteudo.replaceAll('{{TITULO}}', titulo).replaceAll('{{DATA}}', hoje))
}

console.log(`Palestra criada em ${pasta}/${slug}/`)
console.log('  slides.md   conteúdo dos slides')
console.log(
  privada
    ? '  meta.json   título, descrição e evento (não aparece na página inicial)'
    : '  meta.json   título, descrição e evento (aparecem na página inicial)'
)
console.log(`\nRode "npm run dev" e abra http://localhost:5173/${pasta}/${slug}/`)
