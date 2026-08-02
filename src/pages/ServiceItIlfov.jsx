import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Phone, MessageCircle, ArrowRight, Wrench, HardDrive,
  ShieldCheck, Zap, MapPin, ChevronDown,
} from 'lucide-react'
import SEO from '../components/SEO'
import { PHONE, PHONE_DISPLAY, RATING, REVIEW_COUNT } from '../config'

const WHATSAPP_URL = 'https://wa.me/40720048708?text=Buna%20ziua%2C%20am%20nevoie%20de%20un%20service%20IT%20in%20Ilfov.'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.4, ease: 'easeOut', delay },
})

/* ─── Localități Ilfov ──────────────────────────────────── */
const LOCALITATI = [
  'Popești-Leordeni', 'Berceni (Ilfov)', 'Jilava', 'Vidra',
  'Glina', 'Cernica', 'Bragadiru', 'Măgurele', 'Frumușani',
]

/* ─── Ce rezolv ─────────────────────────────────────────── */
const PROBLEME = [
  {
    icon: <Wrench size={22} aria-hidden="true" />,
    title: 'Calculatorul nu pornește',
    desc: 'Nu dă semne de viață, se stinge singur sau rămâne pe ecran negru. Găsesc dacă e sursa, placa sau altceva și îți spun ce merită reparat.',
  },
  {
    icon: <Zap size={22} aria-hidden="true" />,
    title: 'Merge greu și se blochează',
    desc: 'Pornește în minute, se agață la fiecare click. De obicei se rezolvă cu o curățare, un SSD sau o reinstalare — îți spun exact ce ajută.',
  },
  {
    icon: <ShieldCheck size={22} aria-hidden="true" />,
    title: 'Viruși și reclame',
    desc: 'Ferestre care apar singure, browser deturnat, fișiere blocate. Curăț sistemul de malware și îl las sigur de folosit.',
  },
  {
    icon: <HardDrive size={22} aria-hidden="true" />,
    title: 'Upgrade SSD sau RAM',
    desc: 'Un SSD nou transformă un laptop lent în câteva zeci de minute. Montez SSD, adaug memorie și mut datele fără să pierzi nimic.',
  },
]

/* ─── FAQ propriu ───────────────────────────────────────── */
const FAQ_ITEMS = [
  {
    q: 'Vii la domiciliu în toată zona Ilfov?',
    a: 'Da, pornesc din Popești-Leordeni și acopăr Jilava, Vidra, Glina, Cernica, Berceni și localitățile din jur. Taxa de deplasare depinde de distanță și ți-o spun clar la telefon.',
  },
  {
    q: 'Faci diagnostic înainte să-mi spui prețul?',
    a: 'Da. Mă uit întâi ce are calculatorul, îți spun cauza și cât costă reparația, apoi decizi tu. Nu încep nimic fără să știi prețul dinainte.',
  },
  {
    q: 'Repari și PC-uri, și laptopuri?',
    a: 'Ambele. Desktop-uri, laptopuri, all-in-one — hardware și software deopotrivă. Dacă o piesă trebuie comandată, îți spun termenul înainte.',
  },
  {
    q: 'Cât durează o reparație obișnuită?',
    a: 'Multe probleme le rezolv pe loc, într-o vizită. Un SSD nou sau o reinstalare durează sub o oră; dacă e nevoie de o piesă, revin când ajunge.',
  },
]

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(item => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Acasă', item: 'https://winservit.ro/' },
    { '@type': 'ListItem', position: 2, name: 'Service IT Ilfov', item: 'https://winservit.ro/service-it-ilfov' },
  ],
}

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="faq-item">
      <button
        className="faq-trigger"
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        aria-controls={`ilfov-faq-${index}`}
        id={`ilfov-faq-q-${index}`}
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
            id={`ilfov-faq-${index}`}
            role="region"
            aria-labelledby={`ilfov-faq-q-${index}`}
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

