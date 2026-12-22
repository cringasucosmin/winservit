import { SITE, NUME, OM, TEL_AFISAT, EMAIL, GOOGLE, NOTA, RECENZII, ADRESA, LOCALITATI_ILFOV, PRETURI, SERVICII, ZONE, lei } from '../config.js'

export const GET = () => new Response(`# ${NUME}

> ${OM} instalează Windows și rezolvă problemele de laptop și PC la domiciliu, în Popești-Leordeni, București și Ilfov. Lucrează singur, direct cu clientul.

## Prețuri

${Object.entries(PRETURI).map(([k, p]) => `- ${p.nume}: ${lei(k)}. ${p.ce}.`).join('\n')}
- SSD și memorie RAM: preț spus înainte, în funcție de piesă și de model.

Deplasarea nu e inclusă. Depinde de distanță și se spune la telefon, înainte de vizită. Calculatorul poate fi adus în Popești-Leordeni.

## Pagini

${[...SERVICII, ...ZONE, { nume: 'Servicii și prețuri', url: '/servicii' }, { nume: 'Contact', url: '/contact' }].map((s) => `- [${s.nume}](${SITE}${s.url})`).join('\n')}

## Zonă

Toate sectoarele din București și, în Ilfov: ${LOCALITATI_ILFOV.join(', ')} și alte localități.

## Contact

- Telefon și WhatsApp: ${TEL_AFISAT}, non-stop
- E-mail: ${EMAIL}
- Adresă: ${ADRESA.strada}, ${ADRESA.cod} ${ADRESA.localitate}, ${ADRESA.judet}
- Recenzii: nota ${NOTA} din ${RECENZII} de recenzii Google, ${GOOGLE}

## Ce nu face

Nu repară ecrane, tastaturi, porturi sau plăci defecte.
`)
