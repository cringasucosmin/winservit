import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, MessageCircle, Check } from 'lucide-react'
import SEO from '../components/SEO'
import { PHONE, PHONE_DISPLAY } from '../config'

const WHATSAPP_URL = 'https://wa.me/40720048708?text=Buna%20ziua%2C%20am%20nevoie%20de%20ajutor%20cu%20calculatorul.'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.4, ease: 'easeOut', delay },
})

/* ─── Contact cards ─────────────────────────────────────── */
const CONTACT_ITEMS = [
  {
    icon: <Phone size={22} aria-hidden="true" />,
    label: 'Telefon',
    value: PHONE_DISPLAY,
    sub: 'Răspund în general în câteva minute',
    href: `tel:${PHONE}`,
    cta: 'Sună acum',
  },
  {
    icon: <MessageCircle size={22} aria-hidden="true" />,
    label: 'WhatsApp',
    value: PHONE_DISPLAY,
    sub: 'Mesaj sau apel, oricând, răspund rapid',
    href: WHATSAPP_URL,
    cta: 'Trimite mesaj',
    external: true,
  },
  {
    icon: <Mail size={22} aria-hidden="true" />,
    label: 'Email',
    value: 'cringasucosmin23@gmail.com',
    sub: 'Pentru cereri de ofertă sau detalii',
    href: 'mailto:cringasucosmin23@gmail.com',
    cta: 'Trimite email',
  },
  {
    icon: <MapPin size={22} aria-hidden="true" />,
    label: 'Locație',
    value: 'Popești-Leordeni, Ilfov',
    sub: 'Acopăr București și zona Ilfov',
    href: 'https://maps.google.com/?q=Popesti-Leordeni,Ilfov,Romania',
    cta: 'Deschide harta',
    external: true,
  },
]

function ContactCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {CONTACT_ITEMS.map((item, i) => (
        <motion.div
          key={item.label}
          {...fadeUp(i * 0.06)}
          className="card card-hover p-6 flex flex-col bg-white"
        >
          <div className="icon-wrap mb-4">{item.icon}</div>

          <p className="text-xs font-semibold uppercase tracking-widest text-ink-3 mb-1">{item.label}</p>
          <p className="font-heading font-semibold text-lg mb-1">{item.value}</p>
          <p className="text-sm text-ink-3 mb-5">{item.sub}</p>

          <a
            href={item.href}
            {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="btn btn-outline mt-auto"
            style={{ fontSize: '0.875rem', minHeight: 44, padding: '0 1.25rem', alignSelf: 'flex-start' }}
          >
            {item.cta}
          </a>
        </motion.div>
      ))}
    </div>
  )
}

/* ─── Hours ─────────────────────────────────────────────── */
const DAYS = [
  { day: 'Luni – Duminică', hours: 'Non-Stop' },
]

function Hours() {
  return (
    <motion.div {...fadeUp(0.06)} className="card p-6 bg-white">
      <div className="flex items-center gap-3 mb-5">
        <div className="icon-wrap" aria-hidden="true">
          <Clock size={20} />
        </div>
        <h3 className="font-heading font-semibold text-lg">Program</h3>
      </div>

      <ul className="flex flex-col gap-3">
        {DAYS.map(d => (
          <li
            key={d.day}
            className="flex items-center justify-between text-sm"
            style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}
          >
            <span className="text-ink-2">{d.day}</span>
            <span className="font-medium text-ink">{d.hours}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center gap-2 text-sm text-accent">
        <Check size={15} aria-hidden="true" />
        Disponibil inclusiv în weekend și sărbători
      </div>
    </motion.div>
  )
}

/* ─── Map ───────────────────────────────────────────────── */
function Map() {
  return (
    <motion.div {...fadeUp(0.12)} className="card overflow-hidden bg-white">
      <div className="p-5 flex items-center gap-3" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="icon-wrap" aria-hidden="true" style={{ width: 36, height: 36 }}>
          <MapPin size={16} />
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Popești-Leordeni, Ilfov</p>
          <p className="text-xs text-ink-3">Acopăr București și zona Ilfov</p>
        </div>
      </div>
      <iframe
        title="WinServIT locație Popești-Leordeni, Ilfov"
        src="https://maps.google.com/maps?q=Popesti-Leordeni,Ilfov,Romania&output=embed&z=13"
        width="100%"
        height="340"
        style={{ border: 0, display: 'block' }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </motion.div>
  )
}

/* ─── CTA ───────────────────────────────────────────────── */
function ContactCTA() {
  return (
    <motion.div
      {...fadeUp(0.15)}
      className="rounded-xl p-8 md:p-10 text-center border border-line"
      style={{ background: 'var(--surface-2)' }}
    >
      <h2 className="font-heading font-semibold text-2xl sm:text-3xl mb-3">
        Vin de obicei în aceeași zi
      </h2>
      <p className="text-ink-2 mb-7 max-w-md mx-auto">
        Sună sau scrie un mesaj și stabilim o programare. Îți spun prețul dinainte.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a href={`tel:${PHONE}`} className="btn btn-primary">
          <Phone size={17} aria-hidden="true" />
          Sună {PHONE_DISPLAY}
        </a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
          <MessageCircle size={17} aria-hidden="true" />
          Scrie pe WhatsApp
        </a>
      </div>
    </motion.div>
  )
}

/* ─── Page header ───────────────────────────────────────── */
function PageHeader() {
  return (
    <section className="pt-28 pb-10 md:pt-32 md:pb-12">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <h1 className="font-heading font-semibold text-4xl sm:text-5xl mb-4">Contact</h1>
          <p className="text-lg text-ink-2">
            Sună, trimite un mesaj sau scrie pe WhatsApp. Răspund rapid, de obicei în câteva minute.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

/* ─── Page ──────────────────────────────────────────────── */
export default function Contact() {
  return (
    <>
      <SEO
        title="Contact WinServIT | Telefon, WhatsApp, Locație | Popești-Leordeni"
        description="Sună la 0720 048 708 sau trimite mesaj pe WhatsApp. Disponibil 7 zile din 7, Non-stop. Servicii IT în Popești-Leordeni, București și județul Ilfov."
        path="/contact"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Acasă', item: 'https://winservit.ro/' },
              { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://winservit.ro/contact' },
            ],
          },
        ]}
      />
      <main>
        <PageHeader />

        <section className="section pt-4">
          <div className="container">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Left: hours + coverage */}
              <div className="xl:col-span-1 flex flex-col gap-5">
                <Hours />

                <motion.div {...fadeUp(0.15)} className="card p-6 bg-white">
                  <p className="text-xs font-semibold uppercase tracking-widest text-ink-3 mb-4">Zonă de acoperire</p>
                  <ul className="flex flex-col gap-2">
                    {[
                      'Popești-Leordeni',
                      'București (toate sectoarele)',
                      'Bragadiru · Jilava · Măgurele',
                      'Voluntari · Pantelimon · Chitila',
                      'Și alte localități Ilfov',
                    ].map(loc => (
                      <li key={loc} className="flex items-center gap-2 text-sm text-ink-2">
                        <MapPin size={12} className="text-accent shrink-0" aria-hidden="true" />
                        {loc}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Right: cards + map */}
              <div className="xl:col-span-2 flex flex-col gap-5">
                <ContactCards />
                <Map />
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10">
              <ContactCTA />
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
