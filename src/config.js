// Toate datele firmei. Se schimbă DOAR aici; paginile, schema, llms.txt și auditul le citesc de aici.
export const SITE = 'https://winservit.ro'
export const NUME = 'WinServIT'
export const OM = 'Cosmin Crîngașu'
export const TEL = '+40720048708'
export const TEL_AFISAT = '0720 048 708'
export const EMAIL = 'cringasucosmin23@gmail.com'
export const NOTA = '5,0'
export const RECENZII = 136
export const GOOGLE = 'https://g.page/r/CSCyBlwdSJHDEBM'
export const OLX = 'https://www.olx.ro/d/oferta/instalare-windows-servicii-it-popesti-bucuresti-toate-sectoarele-IDkaiJe.html'
export const ANALYTICS_ID = '' // id-ul site-ului din Umami; gol = nu se încarcă nimic

export const ADRESA = {
  strada: 'Str. Sfânta Agnes 32C',
  localitate: 'Popești-Leordeni',
  judet: 'Ilfov',
  cod: '077160',
  lat: 44.3761889,
  lng: 26.1533248,
}
export const HARTA = `https://www.google.com/maps/search/?api=1&query=${ADRESA.lat},${ADRESA.lng}`

export const LOCALITATI_ILFOV = ['Popești-Leordeni', 'Berceni', 'Jilava', 'Vidra', 'Glina', 'Cernica', 'Bragadiru', 'Măgurele', 'Voluntari', 'Pantelimon', 'Chitila']
export const CARTIERE_S4 = ['Berceni', 'Apărătorii Patriei', 'Olteniței', 'Piața Sudului', 'Brâncoveanu', 'Văcărești', 'Tineretului', 'Timpuri Noi']

// suma: lei; deLa: preț de pornire
export const PRETURI = {
  windows: { nume: 'Instalare Windows', ce: 'Cu drivere și programe de bază', suma: 150 },
  activare: { nume: 'Windows cu activare', ce: 'Instalarea, cu Windows activat', suma: 200 },
  complet: { nume: 'Pachet complet', ce: 'Windows activat și programele de care ai nevoie', suma: 250 },
  curatare: { nume: 'Curățare și optimizare', ce: 'Scot viruși, reclame și programe nedorite', suma: 100, deLa: true },
  diagnostic: { nume: 'Diagnostic', ce: 'Aflu de la ce e problema', suma: 0 },
}
export const lei = (k) => (PRETURI[k].suma ? `${PRETURI[k].deLa ? 'de la ' : ''}${PRETURI[k].suma} lei` : 'gratuit')

export const wa = (mesaj) => `https://wa.me/${TEL.slice(1)}?text=${encodeURIComponent(mesaj)}`

export const SERVICII = [
  { url: '/instalare-windows-bucuresti', nume: 'Instalare Windows București', scurt: 'Instalare Windows' },
  { url: '/service-laptop-pc', nume: 'Service laptop și PC', scurt: 'Service laptop' },
  { url: '/curatare-laptop-pc', nume: 'Curățare laptop și PC', scurt: 'Curățare' },
  { url: '/upgrade-ssd-ram', nume: 'SSD și memorie RAM', scurt: 'SSD și RAM' },
]
export const ZONE = [
  { url: '/instalare-windows-sector-4', nume: 'Instalare Windows în Sector 4' },
  { url: '/service-it-ilfov', nume: 'Service IT în Ilfov' },
]
