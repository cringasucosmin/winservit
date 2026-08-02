# SEO & Site Audit — WinServIT

## Audit complet post-refactor (v3)
### Data: 2 august 2026 (post-refactor; inlocuieste v2 din 23 apr., facut inainte de redesign)

---

## SEO Health Score: 92/100

Refactorul a rezolvat cel mai important task ramas din v2 (OG image dedicata 1200x630) si
a adus preturi noi consistente (150/200/250), 100+ recenzii, 2 landing pages locale cu
schema completa, copy la persoana 1 si llms.txt. Scorul e usor sub v2 (95) pentru ca
auditul curent verifica mai riguros contrastul si consistenta vocii, si pentru ca refactorul
a introdus cateva mici inconsistente (FAQ Servicii la plural, typo "Bragadiru", sitemap
lastmod invechit, asset mort). Niciuna nu e critica — toate problemele sunt MED/LOW.

Build verificat local (`npm run build`): OK, fara erori. Live site (winservit.ro) confirmat
sincron cu codul: title si pret 150 lei identice, llms.txt si preturile 150/200/250 servite corect.

---

## Ce s-a Rezolvat fata de v2

| Problema din v2 | Status v3 |
|-----------------|-----------|
| OG Image `/logo.png` in loc de 1200x630 dedicata | REZOLVAT — `/og-image.png` real 1200x630 (verificat pe disc), cu `og:image:width/height` |
| Meta description ~163 char cu emoji ⭐ | REZOLVAT — 148 char, fara emoji, "Bucuresti & Ilfov" |
| Google Business lipsa din `sameAs` | REZOLVAT — `https://g.page/r/CSCyBlwdSJHDEBM` prezent in `sameAs` |
| Landing pages per sector inexistente | REZOLVAT — `/instalare-windows-sector-4` si `/service-it-ilfov`, ambele cu FAQ + BreadcrumbList schema |
| Preturi vechi (100 lei instalare) | REZOLVAT — 150/200/250 peste tot; "de la 100 lei" ramane doar la Optimizare (intentionat) |
| reviewCount 73 | REZOLVAT — 100 in schema, config.js, meta, llms.txt |
| GEO / llms.txt inexistent | REZOLVAT — llms.txt factual, sincron cu preturile si contactul |
| Self-hosting fonturi (optional) | Neschimbat — inca Google Fonts, dar `display=swap` + preconnect + subset=latin-ext (OK) |

---

## Probleme gasite (v3)

| # | Sev | Fisier | Problema | Fix recomandat |
|---|-----|--------|----------|----------------|
| 1 | MED | src/pages/Servicii.jsx:250-267 | FAQ-ul de pe /servicii e scris la plural formal ("Veniti", "aduceti dispozitivul direct la **noi**", "rezolvam", "Oferiti", "Mergeti") — contrazice vocea la persoana 1 folosita in tot restul site-ului. Textul intra si in FAQ JSON-LD. | Rescrie la persoana 1 singular: "Vin la domiciliu... poti aduce dispozitivul la mine... rezolv" — aliniat cu Home/Sector4/Ilfov |
| 2 | MED | src/index.css:16 (`--text-3: #7a828e`) | Contrast text-tertiar pe alb = 3.88:1, sub pragul WCAG AA 4.5:1 pentru text normal. Folosit larg pe text mic (text-xs: subtitluri card, "Zona de acoperire", note deplasare, footer) | Inchide culoarea la ~#5e6672 (>=4.5:1) sau foloseste text-3 doar pentru text >=18px |
| 3 | MED | index.html:50 + src/pages/Home.jsx:131 | Hero image preincarcata cu `fetchpriority="high"`, dar imaginea e `hidden lg:block` — pe mobil se descarca 63 KB care nu se afiseaza niciodata si concureaza cu LCP-ul real (H1 text) | Muta preload-ul in media query desktop sau scoate `fetchpriority`; pe mobil LCP e textul, nu are nevoie de preload imagine |
| 4 | MED | public/sitemap.xml:8,16,24 | `lastmod` 2026-06-11 la `/`, `/servicii`, `/contact` desi refactorul major de continut a fost 2026-08-02 | Actualizeaza lastmod la 2026-08-02 pentru paginile modificate |
| 5 | MED | index.html (static) vs SEO.jsx (client) | SPA fara prerender/SSR: index.html static serveste mereu title/desc/OG de Home. Pe rutele interioare, title/canonical/OG corecte se seteaza doar client-side via react-helmet. Social scrapers (WhatsApp/Facebook) si crawlerele non-JS primesc datele Home pentru landing pages | Adauga prerendering (vite-plugin-prerender / react-snap) pentru cele 6 rute — impact real pe share-ul OG al landing pages |
| 6 | MED | index.html:110-116 | `aggregateRating` reviewCount 100 fara markup `Review` individual pe pagina (doar 3 recenzii vizibile, fara schema). Google poate ignora rating-ul self-serving si, in cazuri stricte, semnaleaza incalcare de guideline | Optional: adauga cateva `Review` cu markup, sau lasa asa constient — rating-ul e sustinut de linkul catre profilul Google |
| 7 | LOW | public/setup.webp | Asset mort (54 KB) — nu mai e referit nicaieri in cod dupa refactor | Sterge fisierul din /public |
| 8 | LOW | src/pages/ServiceItIlfov.jsx:23 | "Bragadiru" scris "Bragadiru" cu accent gresit ("Bragadiru" vs forma corecta "Bragadiru") — inconsistent cu index.html/llms.txt/Home unde apare "Bragadiru" | Uniformizeaza la "Bragadiru" |
| 9 | LOW | src/components/WhatsAppFAB.jsx | `aria-label="Contacteaza-ne pe WhatsApp"` la plural ("ne") vs vocea persoana 1 | Schimba in "Contacteaza-ma pe WhatsApp" |
| 10 | LOW | index.html:31,43 + src/components/SEO.jsx:24,35 | Lipseste `og:image:alt` si `twitter:image:alt` | Adauga alt descriptiv pe OG image (a11y + rich preview) |
| 11 | LOW | dist/assets (build) | Un singur chunk JS 394.79 kB (119.61 kB gzip), fara code-splitting per ruta; framer-motion e greu | Optional: lazy-load rutele cu `React.lazy` sau inlocuieste framer-motion cu animatii CSS unde se poate |

