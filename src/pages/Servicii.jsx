import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Monitor, Wrench, Zap, Cpu,
  Check, Phone, ChevronDown,
  MessageCircle, ArrowRight,
} from 'lucide-react'
import SEO from '../components/SEO'
import { PHONE, PHONE_DISPLAY } from '../config'

const WHATSAPP_URL = 'https://wa.me/40720048708?text=Buna%20ziua%2C%20am%20nevoie%20de%20ajutor%20cu%20calculatorul.'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.4, ease: 'easeOut', delay },
})

/* ─── Service detail cards ─────────────────────────────── */
const SERVICES = [
  {
    icon: <Monitor size={24} aria-hidden="true" />,
    title: 'Instalare Windows 10 / 11',
    subtitle: 'Instalare completă cu drivere și optimizare',
    desc: 'Instalez Windows 10 sau 11 curat, fără bloatware, cu toate driverele instalate și testate. Sistemul e optimizat pentru viteză de la prima pornire.',
    features: [
      'Windows 10 Home / Pro sau Windows 11',
      'Toate driverele instalate și actualizate',
      'Office, browser și aplicații esențiale',
      'Optimizare startup și performanță',
      'Opțional: licență originală permanentă (+50 lei)',
      'Timp estimat: 45–90 minute',
    ],
    price: 'De la 150 lei',
  },
  {
    icon: <Wrench size={24} aria-hidden="true" />,
    title: 'Reparații PC și laptop',
    subtitle: 'Diagnosticare hardware și software',
    desc: 'Calculator care nu pornește, ecran spart, tastatură defectă, viruși sau aplicații corupte. Găsesc cauza exactă și o rezolv, cu prețul spus dinainte.',
    features: [
      'Calculator / laptop care nu pornește',
      'Ecran crăpat, tastatură, porturi USB',
      'Viruși, ransomware și programe malițioase',
      'Probleme Windows: ecran albastru, erori',
      'Upgrade SSD sau RAM pentru viteză',
      'Diagnosticare gratuită la sediu',
    ],
    price: 'Prețuri la cerere',
  },
  {
    icon: <Zap size={24} aria-hidden="true" />,
    title: 'Optimizare și curățare sistem',
    subtitle: 'Pornire mai rapidă, mai puține blocaje',
    desc: 'Calculatorul merge greu, pornește după minute, are viruși sau se blochează? Îl curăț și îl optimizez complet. Diferența se vede din prima zi.',
    features: [
      'Eliminare viruși, adware și malware',
      'Curățare disc, fișiere inutile, cache',
      'Optimizare startup — pornire în secunde',
      'Actualizare drivere și Windows',
      'Defragmentare HDD sau TRIM SSD',
      'Inclus în alte servicii sau separat',
    ],
    price: 'De la 100 lei',
  },
  {
    icon: <Cpu size={24} aria-hidden="true" />,
    title: 'Consultanță și upgrade hardware',
    subtitle: 'Îți spun ce merită pentru bugetul tău',
    desc: 'Vrei un laptop sau PC nou, ori un upgrade la cel actual? Te ghidez în funcție de buget și de ce ai nevoie, fără să te împing spre ceva scump.',
    features: [
      'Recomandare laptop sau desktop personalizată',
      'Analiză buget vs. performanță',
      'Montare SSD, RAM, cooler, plăci video',
      'Gaming PC — build advice și componente',
      'Consultanță achiziție imprimantă / periferice',
      'Consultanță inițială gratuită',
    ],
    price: 'Consultanță gratuită',
  },
]

