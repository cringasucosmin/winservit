import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, MessageCircle, CheckCircle2 } from 'lucide-react'
import SEO, { LOCAL_BUSINESS_SCHEMA } from '../components/SEO'

const fadeUpView = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
})

/* ─── Contact cards ─────────────────────────────────────── */
const CONTACT_ITEMS = [
  {
    icon: <Phone size={22} aria-hidden="true" />,
    color: 'from-blue-600 to-cyan-500',
    glow: 'rgba(59,130,246,0.25)',
    label: 'Telefon',
    value: '0720 048 708',
    sub: 'Răspund în general în câteva minute',
    href: 'tel:+40720048708',
    cta: 'Sună acum',
  },
  {
    icon: <MessageCircle size={22} aria-hidden="true" />,
    color: 'from-emerald-500 to-teal-500',
    glow: 'rgba(16,185,129,0.25)',
    label: 'WhatsApp',
    value: '0720 048 708',
    sub: 'Mesaj sau apel, oricând, răspund rapid',
    href: 'https://wa.me/40720048708?text=Buna%20ziua%2C%20am%20nevoie%20de%20ajutor%20cu%20calculatorul.',
    cta: 'Trimite mesaj',
    external: true,
  },
  {
    icon: <Mail size={22} aria-hidden="true" />,
    color: 'from-violet-600 to-purple-500',
    glow: 'rgba(139,92,246,0.25)',
    label: 'Email',
    value: 'cringasucosmin23@gmail.com',
    sub: 'Pentru cereri de ofertă sau detalii',
    href: 'mailto:cringasucosmin23@gmail.com',
    cta: 'Trimite email',
  },
  {
    icon: <MapPin size={22} aria-hidden="true" />,
    color: 'from-rose-600 to-pink-500',
    glow: 'rgba(244,63,94,0.25)',
    label: 'Locație',
    value: 'Popești-Leordeni, Ilfov',
    sub: 'Acoperim București și zona Ilfov',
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
          {...fadeUpView(i * 0.09)}
          className="glass-card p-7 flex flex-col"
        >
          {/* Icon */}
          <div
            className={`icon-wrap bg-gradient-to-br ${item.color}`}
            style={{ boxShadow: `0 0 20px ${item.glow}` }}
          >
            <span className="text-white">{item.icon}</span>
          </div>

          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-1">{item.label}</p>
          <p className="font-heading font-semibold text-lg text-white mb-1">{item.value}</p>
          <p className="text-sm text-slate-500 mb-5">{item.sub}</p>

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
  { day: 'Luni – Duminica', hours: 'Non-Stop' },
  
]

function Hours() {
  return (
    <motion.div {...fadeUpView(0.1)} className="glass-card p-7">
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: 'linear-gradient(135deg, #2563eb, #06b6d4)' }}
          aria-hidden="true"
        >
          <Clock size={18} className="text-white" />
        </div>
        <h3 className="font-heading font-semibold text-lg text-white">Program</h3>
      </div>

      <ul className="flex flex-col gap-3">
        {DAYS.map(d => (
          <li
            key={d.day}
            className="flex items-center justify-between text-sm"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '0.75rem' }}
          >
            <span className="text-slate-400">{d.day}</span>
            <span className="font-medium text-white">{d.hours}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center gap-2 text-sm text-green-400">
        <CheckCircle2 size={14} aria-hidden="true" />
        Disponibil inclusiv în weekend și sărbători
      </div>
    </motion.div>
  )
}

/* ─── Map ───────────────────────────────────────────────── */
function Map() {
  return (
    <motion.div {...fadeUpView(0.15)} className="glass-card overflow-hidden">
      <div className="p-5 flex items-center gap-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: 'linear-gradient(135deg, #dc2626, #f97316)' }}
          aria-hidden="true"
        >
          <MapPin size={15} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Popești-Leordeni, Ilfov</p>
          <p className="text-xs text-slate-500">Acoperim București și zona Ilfov</p>
        </div>
      </div>
      <iframe
        title="WinServIT locație Popești-Leordeni, Ilfov"
        src="https://maps.google.com/maps?q=Popesti-Leordeni,Ilfov,Romania&output=embed&z=13"
        width="100%"
        height="340"
        style={{ border: 0, display: 'block', filter: 'invert(90%) hue-rotate(180deg)' }}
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
      {...fadeUpView(0.2)}
      className="relative rounded-2xl overflow-hidden p-10 text-center"
      style={{
        background: 'linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(6,182,212,0.1) 100%)',
        border: '1px solid rgba(59,130,246,0.2)',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(37,99,235,0.15) 0%, transparent 60%)' }}
        aria-hidden="true"
      />
      <div className="relative z-10">
        <h2 className="font-heading font-bold text-2xl sm:text-3xl mb-3 text-white">
          Rezolvăm azi. Garantat.
        </h2>
        <p className="text-slate-400 mb-7 max-w-md mx-auto">
          Nu amâna. Sună sau trimite un mesaj și stabilim o programare rapidă.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="tel:+40720048708" className="btn btn-primary">
            <Phone size={17} aria-hidden="true" />
            0720 048 708
          </a>
          <a
            href="https://wa.me/40720048708?text=Buna%20ziua%2C%20am%20nevoie%20de%20ajutor%20cu%20calculatorul."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageCircle size={17} aria-hidden="true" />
            Trimite WhatsApp
          </a>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Page header ───────────────────────────────────────── */
function PageHeader() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16">
      <div className="hero-glow-tr opacity-50" aria-hidden="true" />
      <div className="grid-lines" aria-hidden="true" />
      <div className="container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-eyebrow justify-center mb-4">
            <Phone size={13} aria-hidden="true" />
            Contactează-ne
          </p>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl mb-6 text-white">
            Hai să <span className="text-grad">Vorbim</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Sună, trimite un mesaj sau scrie pe WhatsApp.
            Răspund rapid — de obicei în câteva minute.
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
          LOCAL_BUSINESS_SCHEMA,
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

        <section className="section">
          <div className="container">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Left: contact + hours */}
              <div className="xl:col-span-1 flex flex-col gap-5">
                <Hours />

                <motion.div {...fadeUpView(0.2)} className="glass-card p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">Zonă de acoperire</p>
                  <ul className="flex flex-col gap-2">
                    {[
                      'Popești-Leordeni',
                      'București (toate sectoarele)',
                      'Bragadiru · Jilava · Măgurele',
                      'Voluntari · Pantelimon · Chitila',
                      'Și alte localități Ilfov',
                    ].map(loc => (
                      <li key={loc} className="flex items-center gap-2 text-sm text-slate-400">
                        <MapPin size={12} className="text-blue-400 shrink-0" aria-hidden="true" />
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

