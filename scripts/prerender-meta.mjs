/**
 * prerender-meta.mjs
 *
 * Ruleaza automat dupa `vite build` (vezi package.json -> "build").
 * Citeste dist/index.html (shell-ul SPA) si genereaza dist/<ruta>/index.html
 * pentru fiecare ruta, cu meta-urile rescrise corect per pagina.
 *
 * De ce: Netlify serveste fisierele statice INAINTEA redirect-urilor SPA, deci
 * dist/servicii/index.html va fi servit direct pentru /servicii, cu title/desc
 * corecte pentru crawlere (care nu asteapta react-helmet sa ruleze). Fallback-ul
 * /* -> /index.html 200 ramane pentru orice alta ruta.
 *
 * Fara dependinte noi — doar string replace/regex pe dist/index.html.
 */

import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DIST = join(__dirname, '..', 'dist')
const BASE_URL = 'https://winservit.ro'

/* ─── Harta rutelor ──────────────────────────────────────────
 * SURSA DE ADEVAR: title + description trebuie sa fie IDENTICE cu
 * props-urile componentei SEO din src/pages/*.jsx.
 * La orice schimbare a acelor props, SINCRONIZEAZA si aici.
 * ──────────────────────────────────────────────────────────── */
const ROUTES = [
  {
    // src/pages/Servicii.jsx
    path: '/servicii',
    title: 'Servicii IT la Domiciliu | Instalare Windows, Reparații PC | WinServIT',
    description: 'Instalare Windows 10/11 de la 150 lei, reparații PC și laptop, optimizare sistem, consultanță hardware. Deplasare la domiciliu în București, Popești-Leordeni și Ilfov. 0720 048 708',
  },
  {
    // src/pages/Contact.jsx
    path: '/contact',
    title: 'Contact WinServIT | Telefon, WhatsApp, Locație | Popești-Leordeni',
    description: 'Sună la 0720 048 708 sau trimite mesaj pe WhatsApp. Disponibil 7 zile din 7, Non-stop. Servicii IT în Popești-Leordeni, București și județul Ilfov.',
  },
  {
    // src/pages/PoliticaConfidentialitate.jsx
    path: '/politica-confidentialitate',
    title: 'Politică de Confidențialitate | WinServIT',
    description: 'Politica de confidențialitate WinServIT — cum colectăm, utilizăm și protejăm datele tale personale, conform GDPR.',
  },
  {
    // src/pages/InstalareWindowsSector4.jsx
    path: '/instalare-windows-sector-4',
    title: 'Instalare Windows Sector 4 București la Domiciliu | WinServIT',
    description: 'Instalare Windows 10/11 la domiciliu în Sector 4 București — Berceni, Tineretului, Văcărești. De la 150 lei, vin în aceeași zi din Popești-Leordeni. 0720 048 708',
  },
  {
    // src/pages/ServiceItIlfov.jsx
    path: '/service-it-ilfov',
    title: 'Service IT Ilfov — Reparații Calculatoare la Domiciliu | WinServIT',
    description: 'Service IT și reparații PC/laptop la domiciliu în Ilfov: Popești-Leordeni, Jilava, Vidra, Glina, Berceni. Diagnostic clar, preț dinainte. 0720 048 708',
  },
]

// Escape minimal pentru continut care intra in atribute/text HTML.
const esc = (s) =>
  s.replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

function rewrite(html, { path, title, description }) {
  const canonical = `${BASE_URL}${path}`
  const t = esc(title)
  const d = esc(description)
  const c = esc(canonical)

  // Perechi [regex de gasit in dist/index.html, tag nou].
  // Folosim functie ca replacement ca sa evitam interpretarea lui $ din string.
  const rules = [
    [/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`],
    [/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${d}" />`],
    [/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${t}" />`],
    [/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${d}" />`],
    [/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${c}" />`],
    [/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${t}" />`],
    [/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${d}" />`],
  ]

  let out = html
  for (const [re, replacement] of rules) {
    if (!re.test(out)) {
      throw new Error(`[prerender] Pattern negasit in dist/index.html pentru ${path}: ${re}`)
    }
    out = out.replace(re, () => replacement)
  }

  // canonical: index.html nu are unul (helmet il pune la runtime), deci
  // il inseram/inlocuim aici pentru varianta statica.
  const canonicalTag = `<link rel="canonical" href="${c}" />`
  if (/<link rel="canonical"[^>]*>/.test(out)) {
    out = out.replace(/<link rel="canonical"[^>]*>/, () => canonicalTag)
  } else {
    out = out.replace(/<\/title>/, () => `</title>\n  ${canonicalTag}`)
  }

  return out
}

async function main() {
  const template = await readFile(join(DIST, 'index.html'), 'utf8')

  for (const route of ROUTES) {
    const html = rewrite(template, route)
    const outDir = join(DIST, route.path.replace(/^\//, ''))
    await mkdir(outDir, { recursive: true })
    await writeFile(join(outDir, 'index.html'), html, 'utf8')
    console.log(`[prerender] dist${route.path}/index.html`)
  }

  console.log(`[prerender] gata — ${ROUTES.length} rute prerendered`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
