// Strică intenționat copii ale lui dist/ și verifică dacă auditul le prinde.
import assert from 'node:assert'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const audit = (d) => spawnSync(process.execPath, ['scripts/audit.mjs', d], { encoding: 'utf8' })
const inlocuieste = (f, a, b) => (d) => {
  const p = join(d, f), s = readFileSync(p, 'utf8')
  assert(s.replace(a, b) !== s, `nu am ce strica în ${f}: ${a}`)
  writeFileSync(p, s.replace(a, b))
}
const stricaciuni = [
  ['link intern rupt', inlocuieste('index.html', 'href="/contact"', 'href="/contacte"'), 'link intern rupt'],
  ['pagina 404 ștearsă', (d) => rmSync(join(d, '404.html')), 'lipsesc: 404.html'],
  ['alt preț', inlocuieste('servicii.html', '150 lei', '170 lei'), 'preț necunoscut: 170'],
  ['alt telefon', inlocuieste('contact.html', '0720 048 708', '0720 048 709'), 'alt telefon'],
  ['alt număr de recenzii', inlocuieste('index.html', /din 136 de/, 'din 100 de'), 'număr de recenzii 100'],
  ['cuvânt interzis', inlocuieste('service-it-ilfov.html', '</h1>', ' cu garanție</h1>'), 'cuvânt interzis'],
  ['nume întreg de recenzent', inlocuieste('index.html', 'Ana A.,', 'Ana Anonim,'), 'nume întreg de recenzent'],
  ['curățare în pachetul complet', inlocuieste('index.html', 'Windows activat și programele de care ai nevoie', 'Windows activat, programe și curățare'), 'curățarea apare'],
  ['pagină care pornește dark', inlocuieste('index.html', 'data-theme="light"', 'data-theme="dark"'), 'nu pornește pe tema light'],
  ['canonical cu slash', inlocuieste('servicii.html', /(rel="canonical" href="[^"]*)/, '$1/'), 'canonical greșit'],
  ['aggregateRating', inlocuieste('index.html', '"@type":"LocalBusiness"', '"@type":"LocalBusiness","aggregateRating":{}'), 'aggregateRating'],
  ['noindex pe o pagină bună', inlocuieste('contact.html', '<link rel="canonical"', '<meta name="robots" content="noindex"><link rel="canonical"'), 'noindex pe o pagină'],
  ['coordonate greșite', inlocuieste('index.html', '44.3761889,"longitude', '45.1,"longitude'), 'coordonate greșite'],
  ['cod poștal greșit', inlocuieste('index.html', '"postalCode":"077160"', '"postalCode":"077161"'), 'adresa din JSON-LD'],
  ['program greșit', inlocuieste('index.html', '"closes":"23:59"', '"closes":"18:00"'), 'nu e non-stop'],
  ['breadcrumb spre altă adresă', inlocuieste('contact.html', '"item":"https://winservit.ro', '"item":"https://winservit.ro/x'), 'breadcrumb greșit'],
  ['altă notă', inlocuieste('llms.txt', '5,0 din', '4,9 din'), 'nota 4,9'],
  ['preț schimbat doar în JSON-LD', inlocuieste('instalare-windows-bucuresti.html', '"price":250', '"price":200'), 'preț greșit în JSON-LD'],
  ['robots.txt blochează site-ul', inlocuieste('robots.txt', 'Allow: /', 'Disallow: /'), 'robots.txt blochează'],
  ['dată din viitor în sitemap', inlocuieste('sitemap.xml', /<lastmod>[^<]*/, '<lastmod>2090-01-01'), 'dată din viitor'],
  ['link intern cu http', inlocuieste('index.html', 'href="/contact"', 'href="http://winservit.ro/contact"'), 'link intern absolut'],
  ['microdate', inlocuieste('index.html', '<h1', '<h1 itemprop="name"'), 'microdate'],
  ['imagine fără alt', inlocuieste('index.html', / alt="[^"]*"/, ''), 'imagine fără alt'],
]

assert.equal(audit('dist').status, 0, 'dist/ trebuie să treacă înainte de test: ' + audit('dist').stderr)
for (const [nume, strica, asteptat] of stricaciuni) {
  const d = mkdtempSync(join(tmpdir(), 'winservit-audit-'))
  try {
    cpSync('dist', d, { recursive: true })
    strica(d)
    const r = audit(d)
    assert.equal(r.status, 1, `auditul nu a prins: ${nume}`)
    assert(r.stderr.includes(asteptat), `alt mesaj la "${nume}": ${r.stderr}`)
    console.log(`prins: ${nume}`)
  } finally {
    rmSync(d, { recursive: true, force: true })
  }
}
console.log(`OK: ${stricaciuni.length} din ${stricaciuni.length} stricăciuni prinse`)
