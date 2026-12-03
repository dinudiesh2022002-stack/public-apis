import { lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import { CalendarCheck, Phone } from 'lucide-react'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import { BIZ } from './data.js'

const About = lazy(() => import('./pages/About.jsx'))
const Services = lazy(() => import('./pages/Services.jsx'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail.jsx'))
const Doctors = lazy(() => import('./pages/Doctors.jsx'))
const Patients = lazy(() => import('./pages/Patients.jsx'))
const Club = lazy(() => import('./pages/Club.jsx'))
const Reviews = lazy(() => import('./pages/Reviews.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function Loader() {
  const [show, setShow] = useState(true)
  useEffect(() => { const t = setTimeout(() => setShow(false), 1100); return () => clearTimeout(t) }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.div exit={{ opacity: 0, filter: 'blur(10px)' }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-0 z-[100] flex items-center justify-center mesh-bg" aria-hidden="true">
          <div className="flex flex-col items-center">
            <motion.img src="/favicon.svg" alt="" className="h-16 w-16 rounded-[20px] shadow-xl shadow-navy/20" initial={{ scale: 0.6, rotateY: -90, opacity: 0 }} animate={{ scale: 1, rotateY: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
            <div className="mt-6 h-[3px] w-40 overflow-hidden rounded-full bg-mist">
              <motion.div className="h-full rounded-full bg-gradient-to-r from-mint to-blue" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 0.9, ease: 'easeInOut' }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function CursorGlow() {
  const x = useMotionValue(-200), y = useMotionValue(-200)
  const sx = useSpring(x, { stiffness: 120, damping: 20 }), sy = useSpring(y, { stiffness: 120, damping: 20 })
  const [fine, setFine] = useState(false)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setFine(true)
    const on = (e) => { x.set(e.clientX - 160); y.set(e.clientY - 160) }
    window.addEventListener('pointermove', on)
    return () => window.removeEventListener('pointermove', on)
  }, [x, y])
  if (!fine) return null
  return <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[1] h-80 w-80 rounded-full bg-mint/25 blur-3xl mix-blend-multiply" />
}

function MobileBar() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-2 gap-2 rounded-full glass-strong p-1.5 md:hidden" style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>
      <a href={BIZ.phoneHref} className="btn-glass !min-h-12"><Phone size={16} /> Call</a>
      <Link to="/contact#appointment" className="btn-mint !min-h-12"><CalendarCheck size={16} /> Book</Link>
    </div>
  )
}

export default function App() {
  const location = useLocation()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    window.__lenis = lenis
    let id
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis.destroy() }
  }, [])

  useEffect(() => {
    const go = () => {
      const el = location.hash && document.querySelector(location.hash)
      if (el) (window.__lenis ? window.__lenis.scrollTo(el, { offset: -90 }) : el.scrollIntoView())
      else (window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0))
    }
    const t = setTimeout(go, location.hash ? 350 : 0)
    return () => clearTimeout(t)
  }, [location.pathname, location.hash])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Loader />
      <CursorGlow />
      <Nav />
      <main id="main" className="relative z-[2]">
        <Suspense fallback={<div className="min-h-screen mesh-bg" />}>
          <AnimatePresence mode="wait">
            <motion.div key={location.pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:slug" element={<ServiceDetail />} />
                <Route path="/doctors" element={<Doctors />} />
                <Route path="/patients" element={<Patients />} />
                <Route path="/savings-club" element={<Club />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
