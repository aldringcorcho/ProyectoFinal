// Vercel Routing Middleware: negociación de contenido para agentes.
// - Accept: text/markdown  -> Markdown de la página (200) o error 404 en Markdown.
// - Cualquier otro Accept  -> sigue el flujo normal (HTML estático, sin cambios).
import { next } from '@vercel/functions'
import { PAGES, NOT_FOUND_MD } from './agent/content.mjs'

// Archivos estáticos que existen y deben servirse siempre tal cual
const STATIC = new Set(['/llms.txt', '/robots.txt', '/sitemap.xml', '/favicon.ico', '/og-image.png'])

/**
 * ¿Pide el cliente Markdown? Cualquier Accept que mencione text/markdown.
 * Debe coincidir con la condición `missing` de vercel.json (regex .*text/markdown.*), que
 * evita añadir "Content-Encoding: gzip" (HTML precomprimido) a las respuestas Markdown.
 */
export function wantsMarkdown(accept) {
  return /text\/markdown/i.test(accept ?? '')
}

/** Normaliza la ruta: sin barra final, /index.html -> / , /about.html -> /about */
export function normalize(pathname) {
  let p = pathname.replace(/\/+$/, '') || '/'
  if (p === '/index.html' || p === '/index') return '/'
  if (p.endsWith('.html')) p = p.slice(0, -5)
  return p
}

const mdHeaders = {
  'Content-Type': 'text/markdown; charset=utf-8',
  Vary: 'Accept',
  'Cache-Control': 'public, max-age=0, must-revalidate',
}

export default function middleware(request) {
  if (!wantsMarkdown(request.headers.get('accept'))) return next()

  const { pathname } = new URL(request.url)
  if (STATIC.has(pathname) || pathname.startsWith('/assets/')) return next()

  const page = PAGES[normalize(pathname)]
  const body = request.method === 'HEAD' ? null : (page ?? NOT_FOUND_MD)
  return new Response(body, { status: page ? 200 : 404, headers: mdHeaders })
}

export const config = { matcher: '/((?!assets/).*)' }
