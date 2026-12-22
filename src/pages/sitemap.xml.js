import { execFileSync } from 'node:child_process'
import { SITE } from '../config.js'

const git = (...a) => {
  try { return execFileSync('git', a, { encoding: 'utf8' }).trim() } catch { return '' }
}
const azi = new Date().toISOString().slice(0, 10)

// Data ultimului commit al paginii; data build-ului dacă fișierul e modificat sau încă necomis.
const lastmod = (f) => (git('status', '--porcelain', '--', f) ? azi : git('log', '-1', '--format=%cs', '--', f) || azi)

export const GET = () => {
  const pagini = Object.keys(import.meta.glob('./*.astro'))
    .filter((f) => !/\/(404|multumesc)\./.test(f))
    .map((f) => ({ url: SITE + f.replace(/^\.|\.astro$/g, '').replace(/^\/index$/, ''), data: lastmod('src/pages/' + f.slice(2)) }))
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pagini.map((p) => `  <url><loc>${p.url}</loc><lastmod>${p.data}</lastmod></url>`).join('\n')}
</urlset>
`)
}
