import { Helmet } from 'react-helmet-async'

const BASE_URL = 'https://winservit.ro'
const DEFAULT_IMAGE = `${BASE_URL}/logo.png`
const PHONE = '+40720048708'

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

/* ─── Shared schema fragments ───────────────────────────── */

export const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${BASE_URL}/#business`,
  name: 'WinServIT',
  alternateName: 'WinServIT — Servicii IT',
  description: 'Servicii IT profesionale în Popești-Leordeni și București: instalare Windows 11, optimizare laptop, reparații PC/laptop, upgrade hardware. Deplasare la domiciliu, intervenție în aceeași zi.',
  url: BASE_URL,
  telephone: PHONE,
  email: 'cringasucosmin23@gmail.com',
  image: DEFAULT_IMAGE,
  founder: { '@type': 'Person', name: 'Cosmin Crîngașu' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Popești-Leordeni',
    addressLocality: 'Popești-Leordeni',
    addressRegion: 'Ilfov',
    postalCode: '077160',
    addressCountry: 'RO',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 44.3757,
    longitude: 26.1531,
  },
  areaServed: [
    { '@type': 'City', name: 'București' },
    { '@type': 'City', name: 'Popești-Leordeni' },
    { '@type': 'AdministrativeArea', name: 'Ilfov' },
    { '@type': 'City', name: 'Bragadiru' },
    { '@type': 'City', name: 'Jilava' },
    { '@type': 'City', name: 'Măgurele' },
    { '@type': 'City', name: 'Voluntari' },
    { '@type': 'City', name: 'Pantelimon' },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '73',
    bestRating: '5',
    worstRating: '1',
  },
  priceRange: '100-160 RON',
  currenciesAccepted: 'RON',
  paymentAccepted: 'Cash, Transfer bancar, Revolut',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicii IT WinServIT',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Instalare Windows 11 Pro',
          description: 'Instalare completă Windows 11 cu drivere și optimizare viteză',
          areaServed: 'București, Popești-Leordeni, Ilfov',
        },
        price: '100',
        priceCurrency: 'RON',
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Windows 11 Pro + Licență activată',
          description: 'Instalare Windows cu licență originală permanentă, fără abonamente',
        },
        price: '130',
        priceCurrency: 'RON',
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Pachet Complet Windows + Office',
          description: 'Windows + licență + aplicații (Word, Excel) + optimizare completă',
        },
        price: '160',
        priceCurrency: 'RON',
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Reparații PC și Laptop',
          description: 'Diagnosticare, depanare hardware și software, eliminare viruși, upgrade SSD/RAM',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Optimizare Sistem',
          description: 'Curățare sistem, optimizare pornire, eliminare programe inutile și malware',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Consultanță Hardware',
          description: 'Recomandări personalizate laptop sau PC, montare SSD/RAM, upgrade componente',
        },
      },
    ],
  },
  sameAs: [
    'https://www.olx.ro/d/oferta/instalare-windows-servicii-it-popesti-bucuresti-toate-sectoarele-IDkaiJe.html',
  ],
  knowsAbout: [
    'Instalare Windows 11', 'Instalare Windows 10', 'Optimizare laptop',
    'Depanare calculatoare', 'Upgrade SSD', 'Upgrade RAM',
    'Eliminare viruși', 'Configurare imprimantă Wi-Fi',
    'Setup gaming PC', 'Consultanță IT',
  ],
}

export const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  name: 'WinServIT',
  url: BASE_URL,
  description: 'Servicii IT la domiciliu — Instalare Windows 11, optimizare laptop, reparații calculatoare. Popești-Leordeni & București.',
  publisher: { '@id': `${BASE_URL}/#business` },
  inLanguage: 'ro-RO',
}

export const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Cât costă instalarea Windows?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Instalarea Windows costă de la 100 lei (instalare simplă fără licență), 130 lei (cu licență Windows activată permanent) sau 160 lei (pachet complet cu Office inclus). Prețul este fix, fără costuri ascunse. Taxa de deplasare se stabilește separat înainte de vizită.',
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
        text: 'Da, sunt disponibil 7 zile din 7, inclusiv sâmbătă, duminică și zilele de sărbătoare, între 08:00 și 22:00. Sună la 0720 048 708 oricând.',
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
