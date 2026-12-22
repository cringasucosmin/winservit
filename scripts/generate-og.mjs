// Regenerează imaginile de brand din public/: npm run og (după schimbarea telefonului sau a stilului)
import sharp from 'sharp'
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { NUME, TEL_AFISAT } from '../src/config.js'

const cale = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url))
const semn = (raza) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${raza}" fill="#173f9e"/><path d="M13 20l9 25 10-22 10 22 9-25" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="13" r="4.5" fill="#ff8a3d"/></svg>`

writeFileSync(cale('public/favicon.svg'), semn(14) + '\n')
await sharp(Buffer.from(semn(14)), { density: 600 }).resize(512).png().toFile(cale('public/logo.png'))
await sharp(Buffer.from(semn(0)), { density: 400 }).resize(180).png().toFile(cale('public/apple-touch-icon.png'))

const text = (t, marime, culoare) =>
  sharp({ text: { text: `<span foreground="${culoare}">${t}</span>`, font: `Lexend ${marime}`, fontfile: cale('scripts/lexend-600.ttf'), rgba: true, dpi: 72, spacing: 6 } }).png().toBuffer()

const poza = await sharp(cale('src/assets/lenovo-instalare.webp')).resize({ width: 540 }).toBuffer()
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#173f9e' } })
  .composite([
    { input: poza, left: 640, top: 172 },
    { input: await sharp(Buffer.from(semn(14)), { density: 300 }).resize(64).png().toBuffer(), left: 64, top: 60 },
    { input: await text(NUME, 38, '#ffffff'), left: 144, top: 78 },
    { input: await text('Instalare\nWindows și\nservice laptop', 70, '#ffffff'), left: 64, top: 180 },
    { input: await text(TEL_AFISAT, 46, '#ff8a3d'), left: 64, top: 510 },
  ])
  .png({ palette: true })
  .toFile(cale('public/og-image.png'))
