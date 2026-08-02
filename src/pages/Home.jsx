import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Phone, MessageCircle, ArrowRight, CheckCircle2,
  Monitor, Wrench, Zap, Cpu, ChevronDown,
  Star, MapPin, Clock, Shield, ExternalLink,
} from 'lucide-react'
import SEO, { FAQ_SCHEMA } from '../components/SEO'
import { REVIEW_COUNT, RATING } from '../config'

/* TODO: Replace with your actual Google Business Profile URL   - -- - DONEEEE */
const GOOGLE_REVIEWS_URL = 'https://g.page/r/CSCyBlwdSJHDEBM/review'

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

/* ─── Animation helpers ─────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
})

const fadeUpView = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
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
    <section className="relative min-h-dvh flex items-center overflow-hidden pt-16">
      <div className="hero-glow-tr" aria-hidden="true" />
      <div className="hero-glow-bl" aria-hidden="true" />
      <div className="grid-lines" aria-hidden="true" />

      <div className="container relative z-10 py-20 md:py-28 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Left — text */}
          <div className="max-w-2xl">
            <motion.div {...fadeUp(0)}>
              <div className="badge mb-7 cursor-default">
                <Stars />
                <span className="font-semibold text-white">{RATING}</span>
                <span className="text-slate-400">· {REVIEW_COUNT} recenzii Google</span>
              </div>
            </motion.div>

            {/* H1 — includes primary keyword */}
            <motion.h1
              {...fadeUp(0.1)}
              className="font-heading font-extrabold text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[3.75rem] leading-[1.1] tracking-tight mb-6"
            >
              Instalare Windows &amp;<br />
              Servicii IT{' '}
              <span className="text-grad">la Tine Acasă.</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.2)}
              className="text-lg text-slate-400 leading-relaxed mb-8 max-w-xl"
            >
              Servicii IT profesionale la tine acasă sau la birou în{' '}
              <strong className="text-slate-300 font-medium">Popești-Leordeni</strong>,{' '}
              <strong className="text-slate-300 font-medium">București</strong> și județul{' '}
              <strong className="text-slate-300 font-medium">Ilfov</strong>.
              Intervenție în aceeași zi, 7 zile din 7.
            </motion.p>

            <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row flex-wrap gap-3 mb-10">
              <a href="tel:+40720048708" className="btn btn-primary">
                <Phone size={17} aria-hidden="true" />
                Sună Acum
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
                Programează o vizită
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-x-7 gap-y-2">
              {[
                'Intervenție în aceeași zi',
                '7 zile din 7, Non-stop',
                'De la 150 lei',
              ].map(item => (
                <span key={item} className="trust-item">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right — hero image */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            className="hidden lg:block relative"
          >
            <div
              className="rounded-2xl overflow-hidden relative"
              style={{ border: '1px solid rgba(59,130,246,0.2)', boxShadow: '0 0 60px rgba(59,130,246,0.12)' }}
            >
              <img
                src="/setup.webp"
                alt="Tehnician WinServIT configurare PC profesională la domiciliu Popești-Leordeni"
                className="w-full h-[480px] object-cover"
                width={640}
                height={480}
                fetchPriority="high"
                loading="eager"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-24"
                style={{ background: 'linear-gradient(to top, rgba(6,11,24,0.7), transparent)' }}
                aria-hidden="true"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              className="glass-card absolute -bottom-5 -left-5 px-5 py-4 flex items-center gap-3"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}
              >
                <Star size={18} fill="white" color="white" aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading font-bold text-lg leading-none text-white">{RATING} / 5</p>
                <p className="text-xs text-slate-400 mt-0.5">{REVIEW_COUNT} recenzii Google</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-600"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <ChevronDown size={24} />
      </motion.div>
    </section>
  )
}

