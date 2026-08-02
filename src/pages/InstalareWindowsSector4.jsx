import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Phone, MessageCircle, ArrowRight,
  MapPin, ChevronDown,
} from 'lucide-react'
import SEO from '../components/SEO'
import { PHONE, PHONE_DISPLAY, RATING, REVIEW_COUNT } from '../config'

const WHATSAPP_URL = 'https://wa.me/40720048708?text=Buna%20ziua%2C%20am%20nevoie%20de%20instalare%20Windows%20in%20Sector%204.'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.4, ease: 'easeOut', delay },
})

/* ─── Cartiere acoperite ────────────────────────────────── */
const CARTIERE = [
  'Berceni', 'Tineretului', 'Văcărești', 'Timpuri Noi',
  'Piața Sudului', 'Brâncoveanu', 'Olteniței', 'Apărătorii Patriei',
]

/* ─── Pași ──────────────────────────────────────────────── */
const STEPS = [
  {
    num: 1,
    title: 'Suni sau scrii pe WhatsApp',
    desc: 'Îmi spui ce laptop sau PC ai și ce vrei: instalare simplă, cu licență sau pachet complet. Îți dau prețul pe loc.',
  },
  {
    num: 2,
    title: 'Vin la tine în Sector 4',
    desc: 'Sunt aproape — locuiesc în Popești-Leordeni, la câteva minute de Berceni și Olteniței. De obicei ajung în aceeași zi.',
  },
  {
    num: 3,
    title: 'Instalez și optimizez pe loc',
    desc: 'Windows curat, drivere, aplicații de bază și optimizare. Pleci cu un calculator care pornește rapid și e gata de folosit.',
  },
]

/* ─── Prețuri ───────────────────────────────────────────── */
const PACHETE = [
  { nume: 'Instalare simplă', pret: '150', detalii: 'Windows 10 sau 11, drivere și aplicații de bază.' },
  { nume: 'Windows + licență', pret: '200', detalii: 'Licență activată permanent, fără abonamente.' },
  { nume: 'Pachet complet', pret: '250', detalii: 'Windows + licență + Office + optimizare completă.' },
]

