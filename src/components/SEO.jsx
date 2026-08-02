import { Helmet } from 'react-helmet-async'

const BASE_URL = 'https://winservit.ro'
const DEFAULT_IMAGE = `${BASE_URL}/og-image.png`

export default function SEO({
  title,
  description,
  path = '/',
  schema,
}) {
  const canonical = `${BASE_URL}${path}`

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={DEFAULT_IMAGE} />
      <meta property="og:image:alt" content="Instalare Windows de la 150 lei - WinServIT" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="ro_RO" />
      <meta property="og:site_name" content="WinServIT" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={DEFAULT_IMAGE} />

      {/* Schema.org */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  )
}

/* ─── Page-specific schema fragments ────────────────────────
   NOTE: The site-level ProfessionalService (#business) and WebSite
   (#website) JSON-LD live ONCE in index.html (static, crawler-safe).
   Do NOT re-declare them here — that produced duplicate @id nodes.
   ─────────────────────────────────────────────────────────── */

export const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Cât costă instalarea Windows?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Instalarea Windows costă de la 150 lei (instalare simplă fără licență), 200 lei (cu licență Windows activată permanent) sau 250 lei (pachet complet cu Office inclus). Prețul de pornire poate varia în funcție de complexitate, fără costuri ascunse. Taxa de deplasare se stabilește separat înainte de vizită.',
      },
    },
    {
      '@type': 'Question',
      name: 'Vii la domiciliu sau trebuie să aduc calculatorul?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Vin la domiciliu sau la birou în Popești-Leordeni, București și județul Ilfov. Dacă preferi, poți aduce dispozitivul direct la mine în Popești-Leordeni. Taxa de deplasare se stabilește în funcție de distanță și este comunicată clar înainte de vizită.',
      },
    },
    {
      '@type': 'Question',
      name: 'Cât durează instalarea Windows?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'O instalare completă de Windows, cu drivere și aplicații esențiale, durează în general 45–90 de minute, în funcție de viteza SSD-ului și configurația aleasă.',
      },
    },
    {
      '@type': 'Question',
      name: 'Ce zone deservești?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Deservesc Popești-Leordeni, toate sectoarele din București (Sector 1–6), și localitățile din județul Ilfov: Bragadiru, Jilava, Măgurele, Voluntari, Pantelimon, Chitila și altele. Sună pentru a confirma deplasarea în zona ta.',
      },
    },
    {
      '@type': 'Question',
      name: 'Lucrezi și în weekend?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Da, sunt disponibil 7 zile din 7, inclusiv sâmbătă, duminică și zilele de sărbătoare, non-stop. Sună la 0720 048 708 oricând.',
      },
    },
    {
      '@type': 'Question',
      name: 'Cum pot să te contactez rapid?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cel mai rapid prin telefon sau WhatsApp la 0720 048 708. Răspund în general în câteva minute. Poți și scrie pe email la cringasucosmin23@gmail.com.',
      },
    },
    {
      '@type': 'Question',
      name: 'Faci și upgrade SSD sau RAM?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Da, ofer montare SSD, adăugare RAM și alte upgrade-uri hardware. Un SSD nou poate transforma un laptop lent într-un sistem rapid în aproximativ 45 de minute.',
      },
    },
  ],
}
