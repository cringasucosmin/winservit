import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppFAB from './components/WhatsAppFAB'
import Home from './pages/Home'

// Home ramane eager (LCP). Paginile secundare se incarca lazy (code-splitting).
const Servicii = lazy(() => import('./pages/Servicii'))
const Contact = lazy(() => import('./pages/Contact'))
const PoliticaConfidentialitate = lazy(() => import('./pages/PoliticaConfidentialitate'))
const InstalareWindowsSector4 = lazy(() => import('./pages/InstalareWindowsSector4'))
const ServiceItIlfov = lazy(() => import('./pages/ServiceItIlfov'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <AnimatePresence mode="wait">
        <Suspense fallback={null}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/servicii" element={<Servicii />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/instalare-windows-sector-4" element={<InstalareWindowsSector4 />} />
            <Route path="/service-it-ilfov" element={<ServiceItIlfov />} />
            <Route path="/politica-confidentialitate" element={<PoliticaConfidentialitate />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}