export default function ServiceItIlfov() {
  return (
    <>
      <SEO
        title="Service IT Ilfov — Reparații Calculatoare la Domiciliu | WinServIT"
        description="Service IT și reparații PC/laptop la domiciliu în Ilfov: Popești-Leordeni, Jilava, Vidra, Glina, Berceni. Diagnostic clar, preț dinainte. 0720 048 708"
        path="/service-it-ilfov"
        schema={[FAQ_SCHEMA, BREADCRUMB_SCHEMA]}
      />
      <main>
        {/* Header */}
        <section className="pt-28 pb-10 md:pt-32 md:pb-12">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="max-w-2xl"
            >
              <p className="inline-flex items-center gap-1.5 text-sm text-accent mb-4">
                <MapPin size={14} aria-hidden="true" />
                Județul Ilfov
              </p>
              <h1 className="font-heading font-semibold text-4xl sm:text-5xl mb-4">
                Service IT și reparații calculatoare în Ilfov
              </h1>
              <p className="text-lg text-ink-2 leading-relaxed">
                Sunt tehnician independent în Popești-Leordeni și repar PC-uri și laptopuri
                la domiciliu, în toată zona Ilfov. Diagnostic clar, prețul spus dinainte
                și, dacă ceva nu merge după ce am lucrat, revin.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-7">
                <a href={`tel:${PHONE}`} className="btn btn-primary">
                  <Phone size={17} aria-hidden="true" />
                  Sună {PHONE_DISPLAY}
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                  <MessageCircle size={17} aria-hidden="true" />
                  Scrie pe WhatsApp
                </a>
              </div>
              <p className="text-sm text-ink-3 mt-4">{RATING} · {REVIEW_COUNT}+ recenzii Google</p>
            </motion.div>
          </div>
        </section>

        {/* Ce rezolv */}
        <section className="section" style={{ background: 'var(--surface)' }}>
          <div className="container">
            <motion.div {...fadeUp(0)} className="mb-10">
              <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-3">Ce rezolv cel mai des</h2>
              <p className="text-ink-2 max-w-xl">
                Cele mai frecvente probleme cu care mă cheamă lumea din Ilfov.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PROBLEME.map((p, i) => (
                <motion.article key={p.title} {...fadeUp(i * 0.05)} className="card card-hover p-6 flex flex-col bg-white">
                  <div className="icon-wrap mb-4">{p.icon}</div>
                  <h3 className="font-heading font-semibold text-xl mb-2">{p.title}</h3>
                  <p className="text-ink-2 text-sm leading-relaxed">{p.desc}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Cum funcționează + localități */}
        <section className="section">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              <motion.div {...fadeUp(0)}>
                <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-4">
                  Cum lucrez în Ilfov
                </h2>
                <p className="text-ink-2 leading-relaxed mb-4">
                  Suni, îmi spui ce face calculatorul, iar eu vin la tine sau, dacă e mai
                  simplu, îmi aduci dispozitivul în Popești-Leordeni. Mă uit întâi ce are,
                  îți spun cauza și prețul, apoi decizi tu dacă mergem mai departe.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  Lucrez pe loc, curat, și nu plec până nu funcționează. Plata se face la
                  final — cash, transfer sau Revolut. Taxa de deplasare depinde de distanță
                  și o afli înainte de vizită.
                </p>
              </motion.div>

              <motion.div {...fadeUp(0.08)}>
                <div className="card p-6 bg-white">
                  <p className="text-xs font-semibold uppercase tracking-widest text-ink-3 mb-4">
                    Localități din Ilfov unde ajung
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {LOCALITATI.map(l => (
                      <span
                        key={l}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-ink-2"
                        style={{ background: 'var(--accent-soft)', border: '1px solid var(--border-accent)' }}
                      >
                        <MapPin size={11} className="text-accent shrink-0" aria-hidden="true" />
                        {l}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-ink-3 mt-4">
                    Localitatea ta nu e aici? Sună — cel mai probabil ajung și acolo.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" style={{ background: 'var(--surface)' }}>
          <div className="container">
            <div className="max-w-2xl mx-auto">
              <motion.div {...fadeUp(0)} className="mb-8">
                <h2 className="font-heading font-semibold text-3xl sm:text-4xl">
                  Întrebări frecvente — Ilfov
                </h2>
              </motion.div>
              <motion.div {...fadeUp(0.08)}>
                {FAQ_ITEMS.map((item, i) => (
                  <FAQItem key={item.q} item={item} index={i} />
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section">
          <div className="container">
            <motion.div
              {...fadeUp(0)}
              className="rounded-xl p-8 md:p-12 text-center border border-line"
              style={{ background: 'var(--surface-2)' }}
            >
              <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-3">
                Ai un calculator de reparat în Ilfov?
              </h2>
              <p className="text-ink-2 text-lg mb-7 max-w-lg mx-auto">
                Sună sau scrie pe WhatsApp. Îți spun ce are și cât costă înainte să încep.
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
                <Link to="/servicii" className="btn btn-outline">
                  Toate serviciile
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  )
}
