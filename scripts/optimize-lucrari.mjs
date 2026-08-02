import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'lucrari')

// Selecția aleasă, în ordinea afișării în galerie.
const gallery = [
  '2026-03-26.jpg',      // lucrare-1: ASUS TUF, instalare Windows 11 (51%)
  '2026-06-10.jpg',      // lucrare-2: intervenție la domiciliu, Windows 11 + imprimantă
  '2026-03-26 (2).jpg',  // lucrare-3: Sony VAIO vechi, reinstalare Windows
  '2026-03-27 (2).jpg',  // lucrare-4: depanare, ecran albastru de eroare (BSOD)
  '2026-03-27.jpg',      // lucrare-5: carcasă PC gaming cu RGB
  '2026-03-26 (1).jpg',  // lucrare-6: stație gaming completă, configurată
]

const results = []

for (let i = 0; i < gallery.length; i++) {
  const src = path.join(root, gallery[i])
  const outName = `lucrare-${i + 1}.webp`
  const info = await sharp(src)
    .rotate() // aplică orientarea din EXIF
    .resize({ width: 800, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(outDir, outName))
  results.push({ outName, from: gallery[i], w: info.width, h: info.height, kb: Math.round(info.size / 1024) })
}

// Variantă hero ~1200px din poza orizontală.
const heroSrc = path.join(root, '2026-06-10.jpg')
const heroInfo = await sharp(heroSrc)
  .rotate()
  .resize({ width: 1200, withoutEnlargement: true })
  .webp({ quality: 80 })
  .toFile(path.join(outDir, 'lucrare-hero.webp'))
results.push({ outName: 'lucrare-hero.webp', from: '2026-06-10.jpg', w: heroInfo.width, h: heroInfo.height, kb: Math.round(heroInfo.size / 1024) })

for (const r of results) console.log(`${r.outName.padEnd(18)} ${String(r.w)+'x'+r.h} ${r.kb}KB  <- ${r.from}`)
