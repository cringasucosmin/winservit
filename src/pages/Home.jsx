import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Phone, MessageCircle, ArrowRight, Check,
  Monitor, Wrench, Zap, Cpu, ChevronDown,
  MapPin, ExternalLink,
} from 'lucide-react'
import SEO, { FAQ_SCHEMA } from '../components/SEO'
import { REVIEW_COUNT, RATING, PHONE, PHONE_DISPLAY } from '../config'

const GOOGLE_REVIEWS_URL = 'https://g.page/r/CSCyBlwdSJHDEBM/review'
const WHATSAPP_URL = 'https://wa.me/40720048708?text=Buna%20ziua%2C%20am%20nevoie%20de%20ajutor%20cu%20calculatorul.'

/* ─── FAQ data — mirrors FAQ_SCHEMA questions exactly ────── */
const HOME_FAQ_ITEMS = [
  {
    q: 'Cât costă instalarea Windows?',
    a: 'Instalarea Windows costă de la 150 lei (instalare simplă fără licență), 200 lei (cu licență Windows activată permanent) sau 250 lei (pachet complet cu Office inclus). Prețul de pornire poate varia în funcție de complexitate, fără costuri ascunse. Taxa de deplasare se stabilește separat înainte de vizită.',
  },
  {
    q: 'Vii la domiciliu sau trebuie să aduc calculatorul?',
    a: 'Vin la domiciliu sau la birou în Popești-Leordeni, București și județul Ilfov. Dacă preferi, poți aduce dispozitivul direct la mine în Popești-Leordeni. Taxa de deplasare se stabilește în funcție de distanță și este comunicată clar înainte de vizită.',
  },
  {
    q: 'Cât durează instalarea Windows?',
    a: 'O instalare completă de Windows, cu drivere și aplicații esențiale, durează în general 45–90 de minute, în funcție de viteza SSD-ului și configurația aleasă.',
  },
  {
    q: 'Ce zone deservești?',
    a: 'Deservesc Popești-Leordeni, toate sectoarele din București (Sector 1–6), și localitățile din județul Ilfov: Bragadiru, Jilava, Măgurele, Voluntari, Pantelimon, Chitila și altele. Sună pentru a confirma deplasarea în zona ta.',
  },
  {
    q: 'Lucrezi și în weekend?',
    a: 'Da, sunt disponibil 7 zile din 7, inclusiv sâmbătă, duminică și zilele de sărbătoare, non-stop. Sună la 0720 048 708 oricând.',
  },
  {
    q: 'Cum pot să te contactez rapid?',
    a: 'Cel mai rapid prin telefon sau WhatsApp la 0720 048 708. Răspund în general în câteva minute. Poți și scrie pe email la cringasucosmin23@gmail.com.',
  },
  {
    q: 'Faci și upgrade SSD sau RAM?',
    a: 'Da, ofer montare SSD, adăugare RAM și alte upgrade-uri hardware. Un SSD nou poate transforma un laptop lent într-un sistem rapid în aproximativ 45 de minute.',
  },
]