/* ─── FAQ propriu ───────────────────────────────────────── */
const FAQ_ITEMS = [
  {
    q: 'Cât durează să ajungi în Sector 4?',
    a: 'Stau în Popești-Leordeni, lipit de Sector 4, așa că în Berceni, Olteniței sau Brâncoveanu ajung în general în aceeași zi, uneori în câteva ore de la telefon.',
  },
  {
    q: 'Se pierd datele când instalezi Windows?',
    a: 'O instalare curată formatează partiția de sistem, așa că recomand backup înainte. Dacă ai fișiere importante, le salvez eu pe un disc extern înainte să încep.',
  },
  {
    q: 'Pot să aduc eu laptopul în loc să vii tu?',
    a: 'Da. Dacă îți e mai comod, poți aduce dispozitivul direct la mine în Popești-Leordeni și îl iei înapoi gata instalat, fără taxă de deplasare.',
  },
  {
    q: 'Cât costă deplasarea în Sector 4?',
    a: 'Fiind aproape, taxa de deplasare e mică și ți-o spun clar la telefon, înainte să vin. Prețul instalării rămâne cel stabilit dinainte, fără surprize.',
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
    { '@type': 'ListItem', position: 2, name: 'Instalare Windows Sector 4', item: 'https://winservit.ro/instalare-windows-sector-4' },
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
        aria-controls={`s4-faq-${index}`}
        id={`s4-faq-q-${index}`}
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
            id={`s4-faq-${index}`}
            role="region"
            aria-labelledby={`s4-faq-q-${index}`}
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

export default function InstalareWindowsSector4() {
  return (
    <>
      <SEO
        title="Instalare Windows Sector 4 București la Domiciliu | WinServIT"
        description="Instalare Windows 10/11 la domiciliu în Sector 4 București — Berceni, Tineretului, Văcărești. De la 150 lei, vin în aceeași zi din Popești-Leordeni. 0720 048 708"
        path="/instalare-windows-sector-4"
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
                Sector 4, București
              </p>
              <h1 className="font-heading font-semibold text-4xl sm:text-5xl mb-4">
                Instalare Windows la domiciliu în Sector 4
              </h1>
              <p className="text-lg text-ink-2 leading-relaxed">
                Stau în Popești-Leordeni, la câțiva pași de Sector 4, așa că ajung repede
                în Berceni, Tineretului sau Văcărești. Instalez Windows 10 sau 11 curat,
                cu drivere și optimizare, direct la tine acasă. De la 150 lei.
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

        {/* De ce aproape */}
        <section className="section" style={{ background: 'var(--surface)' }}>
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              <motion.div {...fadeUp(0)}>
                <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-4">
                  De ce e practic pentru Sector 4
                </h2>
                <p className="text-ink-2 leading-relaxed mb-4">
                  Popești-Leordeni se lipește de marginea Sectorului 4, pe la Berceni și
                  Olteniței. Pentru mine înseamnă un drum scurt, iar pentru tine înseamnă
                  că nu aștepți zile întregi și că taxa de deplasare rămâne mică.
                </p>
                <p className="text-ink-2 leading-relaxed">
                  Vin cu tot ce trebuie — stick de instalare, licențe, drivere — și lucrez
                  pe loc. Dacă preferi, poți lăsa laptopul la mine și îl iei gata instalat.
                </p>
              </motion.div>

              <motion.div {...fadeUp(0.08)}>
                <div className="card p-6 bg-white">
                  <p className="text-xs font-semibold uppercase tracking-widest text-ink-3 mb-4">
                    Zone din Sector 4 unde ajung des
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {CARTIERE.map(c => (
                      <span
                        key={c}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-ink-2"
                        style={{ background: 'var(--accent-soft)', border: '1px solid var(--border-accent)' }}
                      >
                        <MapPin size={11} className="text-accent shrink-0" aria-hidden="true" />
                        {c}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-ink-3 mt-4">
                    Nu ești pe listă? Sună — cel mai probabil acopăr și zona ta.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Prețuri */}
        <section className="section">
          <div className="container">
            <motion.div {...fadeUp(0)} className="mb-10">
              <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-3">Prețuri instalare Windows</h2>
              <p className="text-ink-2 max-w-lg">
                Stabilite dinainte, plata la finalizare. Prețul de pornire poate varia
                în funcție de complexitate.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl">
              {PACHETE.map((p, i) => (
                <motion.div key={p.nume} {...fadeUp(i * 0.08)} className="card p-6 bg-white flex flex-col">
                  <h3 className="font-heading font-semibold text-lg mb-1">{p.nume}</h3>
                  <div className="flex items-end gap-1 my-4">
                    <span className="font-heading font-semibold text-4xl text-ink">{p.pret}</span>
                    <span className="text-ink-2 text-sm mb-1.5">lei</span>
                  </div>
                  <p className="text-sm text-ink-2 leading-relaxed">{p.detalii}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Cum funcționează */}
        <section className="section" style={{ background: 'var(--surface)' }}>
          <div className="container">
            <motion.div {...fadeUp(0)} className="mb-10">
              <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-3">Cum funcționează</h2>
              <p className="text-ink-2 max-w-lg">Trei pași, fără bătăi de cap.</p>
            </motion.div>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 list-none p-0 m-0">
              {STEPS.map((step, i) => (
                <motion.li key={step.num} {...fadeUp(i * 0.08)} className="card p-6 bg-white">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center mb-4 font-heading font-semibold text-lg"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                    aria-hidden="true"
                  >
                    {step.num}
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-ink-2 leading-relaxed">{step.desc}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="section">
          <div className="container">
            <div className="max-w-2xl mx-auto">
              <motion.div {...fadeUp(0)} className="mb-8">
                <h2 className="font-heading font-semibold text-3xl sm:text-4xl">
                  Întrebări frecvente — Sector 4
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
                Vrei Windows instalat azi în Sector 4?
              </h2>
              <p className="text-ink-2 text-lg mb-7 max-w-lg mx-auto">
                Sună sau scrie pe WhatsApp. Îți spun prețul dinainte și, de obicei, ajung în aceeași zi.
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
