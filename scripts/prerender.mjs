// Inyecta el HTML renderizado de React en dist/index.html (SEO + LCP rápido)
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
const tpl = readFileSync('dist/index.html', 'utf8')
writeFileSync('dist/index.html', tpl.replace('<!--app-html-->', render()))
rmSync('dist-ssr', { recursive: true, force: true })
console.log('Prerender OK -> dist/index.html')
