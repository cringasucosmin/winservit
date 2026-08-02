import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { PHONE, PHONE_DISPLAY } from '../config'

const NAV_LINKS = [
  { to: '/', label: 'Acasă' },
  { to: '/servicii', label: 'Servicii' },
  { to: '/contact', label: 'Contact' },
]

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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-all duration-200"
        style={{
          background: '#ffffff',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
          boxShadow: scrolled ? 'var(--shadow-card)' : 'none',
        }}
      >
        <nav className="container flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="WinServIT - Acasă">
            <div
              className="w-8 h-8 flex items-center justify-center rounded-lg shrink-0"
              style={{ background: 'var(--accent)' }}
            >
              <WindowsLogo />
            </div>
            <span className="font-heading font-bold text-lg leading-none">
              <span className="text-accent">Win</span>
              <span className="text-ink">ServIT</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-medium transition-colors duration-150"
                style={{ color: location.pathname === link.to ? 'var(--accent)' : 'var(--text-2)' }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href={`tel:${PHONE}`}
            className="btn btn-primary hidden md:inline-flex"
            style={{ fontSize: '0.875rem', minHeight: 40, padding: '0 1.25rem' }}
          >
            <Phone size={14} aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>

          {/* Mobile burger */}
          <button
            onClick={() => setOpen(v => !v)}
            className="md:hidden flex items-center justify-center rounded-lg transition-colors"
            style={{ minHeight: 44, minWidth: 44, color: 'var(--text-2)' }}
            aria-label={open ? 'Închide meniu' : 'Deschide meniu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="fixed inset-x-0 top-16 z-40 md:hidden"
            style={{ background: '#ffffff', borderBottom: '1px solid var(--border)', boxShadow: 'var(--shadow-hover)' }}
            aria-label="Meniu mobil"
          >
            <div className="container py-6 flex flex-col gap-1">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block py-3 text-base font-medium transition-colors"
                  style={{ color: location.pathname === link.to ? 'var(--accent)' : 'var(--text)' }}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-4 mt-2" style={{ borderTop: '1px solid var(--border)' }}>
                <a
                  href={`tel:${PHONE}`}
                  className="btn btn-primary w-full justify-center"
                  onClick={() => setOpen(false)}
                >
                  <Phone size={16} aria-hidden="true" />
                  Sună {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