function ServiceCards() {
  return (
    <section className="section">
      <div className="container">
        <motion.div {...fadeUp(0)} className="mb-10">
          <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-3">Ce fac pentru tine</h2>
          <p className="text-ink-2 max-w-xl">
            Fiecare serviciu include deplasare la domiciliu și garanție pentru ce lucrez.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.title}
              {...fadeUp(i * 0.06)}
              className="card card-hover p-6 flex flex-col bg-white"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="icon-wrap">{s.icon}</div>
                <div>
                  <h3 className="font-heading font-semibold text-lg leading-snug">{s.title}</h3>
                  <p className="text-sm text-ink-3 mt-0.5">{s.subtitle}</p>
                </div>
              </div>

              <p className="text-sm text-ink-2 leading-relaxed mb-4">{s.desc}</p>

              <ul className="flex flex-col gap-2 mb-5">
                {s.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink-2">
                    <Check size={15} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-center justify-between flex-wrap gap-3 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                <span className="font-heading font-semibold text-ink">{s.price}</span>
                <a href={`tel:${PHONE}`} className="btn btn-outline" style={{ minHeight: 40, fontSize: '0.875rem', padding: '0 1.25rem' }}>
                  <Phone size={14} aria-hidden="true" />
                  Sună pentru detalii
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Pricing tiers ─────────────────────────────────────── */
const PACKAGES = [
  {
    name: 'Instalare Simplă',
    price: '150',
    desc: 'Ideal dacă ai deja o licență Windows sau nu ai nevoie de una.',
    features: [
      'Windows 10 sau 11',
      'Drivere instalate',
      'Browser și aplicații de bază',
      'Optimizare performanță',
    ],
    highlight: false,
  },
  {
    name: 'Windows + Licență',
    price: '200',
    desc: 'Licență originală activată permanent. Fără abonamente, fără expirare.',
    features: [
      'Tot din Instalare Simplă',
      'Licență Windows activată permanent',
      'Garanție activare pe viață',
      'Suport după instalare',
    ],
    highlight: true,
    badge: 'Popular',
  },
  {
    name: 'Pachet Complet',
    price: '250',
    desc: 'Totul inclus: Windows + licență + Office + optimizare completă.',
    features: [
      'Tot din Windows + Licență',
      'Microsoft Office instalat',
      'Curățare și optimizare completă',
      'Configurare aplicații personalizate',
    ],
    highlight: false,
  },
]

function Pricing() {
  return (
    <section className="section" style={{ background: 'var(--surface)' }}>
      <div className="container">
        <motion.div {...fadeUp(0)} className="mb-10">
          <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-3">Pachete instalare Windows</h2>
          <p className="text-ink-2 max-w-lg">
            Prețuri fixe, stabilite dinainte. Plata la finalizarea lucrării.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {PACKAGES.map((pkg, i) => (
            <motion.div key={pkg.name} {...fadeUp(i * 0.08)} className="relative flex flex-col">
              {pkg.badge && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg text-xs font-semibold text-white z-10 whitespace-nowrap"
                  style={{ background: 'var(--accent)' }}
                >
                  {pkg.badge}
                </div>
              )}

              <div
                className="card p-6 flex flex-col flex-1 bg-white"
                style={pkg.highlight ? { borderColor: 'var(--accent)', borderWidth: 2 } : {}}
              >
                <h3 className="font-heading font-semibold text-lg mb-1">{pkg.name}</h3>
                <p className="text-sm text-ink-3 mb-5">{pkg.desc}</p>

                <div className="flex items-end gap-1 mb-6">
                  <span className="font-heading font-semibold text-4xl text-ink">{pkg.price}</span>
                  <span className="text-ink-2 text-sm mb-1.5">lei</span>
                </div>

                <ul className="flex flex-col gap-2.5 mb-7 flex-1">
                  {pkg.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-ink-2">
                      <Check size={15} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={`tel:${PHONE}`}
                  className={`btn w-full justify-center ${pkg.highlight ? 'btn-primary' : 'btn-outline'}`}
                  style={{ fontSize: '0.9rem' }}
                >
                  <Phone size={15} aria-hidden="true" />
                  Comandă acum
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p {...fadeUp(0.15)} className="text-sm text-ink-3 mt-8 max-w-2xl">
          Prețurile de pornire pot varia în funcție de complexitatea lucrării și nu includ taxa de deplasare, stabilită clar înainte de vizită.
        </motion.p>
      </div>
    </section>
  )
}

/* ─── FAQ ───────────────────────────────────────────────── */
const FAQ_ITEMS = [
  {
    q: 'Cât durează o instalare Windows?',
    a: 'O instalare completă de Windows, cu drivere și aplicații esențiale, durează în general 45–90 de minute, în funcție de viteza SSD-ului și configurația aleasă.',
  },
  {
    q: 'Veniți la domiciliu sau trebuie să aduc calculatorul?',
    a: 'Ambele variante sunt disponibile. Pot veni la domiciliu (cu taxă de deplasare în funcție de distanță) sau puteți aduce dispozitivul direct la noi în Popești-Leordeni.',
  },
  {
    q: 'Se pierd datele la instalarea Windows?',
    a: 'Da, o instalare curată de Windows formatează partiția de sistem. Recomand backup înainte. Dacă ai nevoie, te ajut și cu backup-ul datelor importante.',
  },
  {
    q: 'Cum se face plata?',
    a: 'Plata se face la finalizarea lucrării — cash, transfer bancar sau Revolut. Prețul este stabilit clar înainte de a începe, fără surprize.',
  },
  {
    q: 'Oferiți garanție pentru servicii?',
    a: 'Da. Dacă apare ceva legat de ce am lucrat eu, suni și rezolvăm — nu te las cu problema nerezolvată.',
  },
  {
    q: 'Mergeți și în weekend sau seara?',
    a: 'Da, sunt disponibil 7 zile din 7, inclusiv sâmbătă, duminică și zilele libere, non-stop. Dacă ai o urgență, sună-mă oricând.',
  },
]

const SERVICII_FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(item => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="faq-item">
      <button
        className="faq-trigger"
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        aria-controls={`faq-answer-${index}`}
        id={`faq-question-${index}`}
      >
        <span>{item.q}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 text-ink-3"
          aria-hidden="true"
        >
          <ChevronDown size={18} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`faq-answer-${index}`}
            role="region"
            aria-labelledby={`faq-question-${index}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <p className="text-sm text-ink-2 leading-relaxed pb-5 pr-8">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FAQ() {
  return (
    <section className="section">
      <div className="container">
        <div className="max-w-2xl mx-auto">
          <motion.div {...fadeUp(0)} className="mb-8">
            <h2 className="font-heading font-semibold text-3xl sm:text-4xl">Întrebări frecvente</h2>
          </motion.div>

          <motion.div {...fadeUp(0.08)}>
            {FAQ_ITEMS.map((item, i) => (
              <FAQItem key={item.q} item={item} index={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ─── CTA ───────────────────────────────────────────────── */
function ServicesCTA() {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          {...fadeUp(0)}
          className="rounded-xl p-8 md:p-12 text-center border border-line"
          style={{ background: 'var(--surface-2)' }}
        >
          <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-3">Gata să rezolvi problema?</h2>
          <p className="text-ink-2 mb-7 max-w-lg mx-auto">
            Sună sau scrie pe WhatsApp. Îți răspund rapid.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center flex-wrap">
            <a href={`tel:${PHONE}`} className="btn btn-primary">
              <Phone size={17} aria-hidden="true" />
              Sună {PHONE_DISPLAY}
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <MessageCircle size={17} aria-hidden="true" />
              Scrie pe WhatsApp
            </a>
            <Link to="/contact" className="btn btn-outline">
              Detalii contact
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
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
          <h1 className="font-heading font-semibold text-4xl sm:text-5xl mb-4">Servicii</h1>
          <p className="text-lg text-ink-2">
            Intervenție rapidă, prețuri clare, garanție pentru ce lucrez.
            Vin la tine în Popești-Leordeni, București și Ilfov.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

/* ─── Page ──────────────────────────────────────────────── */
export default function Servicii() {
  return (
    <>
      <SEO
        title="Servicii IT la Domiciliu | Instalare Windows, Reparații PC | WinServIT"
        description="Instalare Windows 10/11 de la 150 lei, reparații PC și laptop, optimizare sistem, consultanță hardware. Deplasare la domiciliu în București, Popești-Leordeni și Ilfov. 0720 048 708"
        path="/servicii"
        schema={[
          SERVICII_FAQ_SCHEMA,
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Acasă', item: 'https://winservit.ro/' },
              { '@type': 'ListItem', position: 2, name: 'Servicii', item: 'https://winservit.ro/servicii' },
            ],
          },
        ]}
      />
      <main>
        <PageHeader />
        <ServiceCards />
        <Pricing />
        <FAQ />
        <ServicesCTA />
      </main>
    </>
  )
}
