# WinServIT

Site de prezentare pentru **WinServIT** — servicii IT la domiciliu în Popești-Leordeni, București și județul Ilfov.

Instalare Windows, reparații PC/laptop, optimizare sistem, consultanță hardware. Intervenție în aceeași zi, 7 zile din 7.

## Stack

| Tehnologie | Versiune | Rol |
|---|---|---|
| React | 18.3 | UI framework |
| Vite | 6 | Build tool + dev server |
| Tailwind CSS | 3.4 | Styling utility-first |
| Framer Motion | 12 | Animații UI |
| React Router DOM | 6.28 | Routing client-side |
| React Helmet Async | 3 | SEO meta tags per pagină |
| Lucide React | 0.469 | Iconițe |

## Structură

```
src/
├── components/
│   ├── SEO.jsx                      # Meta tags + schema.org, exportă LOCAL_BUSINESS_SCHEMA, WEBSITE_SCHEMA, FAQ_SCHEMA
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   └── WhatsAppFAB.jsx              # Buton flotant WhatsApp
├── pages/
│   ├── Home.jsx                     # Pagina principală — Hero, FAQ, Reviews, CTA
│   ├── Servicii.jsx                 # Lista servicii + prețuri
│   ├── Contact.jsx                  # Formular + date contact
│   └── PoliticaConfidentialitate.jsx
├── App.jsx
├── main.jsx
└── index.css
public/
├── robots.txt                       # Allow all, Sitemap pointer
├── sitemap.xml                      # 4 pagini cu priority + lastmod
├── logo.png                         # Logo + favicon
└── setup.webp                       # Hero image optimizat (WebP)
index.html                           # Entry point — meta tags default + schema.org global
SEO-AUDIT.md                         # Audit SEO complet, actualizat periodic
```

## Comenzi

```bash
npm install          # instalare dependințe
npm run dev          # server local → http://localhost:5173
npm run build        # build producție în /dist
npm run preview      # preview build local → http://localhost:4173
```

## Deployment

Build-ul din `/dist` este servit static. Compatibil cu Netlify, Vercel sau orice host de fișiere statice.

**Important:** Configurează hostul să ruteze toate request-urile necunoscute spre `index.html` — necesar pentru React Router (SPA fallback).

Pe Netlify: adaugă `public/_redirects`:
```
/*    /index.html    200
```

## SEO

SEO-ul este gestionat în două locuri:

- **`index.html`** — meta taguri default afișate înainte ca React să se încarce + schema.org globală (`ProfessionalService`, `WebSite`)
- **`src/components/SEO.jsx`** — override per pagină via `react-helmet-async`; exportă schemele reutilizabile

Schema implementată: `ProfessionalService`, `WebSite`, `FAQPage`, `OfferCatalog`.

Detalii și recomandări: vezi `SEO-AUDIT.md`.

## Date business

| Câmp | Valoare |
|---|---|
| Telefon | 0720 048 708 |
| Email | winservit@gmail.com |
| Locație | Popești-Leordeni, Ilfov |
| Zone deservite | București (toate sectoarele), Ilfov |
| Program | 7 zile din 7, non-stop |
| Prețuri | 100–160 RON |