/* ─── Animation helper — discrete fade ──────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.4, ease: 'easeOut', delay },
})

/* ─── Star rating ───────────────────────────────────────── */
function Stars({ count = 5 }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${count} stele din 5`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="star-icon" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  )
}

/* ─── Hero ──────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="pt-28 pb-16 md:pt-32 md:pb-20">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* Left — text */}
          <div className="max-w-xl">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="font-heading font-semibold text-4xl sm:text-5xl md:text-[3.25rem] leading-[1.08] tracking-tight mb-5"
            >
              <span className="text-accent">Instalare Windows</span> și servicii IT la tine acasă.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: 0.08 }}
              className="text-lg text-ink-2 leading-relaxed mb-7"
            >
              Repar calculatoare și instalez Windows la tine acasă, în Popești-Leordeni,
              București și Ilfov. Vin de obicei în aceeași zi.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: 0.16 }}
              className="flex flex-col sm:flex-row flex-wrap gap-3 mb-6"
            >
              <a href={`tel:${PHONE}`} className="btn btn-primary">
                <Phone size={17} aria-hidden="true" />
                Sună {PHONE_DISPLAY}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <MessageCircle size={17} aria-hidden="true" />
                Scrie pe WhatsApp
              </a>
            </motion.div>

            <motion.a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.24 }}
              className="inline-flex items-center gap-2 text-sm text-ink-2 hover:text-accent transition-colors"
            >
              <Stars />
              <span><strong className="font-semibold text-ink">{RATING}</strong> · {REVIEW_COUNT}+ recenzii Google</span>
            </motion.a>
          </div>

          {/* Right — hero image */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="hidden lg:block"
          >
            <div className="rounded-xl overflow-hidden border border-line" style={{ boxShadow: 'var(--shadow-hover)' }}>
              <img
                src="/lucrari/lucrare-hero.webp"
                alt="Intervenție la domiciliu: instalare Windows 11 pe laptop, alături de echipamentele clientului"
                className="w-full h-[440px] object-cover"
                width={1200}
                height={900}
                fetchPriority="high"
                loading="eager"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ─── Services section ──────────────────────────────────── */
const SERVICES = [
  {
    icon: <Monitor size={22} aria-hidden="true" />,
    title: 'Instalare Windows',
    desc: 'Instalare curată Windows 10 sau 11, cu drivere și aplicații esențiale, optimizată de la prima pornire. De la 150 lei.',
    features: ['Windows 10 sau 11 original', 'Drivere instalate și actualizate', 'Opțional: licență permanentă'],
  },
  {
    icon: <Wrench size={22} aria-hidden="true" />,
    title: 'Reparații PC și laptop',
    desc: 'Nu pornește, merge lent sau are ecranul spart? Găsesc problema și o rezolv, hardware sau software.',
    features: ['Calculator care nu pornește', 'Ecran, tastatură, porturi USB', 'Upgrade SSD sau RAM'],
  },
  {
    icon: <Zap size={22} aria-hidden="true" />,
    title: 'Optimizare sistem',
    desc: 'Pornire mai rapidă și mai puține blocaje după curățare. Elimin virușii și curăț ce încarcă sistemul.',
    features: ['Eliminare viruși și malware', 'Curățare disc și pornire', 'Actualizare drivere și sistem'],
  },
  {
    icon: <Cpu size={22} aria-hidden="true" />,
    title: 'Consultanță hardware',
    desc: 'Vrei un laptop nou sau un upgrade? Îți spun ce merită pentru bugetul tău, fără să te împing spre ceva scump.',
    features: ['Recomandare laptop sau PC', 'Buget vs. performanță', 'Montare SSD, RAM, cooler'],
  },
]

function ServicesSection() {
  return (
    <section className="section" style={{ background: 'var(--surface)' }}>
      <div className="container">
        <motion.div {...fadeUp(0)} className="mb-10">
          <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-3">Servicii</h2>
          <p className="text-ink-2 max-w-xl">
            Vin la tine, acasă sau la birou. Prețuri stabilite dinainte și garanție pentru ce lucrez.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.title}
              {...fadeUp(i * 0.05)}
              className="card card-hover p-6 flex flex-col bg-white"
            >
              <div className="icon-wrap mb-4">{s.icon}</div>
              <h3 className="font-heading font-semibold text-xl mb-2">{s.title}</h3>
              <p className="text-ink-2 text-sm leading-relaxed mb-4">{s.desc}</p>
              <ul className="mt-auto flex flex-col gap-2">
                {s.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-ink-2">
                    <Check size={15} className="text-accent shrink-0" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <motion.div {...fadeUp(0.15)} className="mt-8">
          <Link to="/servicii" className="btn btn-outline">
            Toate serviciile și prețurile
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

/* ─── Lucrări recente ───────────────────────────────────── */
const LUCRARI = [
  {
    src: '/lucrari/lucrare-1.webp',
    alt: 'Instalare Windows 11 în curs pe un laptop ASUS TUF Gaming, intervenție la domiciliu',
    caption: 'Instalare Windows 11 pe laptop ASUS',
    width: 800,
    height: 913,
  },
  {
    src: '/lucrari/lucrare-2.webp',
    alt: 'Laptop Lenovo cu Windows 11 în instalare pe biroul clientului, lângă imprimantă și monitor',
    caption: 'Instalare Windows 11 la domiciliu',
    width: 800,
    height: 600,
  },
  {
    src: '/lucrari/lucrare-3.webp',
    alt: 'Reinstalare Windows pe un laptop Sony VAIO mai vechi, revenire la un sistem funcțional',
    caption: 'Reinstalare Windows pe laptop vechi',
    width: 800,
    height: 1422,
  },
  {
    src: '/lucrari/lucrare-4.webp',
    alt: 'Depanare laptop Lenovo cu ecran albastru de eroare Windows, diagnosticare la fața locului',
    caption: 'Depanare ecran albastru de eroare',
    width: 800,
    height: 1422,
  },
  {
    src: '/lucrari/lucrare-5.webp',
    alt: 'Carcasă de PC gaming cu iluminare RGB și placă video, după montare și configurare',
    caption: 'Configurare PC desktop gaming',
    width: 800,
    height: 1067,
  },
  {
    src: '/lucrari/lucrare-6.webp',
    alt: 'Stație de lucru gaming completă, cu dublu monitor și PC configurat, gata de folosire',
    caption: 'Stație gaming completă, configurată',
    width: 800,
    height: 1067,
  },
]

function LucrariRecente() {
  return (
    <section className="section">
      <div className="container">
        <motion.div {...fadeUp(0)} className="mb-10">
          <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-3">Lucrări recente</h2>
          <p className="text-ink-2 max-w-xl">
            Câteva din calculatoarele la care am lucrat în ultima vreme.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {LUCRARI.map((l, i) => (
            <motion.figure key={i} {...fadeUp(i * 0.05)} className="card overflow-hidden bg-white">
              <img
                src={l.src}
                alt={l.alt}
                className="w-full h-40 sm:h-48 object-cover"
                width={l.width}
                height={l.height}
                loading="lazy"
              />
              <figcaption className="px-3 py-2.5 text-xs sm:text-sm text-ink-2">{l.caption}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── How it works ──────────────────────────────────────── */
const STEPS = [
  {
    num: 1,
    title: 'Suni sau scrii pe WhatsApp',
    desc: 'Sună la 0720 048 708 sau lasă un mesaj. Îți răspund rapid și stabilim ce ai nevoie.',
  },
  {
    num: 2,
    title: 'Vin la tine sau aduci tu calculatorul',
    desc: 'Mă deplasez în București, Popești-Leordeni sau Ilfov. Sau îmi aduci laptopul ori PC-ul la mine.',
  },
  {
    num: 3,
    title: 'Problema rezolvată',
    desc: 'Lucrez pe loc, curat. Dacă ceva nu merge după ce am lucrat, revin.',
  },
]

function HowItWorks() {
  return (
    <section className="section" style={{ background: 'var(--surface)' }}>
      <div className="container">
        <motion.div {...fadeUp(0)} className="mb-10">
          <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-3">Cum funcționează</h2>
          <p className="text-ink-2 max-w-lg">Trei pași, fără birocrație.</p>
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
  )
}

/* ─── Featured Snippet + Zona deservită ─────────────────── */
const ZONE = [
  'Popești-Leordeni', 'București Sector 1', 'București Sector 2',
  'București Sector 3', 'București Sector 4', 'București Sector 5',
  'București Sector 6', 'Bragadiru', 'Jilava', 'Măgurele',
  'Voluntari', 'Pantelimon', 'Chitila', 'Ilfov (alte localități)',
]

function FeaturedSnippet() {
  return (
    <section className="section">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div {...fadeUp(0)}>
            <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-4">
              Cât costă instalarea Windows în Popești-Leordeni?
            </h2>
            <p className="text-ink-2 leading-relaxed mb-6">
              Instalarea Windows costă de la{' '}
              <strong className="text-ink font-semibold">150 lei</strong> (instalare simplă fără licență),{' '}
              <strong className="text-ink font-semibold">200 lei</strong> (cu licență activată permanent) sau{' '}
              <strong className="text-ink font-semibold">250 lei</strong> (pachet complet cu Office inclus).
              Prețul de pornire poate varia în funcție de complexitate, fără costuri ascunse.
              Taxa de deplasare se stabilește separat, clar înainte de vizită.
            </p>
            <Link to="/servicii" className="btn btn-outline">
              Vezi toate prețurile
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div {...fadeUp(0.08)}>
            <div className="card p-6 bg-white">
              <p className="text-xs font-semibold uppercase tracking-widest text-ink-3 mb-4">
                Zonă de acoperire
              </p>
              <div className="flex flex-wrap gap-2">
                {ZONE.map(zone => (
                  <span
                    key={zone}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-ink-2"
                    style={{ background: 'var(--accent-soft)', border: '1px solid var(--border-accent)' }}
                  >
                    <MapPin size={11} className="text-accent shrink-0" aria-hidden="true" />
                    {zone}
                  </span>
                ))}
              </div>
              <p className="text-xs text-ink-3 mt-4">
                Taxa de deplasare se stabilește clar înainte de vizită.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ─── Reviews ───────────────────────────────────────────── */
const REVIEWS = [
  {
    name: 'Andrei M.',
    text: 'Cosmin a venit în aceeași zi, a instalat Windows 11 și a optimizat laptopul meu. Merge mai bine ca nou. Recomand cu toată inima!',
    location: 'București, Sector 4',
  },
  {
    name: 'Maria P.',
    text: 'Profesionist, punctual și cu prețuri corecte. Mi-a rezolvat problema cu calculatorul în mai puțin de o oră. Voi apela din nou.',
    location: 'Popești-Leordeni',
  },
  {
    name: 'Gheorghe T.',
    text: 'Am sunat seara târziu, mi-a răspuns imediat. A doua zi dimineața a venit și a reparat laptopul fiului meu. Serviciu excelent!',
    location: 'Jilava, Ilfov',
  },
]

function Reviews() {
  return (
    <section className="section" style={{ background: 'var(--surface)' }}>
      <div className="container">
        <motion.div {...fadeUp(0)} className="mb-10">
          <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-3">Ce spun clienții</h2>
          <p className="text-ink-2">{REVIEW_COUNT}+ recenzii Google cu nota {RATING} din 5.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REVIEWS.map((r, i) => (
            <motion.figure key={r.name} {...fadeUp(i * 0.06)} className="card p-6 flex flex-col bg-white">
              <Stars />
              <blockquote className="mt-3 mb-5 text-ink-2 text-sm leading-relaxed flex-1">
                &ldquo;{r.text}&rdquo;
              </blockquote>
              <figcaption>
                <p className="font-semibold text-ink text-sm">{r.name}</p>
                <p className="text-xs text-ink-3 mt-0.5 flex items-center gap-1">
                  <MapPin size={10} aria-hidden="true" />
                  {r.location}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.div {...fadeUp(0.15)} className="mt-8">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-hover transition-colors"
          >
            Citește toate cele {REVIEW_COUNT}+ recenzii pe Google
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

/* ─── FAQ accordion ─────────────────────────────────────── */
function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="faq-item">
      <button
        className="faq-trigger"
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        aria-controls={`home-faq-answer-${index}`}
        id={`home-faq-question-${index}`}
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
            id={`home-faq-answer-${index}`}
            role="region"
            aria-labelledby={`home-faq-question-${index}`}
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

function FAQSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="max-w-2xl mx-auto">
          <motion.div {...fadeUp(0)} className="mb-8">
            <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-3">Întrebări frecvente</h2>
            <p className="text-ink-2">Cele mai comune întrebări despre serviciile WinServIT.</p>
          </motion.div>

          <motion.div {...fadeUp(0.08)}>
            {HOME_FAQ_ITEMS.map((item, i) => (
              <FAQItem key={item.q} item={item} index={i} />
            ))}
          </motion.div>

          <motion.p {...fadeUp(0.12)} className="text-sm text-ink-3 mt-6">
            Altă întrebare?{' '}
            <a href={`tel:${PHONE}`} className="text-accent hover:text-accent-hover transition-colors">
              Sună direct la {PHONE_DISPLAY}
            </a>
          </motion.p>
        </div>
      </div>
    </section>
  )
}

/* ─── CTA Banner ────────────────────────────────────────── */
function CTABanner() {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          {...fadeUp(0)}
          className="rounded-xl p-8 md:p-12 text-center border border-line"
          style={{ background: 'var(--surface-2)' }}
        >
          <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-3">
            Ai o problemă cu calculatorul?
          </h2>
          <p className="text-ink-2 text-lg mb-7 max-w-lg mx-auto">
            Sună-mă sau scrie pe WhatsApp. Vin de obicei în aceeași zi și îți spun prețul dinainte.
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

/* ─── Page ──────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <SEO
        title="Instalare Windows de la 150 lei | WinServIT Popești-Leordeni"
        description={`Instalare Windows 11 de la 150 lei la tine acasă. Calculator lent sau cu viruși? Vin în aceeași zi. ${RATING} · ${REVIEW_COUNT} recenzii Google. București & Ilfov.`}
        path="/"
        schema={[FAQ_SCHEMA]}
      />
      <main>
        <Hero />
        <ServicesSection />
        <LucrariRecente />
        <HowItWorks />
        <FeaturedSnippet />
        <Reviews />
        <FAQSection />
        <CTABanner />
      </main>
    </>
  )
}
