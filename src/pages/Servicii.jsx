import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Monitor, Wrench, Zap, Cpu,
  CheckCircle2, Phone, ChevronDown,
  MessageCircle, Star, ArrowRight,
} from 'lucide-react'
import SEO from '../components/SEO'

const fadeUpView = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
})

/* ─── Service detail cards ─────────────────────────────── */
const SERVICES = [
  {
    icon: <Monitor size={24} aria-hidden="true" />,
    color: 'from-blue-600 to-cyan-500',
    glow: 'rgba(59,130,246,0.22)',
    title: 'Instalare Windows 10 / 11',
    subtitle: 'Instalare completă cu drivere și optimizare',
    desc: 'Instalez Windows 10 sau 11 curat, fără bloatware, cu toate driverele instalate, actualizate și testate. Sistemul este optimizat pentru viteză maximă chiar de la prima pornire.',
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
    color: 'from-violet-600 to-purple-500',
    glow: 'rgba(139,92,246,0.22)',
    title: 'Reparații PC & Laptop',
    subtitle: 'Diagnosticare hardware și software',
    desc: 'Calculator care nu pornește, ecran spart, tastatură defectă, viruși, aplicații corupte — diagnosticăm cauza exactă și rezolvăm rapid fără costuri ascunse.',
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
    color: 'from-amber-500 to-orange-500',
    glow: 'rgba(245,158,11,0.22)',
    title: 'Optimizare & Curățare Sistem',
    subtitle: 'Calculatorul tău va merge ca nou',
    desc: 'Calculatorul merge greu, pornește după minute, are viruși sau se blochează? Optimizăm sistemul complet — rezultatele sunt vizibile din prima zi.',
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
    color: 'from-emerald-600 to-teal-500',
    glow: 'rgba(16,185,129,0.22)',
    title: 'Consultanță & Upgrade Hardware',
    subtitle: 'Investiție inteligentă în echipamentul tău',
    desc: 'Vrei să cumperi un laptop sau PC nou? Sau poate calculatorul tău actual are nevoie de un upgrade? Te ghidez corect, în funcție de buget și nevoi reale.',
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
        <motion.div {...fadeUpView(0)} className="text-center mb-14">
          <p className="section-eyebrow">
            <CheckCircle2 size={13} aria-hidden="true" />
            Servicii complete
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-4">
            Ce <span className="text-grad">Facem</span> pentru Tine
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Fiecare serviciu include deplasare la domiciliu și garanție pentru lucrarea efectuată.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.title}
              {...fadeUpView(i * 0.09)}
              className="glass-card p-7 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-5">
                <div
                  className={`icon-wrap bg-gradient-to-br ${s.color} shrink-0`}
                  style={{ boxShadow: `0 0 20px ${s.glow}`, marginBottom: 0 }}
                >
                  <span className="text-white">{s.icon}</span>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg text-white leading-snug">{s.title}</h3>
                  <p className="text-sm text-slate-500 mt-0.5">{s.subtitle}</p>
                </div>
              </div>

              <p className="text-sm text-slate-400 leading-relaxed mb-5">{s.desc}</p>

              <ul className="flex flex-col gap-2 mb-6">
                {s.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-400">
                    <CheckCircle2 size={13} className="text-green-400 shrink-0 mt-0.5" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Price + CTA */}
              <div className="mt-auto flex items-center justify-between flex-wrap gap-3 pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                <span className="font-heading font-bold text-white">{s.price}</span>
                <a href="tel:+40720048708" className="btn btn-outline" style={{ minHeight: 40, fontSize: '0.875rem', padding: '0 1.25rem' }}>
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
    <section className="section" style={{ background: 'rgba(255,255,255,0.015)' }}>
      <div className="container">
        <motion.div {...fadeUpView(0)} className="text-center mb-14">
          <p className="section-eyebrow">
            <Star size={13} aria-hidden="true" />
            Prețuri transparente
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-4">
            Pachete <span className="text-grad">Instalare Windows</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Prețuri fixe, fără costuri ascunse. Plata se face la finalizarea lucrării.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              {...fadeUpView(i * 0.1)}
              className="relative flex flex-col"
              style={pkg.highlight ? { filter: 'drop-shadow(0 0 24px rgba(59,130,246,0.18))' } : {}}
            >
              {pkg.badge && (
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white z-10 whitespace-nowrap"
                  style={{ background: 'linear-gradient(135deg, #2563eb, #06b6d4)' }}
                >
                  {pkg.badge}
                </div>
              )}

              <div
                className="glass-card p-7 flex flex-col flex-1"
                style={pkg.highlight ? { border: '1px solid rgba(59,130,246,0.4)' } : {}}
              >
                <h3 className="font-heading font-semibold text-lg text-white mb-1">{pkg.name}</h3>
                <p className="text-sm text-slate-500 mb-5">{pkg.desc}</p>

                <div className="flex items-end gap-1 mb-6">
                  <span className="font-heading font-extrabold text-4xl text-white">{pkg.price}</span>
                  <span className="text-slate-400 text-sm mb-1.5">lei</span>
                </div>

                <ul className="flex flex-col gap-2.5 mb-8 flex-1">
                  {pkg.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-400">
                      <CheckCircle2 size={13} className="text-green-400 shrink-0 mt-0.5" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="tel:+40720048708"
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

        <motion.p {...fadeUpView(0.3)} className="text-center text-sm text-slate-500 mt-8">
          * Prețurile de pornire pot varia în funcție de complexitatea lucrării și nu includ taxa de deplasare (variabilă în funcție de distanță). Stabilită clar înainte de vizită.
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
          className="shrink-0 text-slate-500"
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
            <p className="text-sm text-slate-400 leading-relaxed pb-5 pr-8">{item.a}</p>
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
          <motion.div {...fadeUpView(0)} className="text-center mb-12">
            <p className="section-eyebrow justify-center">Întrebări frecvente</p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-4">
              Răspunsuri <span className="text-grad">Rapide</span>
            </h2>
          </motion.div>

          <motion.div {...fadeUpView(0.1)}>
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
          {...fadeUpView(0)}
          className="text-center"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-4">
            Gata să rezolvi problema?
          </h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Sună acum sau trimite un mesaj pe WhatsApp. Îți răspund rapid.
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
              WhatsApp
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
    <section className="relative overflow-hidden pt-32 pb-16">
      <div className="hero-glow-tr opacity-60" aria-hidden="true" />
      <div className="grid-lines" aria-hidden="true" />
      <div className="container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-eyebrow justify-center mb-4">Servicii IT la domiciliu</p>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl mb-6 text-white">
            Serviciile <span className="text-grad">Noastre</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Intervenție rapidă, prețuri clare, garanție pentru orice lucrare.
            Venim la tine în Popești-Leordeni, București și Ilfov.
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
        description="Instalare Windows 10/11 de la 150 lei, reparații PC și laptop, optimizare sistem, consultanță hardware. Deplasare la domiciliu în București, Popești-Leordeni și Ilfov. ☎ 0720 048 708"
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
