// Comprueba la salida de `npm run build` (ejecútalo antes de `npm test`).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { SITE, SITEMAP_PATHS } from '../agent/content.mjs'
import { mdToHtml } from '../scripts/agent-files.mjs'

const dist = f => readFileSync(new URL(`../dist/${f}`, import.meta.url), 'utf8')
const text = html => html.replace(/<style>[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')

test('home: canonical, lang, og:image y og:type', () => {
  const html = dist('index.html')
  assert.match(html, /<html lang="es">/)
  assert.match(html, new RegExp(`<link rel="canonical" href="${SITE}/">`))
  assert.match(html, /<meta property="og:type" content="website">/)
  assert.match(html, new RegExp(`<meta property="og:image" content="${SITE}/og-image.png">`))
  assert.ok(existsSync(new URL('../dist/og-image.png', import.meta.url)))
})

test('home: JSON-LD válido con Organization, WebSite y WebApplication', () => {
  const m = dist('index.html').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(m, 'hay JSON-LD')
  const graph = JSON.parse(m[1])['@graph']
  const types = graph.map(n => n['@type'])
  for (const t of ['Organization', 'WebSite', 'WebApplication']) assert.ok(types.includes(t), t)
  const org = graph.find(n => n['@type'] === 'Organization')
  assert.equal(org.name, 'ImpulsaFP')
  assert.equal(org.url, `${SITE}/`)
})

test('home: las palabras clave del JSON-LD aparecen en la página', () => {
  const html = dist('index.html').toLowerCase()
  for (const k of ['prácticas fct', 'empleo junior', 'cv con ia', 'centros']) assert.ok(html.includes(k), k)
})

test('sitemap.xml válido con todas las páginas y lastmod', () => {
  const xml = dist('sitemap.xml')
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>/)
  assert.match(xml, /<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/)
  for (const p of SITEMAP_PATHS) assert.ok(xml.includes(`<loc>${SITE}${p}</loc>`), p)
  assert.equal((xml.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g) || []).length, SITEMAP_PATHS.length)
})

test('robots.txt enlaza el sitemap', () => {
  assert.match(dist('robots.txt'), new RegExp(`Sitemap: ${SITE}/sitemap.xml`))
})

test('llms.txt sigue el formato (H1, resumen, secciones) e incluye "when to use"', () => {
  const t = dist('llms.txt')
  assert.match(t, /^# ImpulsaFP\n\n> .+/)
  assert.match(t, /## When to use ImpulsaFP/)
  assert.match(t, /## How to use it/)
  assert.match(t, /\[.+\]\(https:\/\/.+\)/)
})

test('páginas de confianza: HTML con >= 500 caracteres de contenido y canonical', () => {
  for (const p of ['about', 'contact', 'privacy']) {
    const html = dist(`${p}.html`)
    assert.ok(text(html.match(/<main>([\s\S]*)<\/main>/)[1]).length >= 500, p)
    assert.match(html, new RegExp(`<link rel="canonical" href="${SITE}/${p}">`))
    assert.match(html, /<html lang="es">/)
  }
})

test('404.html existe, enlaza a inicio y llms.txt y no se indexa', () => {
  const html = dist('404.html')
  assert.match(html, /noindex/)
  assert.match(html, /href="\/llms.txt"/)
  assert.match(html, /href="\/"/)
})

test('el footer de la home enlaza las páginas de confianza', () => {
  const html = dist('index.html')
  for (const p of ['/about', '/contact', '/privacy']) assert.ok(html.includes(`href="${p}"`), p)
})

test('mdToHtml convierte títulos, listas, negritas y enlaces internos', () => {
  const html = mdToHtml(`# T\n\n- **a** [x](${SITE}/about)\n\n1. uno`)
  assert.equal(html, '<h1>T</h1>\n<ul>\n<li><strong>a</strong> <a href="/about">x</a></li>\n</ul>\n<ol>\n<li>uno</li>\n</ol>')
})
