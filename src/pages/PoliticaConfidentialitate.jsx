import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Shield } from 'lucide-react'
import SEO from '../components/SEO'

export default function PoliticaConfidentialitate() {
  return (
    <>
      <SEO
        title="Politică de Confidențialitate | WinServIT"
        description="Politica de confidențialitate WinServIT — cum colectăm, utilizăm și protejăm datele tale personale, conform GDPR."
        path="/politica-confidentialitate"
      />
      <main>
        <section className="relative overflow-hidden pt-32 pb-8">
          <div className="hero-glow-tr opacity-40" aria-hidden="true" />
          <div className="grid-lines" aria-hidden="true" />
          <div className="container relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                Înapoi acasă
              </Link>

              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)' }}
                >
                  <Shield size={18} className="text-white" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Document legal
                </p>
              </div>

              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl mb-4 text-white">
                Politică de <span className="text-grad">Confidențialitate</span>
              </h1>
              <p className="text-slate-400">
                Ultima actualizare: 22 aprilie 2026
              </p>
            </motion.div>
          </div>
        </section>

        <section className="section pt-8">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="max-w-3xl mx-auto"
            >
              <div className="glass-card p-8 md:p-12 prose-custom">

                <h2>1. Cine suntem</h2>
                <p>
                  <strong>WinServIT</strong> este un serviciu IT la domiciliu operat de{' '}
                  <strong>Cosmin Crîngașu</strong> (denumit în continuare „Operatorul"), cu sediul
                  în Popești-Leordeni, județul Ilfov, România.
                </p>
                <ul>
                  <li>Email: <a href="mailto:cringasucosmin23@gmail.com">cringasucosmin23@gmail.com</a></li>
                  <li>Telefon: <a href="tel:+40720048708">0720 048 708</a></li>
                  <li>Website: <a href="https://winservit.ro">winservit.ro</a></li>
                </ul>

                <h2>2. Ce date colectăm</h2>
                <p>
                  Colectăm doar datele strict necesare pentru a-ți furniza serviciile solicitate:
                </p>
                <ul>
                  <li><strong>Date de contact:</strong> nume, număr de telefon, adresă de email — furnizate voluntar atunci când ne contactezi.</li>
                  <li><strong>Adresa de domiciliu/birou:</strong> necesară pentru deplasare, colectată exclusiv la programarea unei vizite.</li>
                  <li><strong>Date tehnice despre dispozitiv:</strong> model, sistem de operare — folosite exclusiv pentru prestarea serviciului.</li>
                  <li><strong>Date de navigare:</strong> adresă IP, browser, pagini vizitate — colectate automat prin server logs, fără tracking individual.</li>
                </ul>
                <p>
                  <strong>Nu colectăm</strong> date bancare, parole sau informații sensibile. Nu folosim cookies de tracking terț.
                </p>

                <h2>3. De ce colectăm aceste date (scopul prelucrării)</h2>
                <ul>
                  <li>Furnizarea serviciilor IT solicitate (temeiul legal: executarea unui contract)</li>
                  <li>Comunicarea cu tine privind programarea și detaliile tehnice (temeiul: interes legitim)</li>
                  <li>Îmbunătățirea serviciilor noastre (temeiul: interes legitim)</li>
                  <li>Respectarea obligațiilor legale (temeiul: obligație legală)</li>
                </ul>

                <h2>4. Cât timp păstrăm datele</h2>
                <p>
                  Datele de contact sunt păstrate pe durata relației comerciale și până la{' '}
                  <strong>3 ani</strong> după ultima interacțiune, conform obligațiilor contabile.
                  Datele de navigare sunt păstrate maxim <strong>90 de zile</strong> în server logs.
                </p>

                <h2>5. Cu cine împărtășim datele</h2>
                <p>
                  <strong>Nu vindem și nu împărtășim</strong> datele tale cu terți în scopuri comerciale.
                  Datele pot fi accesate de:
                </p>
                <ul>
                  <li>Furnizori de găzduire web (procesatori de date, cu acorduri GDPR)</li>
                  <li>Autorități publice, dacă legea o impune</li>
                </ul>

                <h2>6. Drepturile tale (GDPR)</h2>
                <p>Conform Regulamentului UE 2016/679 (GDPR), ai dreptul la:</p>
                <ul>
                  <li><strong>Acces</strong> — să soliciți o copie a datelor pe care le deținem despre tine</li>
                  <li><strong>Rectificare</strong> — să corectezi datele incorecte</li>
                  <li><strong>Ștergere</strong> — „dreptul de a fi uitat", cu excepțiile prevăzute de lege</li>
                  <li><strong>Restricționare</strong> — să limitezi prelucrarea datelor tale</li>
                  <li><strong>Portabilitate</strong> — să primești datele într-un format structurat</li>
                  <li><strong>Opoziție</strong> — să te opui prelucrării bazate pe interesul legitim</li>
                </ul>
                <p>
                  Pentru exercitarea acestor drepturi, contactează-ne la{' '}
                  <a href="mailto:cringasucosmin23@gmail.com">cringasucosmin23@gmail.com</a>.
                  Răspundem în termen de maxim <strong>30 de zile</strong>.
                </p>
                <p>
                  Ai de asemenea dreptul de a depune o plângere la{' '}
                  <strong>Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP)</strong>:{' '}
                  <a href="https://www.dataprotection.ro" target="_blank" rel="noopener noreferrer">
                    www.dataprotection.ro
                  </a>
                </p>

                <h2>7. Securitatea datelor</h2>
                <p>
                  Implementăm măsuri tehnice și organizatorice adecvate pentru protecția datelor tale:
                  conexiune HTTPS, acces restricționat la date, comunicare securizată.
                </p>

                <h2>8. Modificări ale politicii</h2>
                <p>
                  Această politică poate fi actualizată periodic. Versiunea curentă este întotdeauna
                  disponibilă la adresa{' '}
                  <a href="https://winservit.ro/politica-confidentialitate">
                    winservit.ro/politica-confidentialitate
                  </a>.
                  Data ultimei modificări este indicată la începutul documentului.
                </p>

                <h2>9. Contact</h2>
                <p>
                  Pentru orice întrebări legate de această politică sau de prelucrarea datelor tale:
                </p>
                <ul>
                  <li>Email: <a href="mailto:cringasucosmin23@gmail.com">cringasucosmin23@gmail.com</a></li>
                  <li>Telefon: <a href="tel:+40720048708">0720 048 708</a></li>
                </ul>

              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  )
}
