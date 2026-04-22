import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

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
        className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
        style={scrolled ? {
          background: 'rgba(6,11,24,0.88)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        } : {}}
      >
        <nav className="container flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="WinServIT - Acasă">
            <div
              className="w-8 h-8 flex items-center justify-center rounded-lg shrink-0"
              style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)' }}
            >
              <WindowsLogo />
            </div>
            <span className="font-heading font-bold text-lg leading-none">
              <span className="text-grad">Win</span>
              <span className="text-slate-100">ServIT</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-medium transition-colors duration-150 hover:text-white"
                style={{ color: location.pathname === link.to ? '#60a5fa' : '#94a3b8' }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="tel:+40720048708"
            className="btn btn-primary hidden md:inline-flex"
            style={{ fontSize: '0.875rem', minHeight: 40, padding: '0 1.25rem' }}
          >
            <Phone size={14} aria-hidden="true" />
            0720 048 708
          </a>

          {/* Mobile burger */}
          <button
            onClick={() => setOpen(v => !v)}
            className="md:hidden flex items-center justify-center text-slate-400 hover:text-white transition-colors rounded-lg"
            style={{ minHeight: 44, minWidth: 44 }}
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
            style={{
              background: 'rgba(6,11,24,0.96)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              borderBottom: '1px solid rgba(255,255,255,0.07)',
            }}
            aria-label="Meniu mobil"
          >
            <div className="container py-6 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.055, duration: 0.18 }}
                >
                  <Link
                    to={link.to}
                    className="block py-3 text-base font-medium transition-colors hover:text-white"
                    style={{ color: location.pathname === link.to ? '#60a5fa' : '#cbd5e1' }}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.2 }}
                className="pt-4 mt-2"
                style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
              >
                <a
                  href="tel:+40720048708"
                  className="btn btn-primary w-full justify-center"
                  onClick={() => setOpen(false)}
                >
                  <Phone size={16} aria-hidden="true" />
                  Sună Acum — 0720 048 708
                </a>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
