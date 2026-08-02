import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppFAB from './components/WhatsAppFAB'
import Home from './pages/Home'
import Servicii from './pages/Servicii'
import Contact from './pages/Contact'
import PoliticaConfidentialitate from './pages/PoliticaConfidentialitate'
import InstalareWindowsSector4 from './pages/InstalareWindowsSector4'
import ServiceItIlfov from './pages/ServiceItIlfov'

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
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/servicii" element={<Servicii />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/instalare-windows-sector-4" element={<InstalareWindowsSector4 />} />
          <Route path="/service-it-ilfov" element={<ServiceItIlfov />} />
          <Route path="/politica-confidentialitate" element={<PoliticaConfidentialitate />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}