/* ─── Trust bar (marquee) ───────────────────────────────── */
const TRUST_ITEMS = [
  { icon: <Star size={14} fill="currentColor" aria-hidden="true" />, text: `${RATING} Google Reviews` },
  { icon: <CheckCircle2 size={14} aria-hidden="true" />, text: `${REVIEW_COUNT}+ Recenzii` },
  { icon: <Clock size={14} aria-hidden="true" />, text: 'Intervenție în aceeași zi' },
  { icon: <Clock size={14} aria-hidden="true" />, text: '7 zile din 7 · Non-stop' },
  { icon: <MapPin size={14} aria-hidden="true" />, text: 'Popești-Leordeni & București' },
  { icon: <Shield size={14} aria-hidden="true" />, text: 'Garanție pentru orice serviciu' },
  { icon: <Star size={14} fill="currentColor" aria-hidden="true" />, text: 'De la 150 lei' },
  { icon: <CheckCircle2 size={14} aria-hidden="true" />, text: 'Plată cash sau Revolut' },
]

function TrustBar() {
  const items = [...TRUST_ITEMS, ...TRUST_ITEMS]

  return (
    <div
      className="relative py-4"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="marquee-outer">
        <div className="marquee-track" aria-hidden="true">
          {items.map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 px-8 text-sm text-slate-400 whitespace-nowrap"
              style={{ color: i % 4 === 0 ? '#f59e0b' : undefined }}
            >
              {item.icon}
              {item.text}
              <span className="ml-6 text-slate-700">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── Services section ──────────────────────────────────── */
const SERVICES = [
  {
    icon: <Monitor size={22} aria-hidden="true" />,
    color: 'from-blue-600 to-cyan-500',
    glow: 'rgba(59,130,246,0.2)',
    title: 'Instalare Windows',
    subtitle: 'Windows 10 / 11 complet configurat',
    desc: 'Instalare curată cu drivere, aplicații esențiale și optimizare la prima pornire. De la 150 lei.',
    features: ['Windows 10 sau 11 original', 'Drivere instalate & actualizate', 'Optimizare viteză inclusă', 'Opțional: licență permanentă'],
  },
  {
    icon: <Wrench size={22} aria-hidden="true" />,
    color: 'from-violet-600 to-purple-500',
    glow: 'rgba(139,92,246,0.2)',
    title: 'Reparații PC & Laptop',
    subtitle: 'Diagnosticare și depanare completă',
    desc: 'Nu pornește, merge lent, ecran spart? Diagnosticăm problema și rezolvăm hardware sau software.',
    features: ['Calculator care nu pornește', 'Ecran, tastatură, porturi USB', 'Viruși și probleme software', 'Upgrade SSD sau RAM'],
  },
  {
    icon: <Zap size={22} aria-hidden="true" />,
    color: 'from-amber-500 to-orange-500',
    glow: 'rgba(245,158,11,0.2)',
    title: 'Optimizare Sistem',
    subtitle: 'Calculator lent? Rezolvăm rapid',
    desc: 'Eliminare viruși, curățare disc și registry, optimizare startup. Calculatorul tău va rula ca nou.',
    features: ['Eliminare viruși & malware', 'Curățare disc și registry', 'Optimizare pornire Windows', 'Actualizare drivere & sistem'],
  },
  {
    icon: <Cpu size={22} aria-hidden="true" />,
    color: 'from-emerald-600 to-teal-500',
    glow: 'rgba(16,185,129,0.2)',
    title: 'Consultanță Hardware',
    subtitle: 'Sfaturi corecte, fără costuri ascunse',
    desc: 'Ai nevoie de un laptop nou sau vrei să upgradezi componente? Te ajut să faci alegerea corectă.',
    features: ['Recomandare laptop / PC', 'Buget vs. performanță', 'Montare SSD, RAM, cooler', 'Consultanță gratuită'],
  },
]

function ServicesSection() {
  return (
    <section className="section">
      <div className="container">
        <motion.div {...fadeUpView(0)} className="text-center mb-14">
          <p className="section-eyebrow">
            <CheckCircle2 size={13} aria-hidden="true" />
            Ce facem
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-4">
            Servicii <span className="text-grad">Disponibile</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Intervenție rapidă, prețuri transparente, garanție pentru orice lucrare.
            Venim la tine — acasă sau la birou.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.title}
              {...fadeUpView(i * 0.08)}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="glass-card p-7 flex flex-col"
              style={{ cursor: 'default' }}
            >
              <div
                className={`icon-wrap bg-gradient-to-br ${s.color}`}
                style={{ boxShadow: `0 0 20px ${s.glow}` }}
              >
                <span className="text-white">{s.icon}</span>
              </div>

              <h3 className="font-heading font-semibold text-xl mb-1 text-white">{s.title}</h3>
              <p className="text-sm text-blue-400 font-medium mb-3">{s.subtitle}</p>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">{s.desc}</p>

              <ul className="mt-auto flex flex-col gap-2">
                {s.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-400">
                    <CheckCircle2 size={13} className="text-green-400 shrink-0" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <motion.div {...fadeUpView(0.3)} className="text-center mt-10">
          <Link to="/servicii" className="btn btn-outline">
            Toate serviciile & prețuri
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

/* ─── How it works ──────────────────────────────────────── */
const STEPS = [
  {
    num: '01',
    icon: <Phone size={20} aria-hidden="true" />,
    title: 'Suni sau trimiți mesaj',
    desc: 'Sună la 0720 048 708 sau trimite un mesaj pe WhatsApp. Îți răspund rapid și stabilim detaliile.',
  },
  {
    num: '02',
    icon: <MapPin size={20} aria-hidden="true" />,
    title: 'Vin la tine acasă sau aduci laptopul / PC-ul',
    desc: 'Mă deplasez la adresa ta din București, Popești-Leordeni sau zona Ilfov, sau îmi aduci calculatorul / laptopul la adresa mea.',
  },
  {
    num: '03',
    icon: <CheckCircle2 size={20} aria-hidden="true" />,
    title: 'Problema rezolvată',
    desc: 'Lucrez rapid și curat. La final calculatorul funcționează perfect — cu garanție pentru orice lucru.',
  },
]

function HowItWorks() {
  return (
    <section className="section" style={{ background: 'rgba(255,255,255,0.015)' }}>
      <div className="container">
        <motion.div {...fadeUpView(0)} className="text-center mb-14">
          <p className="section-eyebrow">
            <Clock size={13} aria-hidden="true" />
            Simplu și rapid
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-4">
            Cum <span className="text-grad">Funcționează</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Trei pași simpli. Fără birocrație, fără așteptare lungă.
          </p>
        </motion.div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 relative list-none p-0 m-0">
          <div
            className="hidden md:block absolute top-10 left-[calc(16.66%+1.5rem)] right-[calc(16.66%+1.5rem)] h-px"
            style={{ background: 'linear-gradient(90deg, rgba(59,130,246,0.3), rgba(6,182,212,0.3))' }}
            aria-hidden="true"
          />

          {STEPS.map((step, i) => (
            <motion.li
              key={step.num}
              {...fadeUpView(i * 0.12)}
              className="glass-card p-7 text-center relative"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-5 font-heading font-bold text-lg relative z-10"
                style={{
                  background: 'linear-gradient(135deg, #2563eb, #06b6d4)',
                  boxShadow: '0 0 20px rgba(37,99,235,0.35)',
                }}
                aria-hidden="true"
              >
                <span className="text-white">{step.icon}</span>
              </div>
              <p className="text-[0.7rem] font-bold tracking-[0.15em] text-slate-600 uppercase mb-2">{step.num}</p>
              <h3 className="font-heading font-semibold text-lg mb-3 text-white">{step.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ─── Featured Snippet + Zona deservita ─────────────────── */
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Featured snippet target — Cât costă */}
          <motion.div {...fadeUpView(0)}>
            <p className="section-eyebrow">
              <CheckCircle2 size={13} aria-hidden="true" />
              Prețuri transparente
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-5">
              Cât costă instalarea Windows<br />
              <span className="text-grad">în Popești-Leordeni?</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              Instalarea Windows costă de la{' '}
              <strong className="text-white">150 lei</strong> (instalare simplă fără licență),{' '}
              <strong className="text-white">200 lei</strong> (cu licență Windows activată permanent) sau{' '}
              <strong className="text-white">250 lei</strong> (pachet complet cu Office inclus).
              Prețul este fix, stabilit dinainte — fără costuri ascunse.
            </p>
            <Link to="/servicii" className="btn btn-outline">
              Vezi toate prețurile
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Zona de acoperire */}
          <motion.div {...fadeUpView(0.1)}>
            <div className="glass-card p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-5">
                Zonă de acoperire
              </p>
              <div className="flex flex-wrap gap-2">
                {ZONE.map(zone => (
                  <span
                    key={zone}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm text-slate-300"
                    style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}
                  >
                    <MapPin size={11} className="text-blue-400 shrink-0" aria-hidden="true" />
                    {zone}
                  </span>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-4">
                * Taxă de deplasare stabilită clar înainte de vizită.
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
    <section className="section" style={{ background: 'rgba(255,255,255,0.015)' }}>
      <div className="container">
        <motion.div {...fadeUpView(0)} className="text-center mb-14">
          <p className="section-eyebrow">
            <Star size={13} aria-hidden="true" />
            Recenzii reale
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-4">
            Ce Spun <span className="text-grad">Clienții</span>
          </h2>
          <p className="text-slate-400">
            {REVIEW_COUNT}+ recenzii Google cu nota {RATING} din 5.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REVIEWS.map((r, i) => (
            <motion.figure
              key={r.name}
              {...fadeUpView(i * 0.1)}
              className="glass-card p-7 flex flex-col"
            >
              <Stars />
              <blockquote className="mt-4 mb-5 text-slate-300 text-sm leading-relaxed flex-1">
                &ldquo;{r.text}&rdquo;
              </blockquote>
              <figcaption>
                <p className="font-semibold text-white text-sm">{r.name}</p>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                  <MapPin size={10} aria-hidden="true" />
                  {r.location}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.div {...fadeUpView(0.3)} className="text-center mt-10">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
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
          className="shrink-0 text-slate-500"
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
            <p className="text-sm text-slate-400 leading-relaxed pb-5 pr-8">{item.a}</p>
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
          <motion.div {...fadeUpView(0)} className="text-center mb-12">
            <p className="section-eyebrow justify-center">
              <CheckCircle2 size={13} aria-hidden="true" />
              Întrebări frecvente
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-4">
              Ai <span className="text-grad">Întrebări?</span>
            </h2>
            <p className="text-slate-400">
              Cele mai comune întrebări despre serviciile WinServIT.
            </p>
          </motion.div>

          <motion.div {...fadeUpView(0.1)}>
            {HOME_FAQ_ITEMS.map((item, i) => (
              <FAQItem key={item.q} item={item} index={i} />
            ))}
          </motion.div>

          <motion.div {...fadeUpView(0.2)} className="text-center mt-8">
            <p className="text-sm text-slate-500">
              Altă întrebare?{' '}
              <a href="tel:+40720048708" className="text-blue-400 hover:text-blue-300 transition-colors">
                Sună direct la 0720 048 708
              </a>
            </p>
          </motion.div>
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
          {...fadeUpView(0)}
          className="relative rounded-2xl overflow-hidden p-10 md:p-16 text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(37,99,235,0.18) 0%, rgba(6,182,212,0.12) 100%)',
            border: '1px solid rgba(59,130,246,0.25)',
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(37,99,235,0.2) 0%, transparent 60%)' }}
            aria-hidden="true"
          />

          <div className="relative z-10">
            <p className="section-eyebrow justify-center mb-3">
              <Phone size={13} aria-hidden="true" />
              Disponibil 7 zile din 7
            </p>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-4 text-white">
              Ai o problemă cu calculatorul?
            </h2>
            <p className="text-slate-300 text-lg mb-8 max-w-lg mx-auto">
              Sună-mă acum sau trimite un mesaj pe WhatsApp.
              Intervenție în aceeași zi, prețuri clare, fără surprize.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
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
              <Link to="/contact" className="btn btn-outline">
                Programează online
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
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
        <TrustBar />
        <ServicesSection />
        <HowItWorks />
        <FeaturedSnippet />
        <Reviews />
        <FAQSection />
        <CTABanner />
      </main>
    </>
  )
}
