# WinServIT

Site-ul winservit.ro. Astro static, găzduit pe Netlify, formulare prin Netlify Forms.

```
npm install
npm run dev         # lucru local
npm run build       # construiește dist/
npm run audit       # verifică dist/ (linkuri, SEO, prețuri, texte interzise); iese cu cod 1 la eroare
npm run audit:test  # strică intenționat copii ale lui dist/ și verifică dacă auditul le prinde
npm run og          # regenerează og-image.png, logo.png și favicon.svg
```

- `src/config.js`: telefon, prețuri, recenzii, adresă, zone, id analytics. Se schimbă doar acolo.
- `src/styles/tokens.css`: culori, fonturi, raze, spații, pentru temele light și dark.
- `src/data/recenzii.json`: recenzii Google, text exact, semnate doar cu prenume și inițială.
- `src/pages/`: câte un fișier pe pagină; `sitemap.xml` și `llms.txt` se generează la build.
