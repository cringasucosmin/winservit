import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { REVIEW_COUNT, RATING } from '../config'

function WindowsLogo() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="white" aria-hidden="true">
      <rect x="0" y="0" width="6.8" height="6.8" rx="1.5" />
      <rect x="9.2" y="0" width="6.8" height="6.8" rx="1.5" />
      <rect x="0" y="9.2" width="6.8" height="6.8" rx="1.5" />
      <rect x="9.2" y="9.2" width="6.8" height="6.8" rx="1.5" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer
      className="relative mt-0"
      style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(59,130,246,0.06) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container relative z-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 mb-4" aria-label="WinServIT">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)' }}
              >
                <WindowsLogo />
              </div>
              <span className="font-heading font-bold text-lg">
                <span className="text-grad">Win</span>
                <span className="text-slate-100">ServIT</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              Servicii IT profesionale la domiciliu sau birou.
              Popești-Leordeni, București și județul Ilfov.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Navigare footer">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">Navigare</p>
            <ul className="flex flex-col gap-2.5">
              {[
                { to: '/', label: 'Acasă' },
                { to: '/servicii', label: 'Servicii' },
                { to: '/contact', label: 'Contact' },
                { to: '/politica-confidentialitate', label: 'Politică Confidențialitate' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">Servicii</p>
            <ul className="flex flex-col gap-2.5">
              {[
                'Instalare Windows',
                'Reparații PC & Laptop',
                'Optimizare Sistem',
                'Consultanță Hardware',
              ].map(s => (
                <li key={s}>
                  <Link to="/servicii" className="text-sm text-slate-400 hover:text-white transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">Contact</p>
            <address className="not-italic">
              <ul className="flex flex-col gap-3">
                <li>
                  <a href="tel:+40720048708" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                    <Phone size={13} className="text-blue-400 shrink-0" aria-hidden="true" />
                    0720 048 708
                  </a>
                </li>
                <li>
                  <a href="mailto:cringasucosmin23@gmail.com" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                    <Mail size={13} className="text-blue-400 shrink-0" aria-hidden="true" />
                    cringasucosmin23@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-400">
                  <MapPin size={13} className="text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                  Popești-Leordeni, Ilfov
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-400">
                  <Clock size={13} className="text-blue-400 shrink-0" aria-hidden="true" />
                  Non Stop · 24/7
                </li>
              </ul>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} WinServIT — Cosmin Crîngașu. Toate drepturile rezervate.
          </p>
          <div className="flex items-center gap-1">
            {[1,2,3,4,5].map(s => (
              <svg key={s} className="star-icon" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-xs text-slate-500 ml-1.5">{RATING} · {REVIEW_COUNT} recenzii Google</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
