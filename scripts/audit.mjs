// Verifică site-ul construit, așa cum îl primește un browser fără JavaScript.
// Folosire: npm run audit [-- alt-folder]. Iese cu cod 1 dacă găsește o eroare.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import * as cfg from '../src/config.js'

const DIST = process.argv[2] ?? 'dist'
const { SITE, TEL, TEL_AFISAT, RECENZII, NOTA, PRETURI } = cfg
const recenzii = JSON.parse(readFileSync(new URL('../src/data/recenzii.json', import.meta.url), 'utf8'))
const NOINDEX = ['404.html', 'multumesc.html']
const sume = Object.values(PRETURI).map((p) => p.suma)

const erori = []
const citeste = (f) => readFileSync(join(DIST, f), 'utf8')
const decodeaza = (s) => s.replace(/&#(x?)([\da-f]+);/gi, (_, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10))).replace(/&(quot|lt|gt|nbsp|amp);/g, (_, e) => ({ quot: '"', lt: '<', gt: '>', nbsp: ' ', amp: '&' })[e])
const text = (h) => decodeaza(h.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
const atr = (tag, n) => { const m = tag.match(new RegExp(`\\s${n}="([^"]*)"`)); return m ? decodeaza(m[1]) : undefined }
const taguri = (h, n) => h.match(new RegExp(`<${n}\\b[^>]*>`, 'g')) ?? []
const cuvant = (s, flags = 'iu') => new RegExp(`(?<![\\p{L}\\d])(?:${s})(?![\\p{L}\\d])`, flags)

const INTERZISE = cuvant('bloatware|malware|ransomware|startup|cache|TRIM|build advice|browser deturnat|la sediu|Office|original\\p{L}*|permanent\\p{L}*|pe viață|garan[tț]\\p{L}*|disc|discul|disc-ul|Frumușani|vin\\p{L}* (?:\\p{L}+ )?la tine|la tine acasă')
const REPARATII = cuvant('tastatur\\p{L}*|porturi|pl[aă]ci|plac[aă] de baz[aă]|ecran\\p{L}* (?:spar|cr[aă]pa|defec)\\p{L}*')
const FARA_DIACRITICE = cuvant('si|sa|daca|iti|fara|cat|pret|preturi|curatare|bucuresti|popesti')

// Reguli de text comune paginilor HTML, llms.txt și datelor structurate
function reguliText(eroare, t, unde) {
  const gasit = (re, ce) => { const m = t.match(re); if (m) eroare(`${ce} (${unde}): "${t.slice(Math.max(0, m.index - 30), m.index + m[0].length + 30)}"`) }
  gasit(INTERZISE, 'cuvânt interzis')
  gasit(/[–—―]/, 'linie lungă')
  gasit(/[şţŞŢ]/, 'diacritică cu sedilă')
  gasit(/\b5\.0\b/, 'nota scrisă altfel')
  for (const [, n] of t.matchAll(/(\d,\d) din \d+/g)) if (n !== NOTA) eroare(`nota ${n}, nu ${NOTA} (${unde})`)
  for (const [, n] of t.matchAll(/(\d+)\+?\s*(?:de\s+)?recenzii/g)) if (+n !== RECENZII) eroare(`număr de recenzii ${n}, nu ${RECENZII} (${unde})`)
  for (const [, n] of t.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:de\s+)?(?:lei|RON)\b/gi)) if (!sume.includes(+n)) eroare(`preț necunoscut: ${n} lei (${unde})`)
  for (const [n] of t.matchAll(/(?:\+?40|0)[ .-]?7\d{2}[ .-]?\d{3}[ .-]?\d{3}/g)) if (![TEL_AFISAT, TEL, TEL.slice(1)].includes(n)) eroare(`alt telefon: ${n} (${unde})`)
  for (const r of recenzii) {
    const [prenume, initiala] = r.nume.split(' ')
    gasit(cuvant(`${prenume} ${initiala[0]}\\p{L}+`, 'u'), 'nume întreg de recenzent')
  }
}
const PACHET = /pachet|250 lei/i, CURATARE = /cur[aă][tț]|optimiz/i

