// Negociación de Markdown y 404 para agentes (middleware.js).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import middleware, { wantsMarkdown, normalize } from '../middleware.js'
import { PAGES } from '../agent/content.mjs'

const BASE = 'https://proyectofinal-delta-lake.vercel.app'
const req = (path, accept, method = 'GET') =>
  middleware(new Request(BASE + path, { method, headers: accept ? { accept } : {} }))
const passesThrough = res => res.headers.get('x-middleware-next') === '1'

test('wantsMarkdown detecta text/markdown en Accept', () => {
  assert.equal(wantsMarkdown('text/markdown'), true)
  assert.equal(wantsMarkdown('text/markdown, text/html;q=0.9'), true)
  assert.equal(wantsMarkdown('text/html,application/xhtml+xml,*/*;q=0.8'), false)
  assert.equal(wantsMarkdown(null), false)
})

test('normalize unifica rutas equivalentes', () => {
  assert.equal(normalize('/'), '/')
  assert.equal(normalize('/index.html'), '/')
  assert.equal(normalize('/about/'), '/about')
  assert.equal(normalize('/privacy.html'), '/privacy')
})

test('navegadores (Accept: text/html) siguen recibiendo el HTML estático', () => {
  assert.ok(passesThrough(req('/', 'text/html,application/xhtml+xml,*/*;q=0.8')))
  assert.ok(passesThrough(req('/about', 'text/html')))
  assert.ok(passesThrough(req('/no-existe', undefined)))
})

test('Accept: text/markdown en la home devuelve Markdown 200 con Vary: Accept', async () => {
  const res = req('/', 'text/markdown')
  assert.equal(res.status, 200)
  assert.match(res.headers.get('content-type'), /^text\/markdown/)
  assert.match(res.headers.get('vary'), /Accept/)
  const body = await res.text()
  assert.equal(body, PAGES['/'])
  assert.match(body, /^# ImpulsaFP/)
})

test('páginas de confianza disponibles en Markdown', async () => {
  for (const p of ['/about', '/contact', '/privacy']) {
    const res = req(p, 'text/markdown')
    assert.equal(res.status, 200, p)
    assert.ok((await res.text()).length >= 500, `${p} >= 500 caracteres`)
  }
})

test('ruta inexistente con Accept: text/markdown -> 404 con cuerpo Markdown y enlaces', async () => {
  const res = req('/__ora-404-probe', 'text/markdown')
  assert.equal(res.status, 404)
  assert.match(res.headers.get('content-type'), /^text\/markdown/)
  const body = await res.text()
  assert.ok(body.length >= 20)
  assert.match(body, /llms\.txt/)
  assert.match(body, /sitemap\.xml/)
})

test('HEAD con Markdown no lleva cuerpo', async () => {
  const res = req('/', 'text/markdown', 'HEAD')
  assert.equal(res.status, 200)
  assert.equal(await res.text(), '')
})

test('archivos estáticos para agentes no se interceptan', () => {
  for (const p of ['/llms.txt', '/sitemap.xml', '/robots.txt', '/og-image.png', '/assets/x.js']) {
    assert.ok(passesThrough(req(p, 'text/markdown')), p)
  }
})
