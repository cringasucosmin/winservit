/* ─────────────────────────────────────────────────────────
   Genereaza public/og-image.png (1200x630) in branding-ul light.
   Ruleaza: node scripts/generate-og.mjs
   Necesita: sharp (devDependency).
   ───────────────────────────────────────────────────────── */

import sharp from 'sharp'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')

const WIDTH = 1200
const HEIGHT = 630

const ACCENT = '#14567A'
const BG = '#F6F7F9'
const INK = '#0F172A'
const INK_2 = '#475569'

// Logo embed (base64) — colt stanga-sus
const logoData = readFileSync(resolve(ROOT, 'public/logo.png')).toString('base64')
const logoHref = `data:image/png;base64,${logoData}`

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}"
     xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <rect width="${WIDTH}" height="${HEIGHT}" fill="${BG}"/>
  <rect x="0" y="0" width="12" height="${HEIGHT}" fill="${ACCENT}"/>

  <!-- Brand -->
  <image x="80" y="70" width="84" height="84" xlink:href="${logoHref}" preserveAspectRatio="xMidYMid meet"/>
  <text x="180" y="127" font-family="Arial, Helvetica, sans-serif" font-size="44" font-weight="700">
    <tspan fill="${ACCENT}">Win</tspan><tspan fill="${INK}">ServIT</tspan>
  </text>

  <!-- Titlu -->
  <text x="80" y="315" font-family="Georgia, 'Times New Roman', serif" font-size="88" font-weight="700" fill="${ACCENT}">Instalare Windows</text>
  <text x="80" y="420" font-family="Georgia, 'Times New Roman', serif" font-size="88" font-weight="700" fill="${INK}">de la 150 lei</text>

  <!-- Subtext -->
  <text x="80" y="520" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="500" fill="${INK_2}">5.0 &#183; 100+ recenzii Google &#183; Popeşti-Leordeni &amp; Ilfov</text>

  <!-- Linie accent -->
  <rect x="82" y="548" width="120" height="5" rx="2.5" fill="${ACCENT}"/>
</svg>`

await sharp(Buffer.from(svg))
  .png()
  .toFile(resolve(ROOT, 'public/og-image.png'))

console.log('OK -> public/og-image.png (1200x630)')