---

## Detaliu pe cele 6 pagini (on-page SEO)

| Pagina | Title (char) | Meta desc (char) | H1 unic | Canonical | Breadcrumb | Nota |
|--------|-------------|------------------|---------|-----------|------------|------|
| `/` | 60 — OK | 148 — OK | DA | OK (helmet) | — | FAQ schema (7 Q) = text vizibil, exact |
| `/servicii` | 71 — putin lung, se poate trunchia | 200 — **peste 160**, se trunchiaza in SERP | DA | OK | DA | FAQ (6 Q) = vizibil, dar la plural (pb. #1) |
| `/contact` | 61 — OK | 152 — OK | DA | OK | DA | — |
| `/instalare-windows-sector-4` | 60 — OK | 155 — OK | DA | OK | DA | FAQ + Breadcrumb schema OK |
| `/service-it-ilfov` | 60 — OK | 148 — OK | DA | OK | DA | FAQ + Breadcrumb schema OK |
| `/politica-confidentialitate` | 42 — OK | 118 — OK | DA | OK | — | Continut legal la plural (acceptabil pentru document legal) |

Nota suplimentara title: descrierea de pe `/servicii` (200 char) depaseste limita — scurteaz-o la ~155
(ex: elimina numarul de telefon din meta desc, e deja in structured data).

Ierarhie heading: pe fiecare pagina exista un singur H1, urmat de H2 sectiuni si H3 in carduri — corect,
fara sarituri de nivel. Toate imaginile (hero + 6 lucrari) au alt text descriptiv, cu keyword local.
Internal linking: Footer face link catre ambele landing pages noi (bun pentru descoperire/crawl);
landing pages linkeaza inapoi la /servicii.

---

## Structured Data — validare

- **JSON-LD din index.html**: 2 blocuri (`WebSite`, `ProfessionalService`) — parsate cu node, **ambele valide sintactic**.
- **Logic**: telefon `+40720048708` OK, email OK, adresa Popesti-Leordeni OK, geo OK, `priceRange "150-250 RON"` consistent, `hasOfferCatalog` cu 150/200/250 consistent cu paginile, `reviewCount 100` consistent cu config/meta/llms.
- **Per-pagina (SEO.jsx)**: FAQ + Breadcrumb serializate cu `JSON.stringify` din obiecte JS — valide prin constructie. Fiecare pagina are **o singura** `FAQPage`, fara duplicare.
- **Consistenta FAQ schema vs text vizibil**: pe toate paginile schema e generata din exact aceleasi date ca acordeonul vizibil — fara divergenta continut/markup. (Singura observatie de voce, nu de sintaxa: pb. #1.)

---

## Performanta (din cod)

- **Bundle**: JS 394.79 kB / 119.61 kB gzip, CSS 15.26 kB / 4.05 kB gzip, index.html 7.75 kB. Acceptabil; JS un pic mare din cauza framer-motion + lucide (pb. #11).
- **Imagini**: toate lucrarile sunt .webp intre 29-72 KB, cu `width`/`height` declarate (CLS OK) si `loading="lazy"`; hero e `eager` + preload (dar vezi pb. #3 pentru mobil). og-image.png 56.7 KB. setup.webp mort (pb. #7).
- **Fonturi**: Fraunces (3 weights) + IBM Plex Sans (4 weights) = 7 weights, un singur request, `display=swap`, preconnect la fonts.gstatic, subset=latin-ext (diacritice). Rezonabil.
- **CSS mort**: minim — index.css e curat, tot ce e definit (btn, card, faq, prose-custom, icon-wrap) e folosit.

---

## Accesibilitate

- Contrast: ink #16202c = 16.4:1 (OK), ink-2 #556070 = 6.4:1 (OK), accent #14567a = 7.95:1 (OK), **ink-3 #7a828e = 3.88:1 (FAIL AA pe text normal — pb. #2)**.
- Un singur H1 pe fiecare pagina — corect.
- aria-*: acordeoanele FAQ au `aria-expanded`/`aria-controls`/`role="region"` corect; iconitele decorative au `aria-hidden`; burger meniu are `aria-label` + `aria-expanded`. FAB WhatsApp are aria-label (dar la plural, pb. #9).
- Touch targets: butoanele au `min-height: 48px`, burger si CTA-uri contact 44px — peste pragul de 44px. OK.
- Focus states: se bazeaza pe focus-ul default de browser (nu exista `:focus-visible` custom) — acceptabil, dar un stil de focus vizibil pe accent ar fi un plus.
- `prefers-reduced-motion`: respectat in index.css. Bun.

---

## Copy & Trust

- **Fara emoji** in cod (verificat). **Fara superlative goale** — copy factual, la obiect.
- **Persoana 1**: respectata aproape peste tot ("vin", "repar", "iti spun"), cu 2 exceptii: FAQ /servicii (pb. #1) si aria-label FAB (pb. #9). Politica de confidentialitate e la plural — acceptabil pentru un document legal.
- **Em-dash**: folosite moderat, nu in exces.
- **CTA**: fiecare pagina are CTA clar cu telefon afisat (`Suna 0720 048 708`) + WhatsApp. Bun.
- **NAP consistent**: telefon `0720 048 708` / `+40720048708` (aceeasi cifra peste tot), email `cringasucosmin23@gmail.com` unic, adresa "Popesti-Leordeni, Ilfov" — toate consistente in Footer, Contact, schema, llms.txt.

---

## Live site & GEO

- **winservit.ro** — incarca OK. Title live = "Instalare Windows de la 150 lei | WinServIT Popesti-Leordeni", pret 150 lei — **sincron cu codul**. Deploy live si actualizat.
- **/llms.txt** — live, preturi 150/200/250 + "de la 100 lei" optimizare + "peste 100 recenzii" — sincron cu codul. Factual, fara marketing gol. Bun pentru GEO.
- **/sitemap.xml** — cele 6 rute reale prezente, toate corespund cu App.jsx si cu robots.txt (care pointeaza corect la sitemap). Singura observatie: lastmod invechit (pb. #4).

---

## Recomandari prioritizate

### Prioritate inalta (impact real, efort mic)
1. **Rescrie FAQ-ul de pe /servicii la persoana 1** (pb. #1) — e singurul loc unde vocea "sare" la plural, si textul ajunge si in structured data.
2. **Fixeaza contrastul text-tertiar** (pb. #2) — inchide `--text-3` la ~#5e6672; e o singura linie in index.css si scoate un fail WCAG raspandit pe tot site-ul.
3. **Scurteaza meta description /servicii** sub 160 char si **actualizeaza sitemap lastmod** la 2026-08-02 (pb. #4).

### Prioritate medie (crestere organica / share)
4. **Prerendering pentru cele 6 rute** (pb. #5) — cel mai mare castig SEO ramas: fara el, share-ul OG pe WhatsApp/Facebook pentru landing pages arata datele Home.
5. **Optimizeaza preload-ul hero pe mobil** (pb. #3) si **sterge setup.webp** (pb. #7).

### Prioritate scazuta (polish)
6. Uniformizeaza "Bragadiru" (pb. #8), adauga `og:image:alt` (pb. #10), aria-label FAB la persoana 1 (pb. #9), si eventual lazy-load rute + focus-visible custom.

---

## Concluzie

Refactorul e solid: fundatia SEO ramane la nivel profesional (schema completa si valida,
hreflang, geo tags, FAQ rich-snippet ready pe 4 pagini, breadcrumb pe rutele interioare,
og-image dedicata, llms.txt pentru GEO), preturile noi sunt consistente peste tot, iar NAP-ul
e curat. Cele 2 landing pages locale sunt bine construite si sunt cel mai bun motor de crestere.

Nu exista probleme critice. Cele 5 puncte MED sunt usor de rezolvat si merita atinse toate;
cel mai valoros pe termen mediu ramane prerendering-ul (pentru share-ul OG al landing pages),
iar cel mai rapid castig e fixul de contrast + rescrierea FAQ /servicii la persoana 1.
