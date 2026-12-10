// Genera en dist/ los archivos para agentes y buscadores a partir de agent/content.mjs:
// llms.txt, sitemap.xml y las páginas HTML /about, /contact, /privacy y 404.html.
import { writeFileSync } from 'node:fs'
import { SITE, NAME, PAGES, LLMS_TXT, NOT_FOUND_MD, sitemapXml } from '../agent/content.mjs'

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Markdown -> HTML para el subconjunto usado en content.mjs */
export function mdToHtml(md) {
  const inline = s => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\[(.+?)\]\((.+?)\)/g, (_, t, u) => `<a href="${u.replace(SITE, '') || '/'}">${t}</a>`)
    .replace(/(^|\s)(https:\/\/[^\s<]+)/g, '$1<a href="$2" rel="noopener">$2</a>')
  const out = []
  let list = null
  const close = () => { if (list) { out.push(`</${list}>`); list = null } }
  for (const line of md.split('\n')) {
    const h = line.match(/^(#{1,3}) (.*)/)
    const ul = line.match(/^- (.*)/)
    const ol = line.match(/^\d+\. (.*)/)
    if (h) { close(); out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`) }
    else if (ul || ol) {
      const tag = ul ? 'ul' : 'ol'
      if (list !== tag) { close(); out.push(`<${tag}>`); list = tag }
      out.push(`<li>${inline((ul || ol)[1])}</li>`)
    } else if (line.trim()) { close(); out.push(`<p>${inline(line)}</p>`) }
    else close()
  }
  close()
  return out.join('\n')
}

const CSS = `:root{color-scheme:light dark;--bg:#F6F8FB;--card:#fff;--text:#0F172A;--muted:#475569;--accent:#1E40AF;--line:#E2E8F0}
@media (prefers-color-scheme:dark){:root{--bg:#0B1120;--card:#111a2e;--text:#E2E8F0;--muted:#94A3B8;--accent:#93C5FD;--line:#1E293B}}
*{box-sizing:border-box}body{margin:0;font:16px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--text)}
header,main,footer{width:min(760px,100% - 2rem);margin-inline:auto}
header{display:flex;align-items:center;justify-content:space-between;padding:1.25rem 0}
.logo{display:inline-flex;align-items:center;gap:.5rem;font-weight:700;color:var(--text);text-decoration:none}
.logo i{display:grid;place-items:center;width:2rem;height:2rem;border-radius:.5rem;background:#1E40AF;color:#fff;font-style:normal}
main{background:var(--card);border:1px solid var(--line);border-radius:1rem;padding:clamp(1.25rem,4vw,2.5rem)}
h1{font-size:clamp(1.6rem,4vw,2.1rem);line-height:1.2;margin:0 0 1rem}h2{font-size:1.2rem;margin:2rem 0 .5rem}
p,li{color:var(--muted)}strong{color:var(--text)}a{color:var(--accent)}a:hover{text-decoration-thickness:2px}
nav a{margin-left:1rem;font-size:.95rem}footer{padding:1.5rem 0;color:var(--muted);font-size:.9rem}`

function page({ path, md, title, status404 = false }) {
  const desc = md.split('\n').find(l => l && !l.startsWith('#') && !l.startsWith('-'))?.replace(/[*`]/g, '').slice(0, 155) ?? ''
  const canonical = status404 ? '' : `\n<link rel="canonical" href="${SITE}${path}">`
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · ${NAME}</title>
<meta name="description" content="${esc(desc)}">${canonical}${status404 ? '\n<meta name="robots" content="noindex">' : ''}
<meta property="og:title" content="${esc(title)} · ${NAME}">
<meta property="og:type" content="website">
<meta property="og:image" content="${SITE}/og-image.png">
<link rel="icon" href="/favicon.ico">
<style>${CSS}</style>
</head>
<body>
<header><a class="logo" href="/"><i aria-hidden="true">I</i>${NAME}</a><nav aria-label="Secundaria"><a href="/about">Sobre</a><a href="/contact">Contacto</a><a href="/privacy">Privacidad</a></nav></header>
<main>
${mdToHtml(md)}
</main>
<footer>© 2026 ${NAME} · <a href="/">Volver al inicio</a></footer>
</body>
</html>
`
}

const TITLES = { '/about': 'Sobre ImpulsaFP', '/contact': 'Contacto', '/privacy': 'Política de privacidad' }

export function build(dir = 'dist', today = new Date().toISOString().slice(0, 10)) {
  writeFileSync(`${dir}/llms.txt`, LLMS_TXT)
  writeFileSync(`${dir}/sitemap.xml`, sitemapXml(today))
  for (const [path, title] of Object.entries(TITLES)) {
    writeFileSync(`${dir}${path}.html`, page({ path, md: PAGES[path], title }))
  }
  writeFileSync(`${dir}/404.html`, page({ path: '/404', md: NOT_FOUND_MD, title: 'Página no encontrada', status404: true }))
  console.log('Archivos para agentes OK -> llms.txt, sitemap.xml, about, contact, privacy, 404')
}

if (process.argv[1]?.endsWith('agent-files.mjs')) build()
