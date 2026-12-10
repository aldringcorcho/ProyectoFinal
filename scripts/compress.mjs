// Precompresión: después del build, cada archivo de texto de dist/ se sustituye por su
// versión gzip (nivel 9, máxima compresión) con el MISMO nombre. vercel.json añade la
// cabecera "Content-Encoding: gzip" a esas rutas, así Vercel sirve el archivo tal cual,
// ya comprimido, en lugar de comprimirlo al vuelo.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { gzipSync, constants } from 'node:zlib'

const DIR = 'dist'
// Solo HTML/CSS/JS. llms.txt, sitemap.xml y robots.txt se dejan sin precomprimir para que
// cualquier cliente (agentes, curl sin --compressed) los lea; Vercel los comprime al vuelo
// si el cliente lo admite. 404.html tampoco: se sirve en rutas desconocidas, a las que
// vercel.json no puede añadir la cabecera Content-Encoding.
const TEXT = new Set(['.html', '.css', '.js'])
const SKIP = new Set(['404.html'])
let before = 0, after = 0

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const file = join(dir, name)
    if (statSync(file).isDirectory()) { walk(file); continue }
    if (!TEXT.has(extname(name)) || SKIP.has(name)) continue
    const raw = readFileSync(file)
    const gz = gzipSync(raw, { level: constants.Z_BEST_COMPRESSION })
    writeFileSync(file, gz)
    before += raw.length; after += gz.length
    console.log(`  ${file.padEnd(36)} ${(raw.length / 1024).toFixed(1).padStart(6)} KB -> ${(gz.length / 1024).toFixed(1).padStart(5)} KB`)
  }
}

walk(DIR)
console.log(`Compresión OK: ${(before / 1024).toFixed(1)} KB -> ${(after / 1024).toFixed(1)} KB`)
