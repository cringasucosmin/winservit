# Starea site-ului inainte de refacere (live, 22.12.2026, commit ec21523)

- `stare.json`: titlu, descriere, canonical, H1, H2, linkuri, schema si text randat, pe pagina
- `html/`: HTML-ul brut livrat de server (body gol)
- `capturi/`: pagina intreaga la 390 si 1440 px

## Lighthouse mobil

| Pagina | Performanta | Accesibilitate | Bune practici | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| / | 87 | 91 | 100 | 100 | 3,4 s | 0,004 |
| /servicii/ | 40, apoi 94 si 98 | 95 | 100 | 100 | 4,9 / 2,4 / 2,1 s | 1 / 0 / 0 |
| /contact/ | 93 | 93 | 100 | 100 | 2,7 s | 0 |
| /instalare-windows-sector-4/ | 86 | 95 | 100 | 100 | 3,8 s | 0 |
| /service-it-ilfov/ | 88 | 95 | 100 | 100 | 3,6 s | 0 |
| /politica-confidentialitate/ | 86 | 95 | 100 | 100 | 3,9 s | 0 |

O singura rulare pe pagina, in afara de /servicii/ (trei). La prima, serverul a raspuns in 2 s si footerul a sarit in pagina.

## Raspunsuri server

- /servicii, /contact etc. fara slash: 301 spre varianta cu slash; canonical si sitemap indica varianta fara slash
- /pagina-inexistenta-xyz: 200, cu continutul homepage-ului
- http si www: 301 corect spre https://winservit.ro/
- winservit.netlify.app: 200 (copie a site-ului)