const pagini = readdirSync(DIST).filter((f) => f.endsWith('.html'))
const html = Object.fromEntries(pagini.map((f) => [f, citeste(f)]))
const cale = (f) => (f === 'index.html' ? '' : '/' + f.replace('.html', ''))
const caiExistente = new Set(pagini.filter((f) => f !== '404.html').map((f) => cale(f) || '/'))
const titluri = new Map(), descrieri = new Map(), formulare = new Map()
const unic = (harta, v, f, ce, eroare) => { if (harta.has(v)) eroare(`${ce} identic cu ${harta.get(v)}: ${v}`); harta.set(v, f) }

for (const f of pagini) {
  const h = html[f], eroare = (m) => erori.push(`${f}: ${m}`)
  const indexabil = !NOINDEX.includes(f)
  const corp = h.slice(h.indexOf('<body'))
  const vizibil = text(corp)

  if (!/<html[^>]*lang="ro"/.test(h)) eroare('lipsește lang="ro"')
  if (!/<html[^>]*data-theme="light"/.test(h)) eroare('HTML-ul nu pornește pe tema light')
  if (/prefers-color-scheme/.test(h)) eroare('tema depinde de setarea telefonului (prefers-color-scheme)')

  const cuvinte = text(corp.slice(corp.indexOf('<main'), corp.indexOf('</main>'))).split(' ').length
  if (indexabil && cuvinte < 150) eroare(`prea puțin text în HTML: ${cuvinte} cuvinte`)
  if (/itemprop=/.test(h)) eroare('microdate în HTML; folosim doar JSON-LD')
  if (f !== 'index.html' && indexabil && !Object.entries(html).some(([g, x]) => g !== f && x.includes(`href="${cale(f)}"`))) eroare('nicio pagină nu trimite aici')
  if (taguri(h, 'h1').length !== 1) eroare(`${taguri(h, 'h1').length} titluri H1`)

  const titlu = decodeaza(h.match(/<title>([^<]*)</)?.[1] ?? ''), desc = atr(taguri(h, 'meta').find((m) => m.includes('name="description"')) ?? '', 'content') ?? ''
  if (!titlu || titlu.length > 60) eroare(`titlu de ${titlu.length} caractere`)
  if (indexabil && (desc.length < 70 || desc.length > 155)) eroare(`descriere de ${desc.length} caractere`)
  unic(titluri, titlu, f, 'titlu', eroare)
  unic(descrieri, desc, f, 'descriere', eroare)

  const noindex = /<meta name="robots" content="[^"]*noindex/.test(h)
  if (noindex === indexabil) eroare(noindex ? 'noindex pe o pagină care trebuie găsită' : 'lipsește noindex')
  const canonice = taguri(h, 'link').filter((l) => l.includes('rel="canonical"')).map((l) => atr(l, 'href'))
  if (indexabil && (canonice.length !== 1 || canonice[0] !== SITE + cale(f))) eroare(`canonical greșit: ${canonice.join(', ') || 'lipsă'}`)
  const meta = (p) => atr(taguri(h, 'meta').find((m) => m.includes(`property="${p}"`)) ?? '', 'content')
  if (indexabil && meta('og:url') !== canonice[0]) eroare('og:url diferit de canonical')

  // Date structurate
  const blocuri = [...h.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1])
  if (indexabil && !blocuri.length) eroare('lipsește JSON-LD')
  for (const b of blocuri) {
    let noduri
    try { noduri = JSON.parse(b)['@graph'] } catch { eroare('JSON-LD invalid'); continue }
    if (/aggregateRating|"review"/i.test(b)) eroare('JSON-LD cu aggregateRating sau review')
    const firma = noduri.filter((n) => n['@type'] === 'LocalBusiness')
    if (firma.length !== 1 || firma[0].telephone !== TEL || firma[0].email !== cfg.EMAIL) eroare('LocalBusiness lipsă, dublat sau cu alte date')
    else {
      const { address: a, geo, openingHoursSpecification: o } = firma[0], ore = [o].flat()[0]
      if (a.streetAddress !== cfg.ADRESA.strada || a.postalCode !== cfg.ADRESA.cod || !vizibil.includes(a.streetAddress)) eroare('adresa din JSON-LD diferă de config sau nu e vizibilă')
      if (geo.latitude !== cfg.ADRESA.lat || geo.longitude !== cfg.ADRESA.lng) eroare('coordonate greșite în JSON-LD')
      if (ore?.dayOfWeek.length !== 7 || ore.opens !== '00:00' || ore.closes !== '23:59') eroare('programul din JSON-LD nu e non-stop')
    }
    for (const n of noduri) {
      if (n['@type'] === 'FAQPage') for (const q of n.mainEntity) if (!vizibil.includes(q.name) || !vizibil.includes(q.acceptedAnswer.text)) eroare(`întrebare din JSON-LD care nu apare în pagină: ${q.name}`)
      if (n['@type'] === 'BreadcrumbList') for (const x of n.itemListElement) if (!vizibil.includes(x.name) || (x.item && !caiExistente.has(x.item.replace(SITE, '') || '/'))) eroare(`breadcrumb greșit: ${x.name} ${x.item}`)
      for (const o of n.offers ?? []) {
        const p = o.price ?? o.priceSpecification?.minPrice
        if (!sume.includes(p) || !vizibil.includes(p ? `${p} lei` : 'gratuit')) eroare(`preț în JSON-LD care nu apare în pagină: ${o.name} ${p}`)
        const real = Object.values(PRETURI).find((x) => x.nume === o.name)
        if (real && real.suma !== p) eroare(`preț greșit în JSON-LD: ${o.name} ${p}`)
        if (PACHET.test(o.name) && CURATARE.test(o.description)) eroare('curățarea apare în pachetul complet (JSON-LD)')
      }
    }
    reguliText(eroare, b, 'JSON-LD')
  }

  // Linkuri, ancore, resurse
  const iduri = (x) => new Set([...x.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))
  if (iduri(h).size !== [...h.matchAll(/\sid="/g)].length) eroare('id dublat')
  for (const a of taguri(h, 'a')) {
    const href = atr(a, 'href') ?? ''
    if (href.startsWith('tel:')) { if (href !== `tel:${TEL}`) eroare(`telefon greșit: ${href}`) }
    else if (href.includes('wa.me')) { if (!href.startsWith(`https://wa.me/${TEL.slice(1)}?text=`)) eroare(`WhatsApp greșit: ${href}`); else reguliText(eroare, decodeURIComponent(href), 'mesaj WhatsApp') }
    else if (href.startsWith('mailto:')) { if (href !== `mailto:${cfg.EMAIL}`) eroare(`e-mail greșit: ${href}`) }
    else if (/^https?:/.test(href)) { if (href.replace('http:', 'https:').startsWith(SITE)) eroare(`link intern absolut: ${href}`) }
    else {
      const [p, ancora] = href.split('#')
      if (p && !caiExistente.has(p)) eroare(`link intern rupt: ${href}`)
      else if (ancora && !iduri(p ? html[p === '/' ? 'index.html' : p.slice(1) + '.html'] : h).has(ancora)) eroare(`ancoră inexistentă: ${href}`)
    }
  }
  const resurse = [
    ...[...taguri(h, 'img'), ...taguri(h, 'script')].flatMap((t) => [atr(t, 'src'), ...(atr(t, 'srcset') ?? '').split(',').map((s) => s.trim().split(' ')[0])]),
    ...taguri(h, 'link').filter((l) => !l.includes('canonical')).map((l) => atr(l, 'href')),
    ...[...h.matchAll(/url\(["']?([^"')]+)/g)].map((m) => m[1]),
    meta('og:image')?.replace(SITE, ''),
  ].filter((s) => s?.startsWith('/'))
  for (const r of new Set(resurse)) if (!existsSync(join(DIST, r)) || !statSync(join(DIST, r)).size) eroare(`fișier lipsă: ${r}`)
  for (const i of taguri(h, 'img')) if (!atr(i, 'alt') || !atr(i, 'width') || !atr(i, 'height')) eroare(`imagine fără alt, width sau height: ${i.slice(0, 90)}`)

  // Formulare Netlify
  for (const t of taguri(h, 'form')) {
    const nume = atr(t, 'name')
    unic(formulare, nume, f, 'nume de formular', eroare)
    if (!h.includes(`name="form-name" value="${nume}"`) || !t.includes('data-netlify="true"') || atr(t, 'action') !== '/multumesc') eroare(`formular incomplet: ${nume}`)
  }

  // Texte
  const alt = taguri(h, 'img').map((i) => atr(i, 'alt')).join('. ')
  reguliText(eroare, `${titlu}. ${desc}. ${alt}. ${vizibil}`, 'text')
  const faraRecenzii = corp.replace(/<blockquote>[\s\S]*?<\/blockquote>/g, ' ')
  const m = `${titlu}. ${desc}. ${alt}. ${text(faraRecenzii)}`.match(FARA_DIACRITICE)
  if (m) eroare(`cuvânt fără diacritice: ${m[0]}`)
  const faraLista = corp.replace(/<section[^>]*data-nu-repar[\s\S]*?<\/section>/g, ' ')
  const rep = `${titlu}. ${desc}. ${alt}. ${text(faraLista)}`.match(REPARATII)
  if (rep) eroare(`reparație pe care nu o facem, în afara listei "Ce nu repar": ${rep[0]}`)
  for (const bloc of corp.split(/<\/?(?:p|li|article|details|h[1-6]|section)\b[^>]*>/).map(text)) if (PACHET.test(bloc) && CURATARE.test(bloc)) eroare(`curățarea apare lângă pachetul complet: "${bloc.slice(0, 120)}"`)
  for (const [, q, semnat] of h.matchAll(/<blockquote>([\s\S]*?)<\/blockquote>\s*<figcaption>([^<]*)/g))
    if (!recenzii.some((r) => `„${r.text}”` === text(q) && semnat.startsWith(`${r.nume},`))) eroare(`recenzie modificată sau semnată altfel: ${semnat}`)
}

// Fișierele din rădăcină
const lipsa = ['404.html', 'multumesc.html', 'sitemap.xml', 'robots.txt', 'llms.txt', 'favicon.svg', 'logo.png'].filter((f) => !existsSync(join(DIST, f)))
if (lipsa.length) erori.push(`lipsesc: ${lipsa.join(', ')}`)
if (existsSync(join(DIST, '_redirects'))) erori.push('există _redirects, care poate ascunde pagina 404')
if (!lipsa.includes('sitemap.xml')) {
  const s = citeste('sitemap.xml'), locuri = [...s.matchAll(/<loc>([^<]*)<\/loc><lastmod>(\d{4}-\d\d-\d\d)<\/lastmod>/g)].map((m) => m[1])
  const asteptate = pagini.filter((f) => !NOINDEX.includes(f)).map((f) => SITE + cale(f))
  if (locuri.length !== asteptate.length || asteptate.some((u) => !locuri.includes(u))) erori.push(`sitemap.xml diferă de paginile indexabile: ${locuri.length} față de ${asteptate.length}`)
  if ([...s.matchAll(/<lastmod>([^<]*)/g)].some((m) => new Date(m[1]) > new Date())) erori.push('sitemap.xml are o dată din viitor')
  if (/changefreq|priority/.test(s)) erori.push('sitemap.xml are changefreq sau priority')
}
if (!lipsa.includes('robots.txt') && !citeste('robots.txt').includes(`Sitemap: ${SITE}/sitemap.xml`)) erori.push('robots.txt nu indică sitemap-ul')
if (!lipsa.includes('robots.txt') && /^Disallow:\s*\S/m.test(citeste('robots.txt'))) erori.push('robots.txt blochează pagini')
if (!lipsa.includes('llms.txt')) {
  const l = citeste('llms.txt')
  reguliText((m) => erori.push(`llms.txt: ${m}`), l, 'text')
  for (const [k, p] of Object.entries(PRETURI)) if (!l.includes(`${p.nume}: ${cfg.lei(k)}`)) erori.push(`llms.txt: lipsește prețul pentru ${p.nume}`)
  if (!l.includes(TEL_AFISAT) || !l.includes(`${NOTA} din ${RECENZII}`)) erori.push('llms.txt: telefon sau recenzii lipsă')
  for (const r of l.split('\n')) if (PACHET.test(r) && CURATARE.test(r)) erori.push('llms.txt: curățarea apare în pachetul complet')
}

if (erori.length) {
  console.error(`PICAT: ${erori.length} erori\n- ${erori.join('\n- ')}`)
  process.exit(1)
}
console.log(`TRECUT: ${pagini.length} pagini, ${pagini.length - NOINDEX.length} în sitemap, 0 erori`)
