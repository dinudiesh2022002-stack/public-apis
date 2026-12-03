import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { BIZ } from '../data.js'

export const LINKS = [
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/doctors', 'Doctors'],
  ['/patients', 'Patients'],
  ['/savings-club', 'Savings Club'],
  ['/reviews', 'Reviews'],
  ['/contact', 'Contact'],
]

export function Logo({ className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`} aria-label={`${BIZ.name} home`}>
      <img src="/favicon.svg" alt="" width="36" height="36" className="h-9 w-9 rounded-[11px]" />
      <span className="leading-[1.05]">
        <span className="block text-[15px] font-semibold tracking-tight">Family Dentistry</span>
        <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-ink/70">of San Antonio</span>
      </span>
    </Link>
  )
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { document.documentElement.style.overflow = open ? 'hidden' : '' }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav aria-label="Main" className={`mx-auto flex max-w-[1240px] items-center justify-between rounded-full py-2 pl-4 pr-2 transition-all duration-700 ${scrolled || open ? 'glass-strong' : 'bg-transparent'}`}>
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map(([to, label]) => (
            <li key={to}>
              <NavLink to={to} className={({ isActive }) => `rounded-full px-3.5 py-2 text-[14px] font-medium transition ${isActive ? 'bg-navy/[0.06] text-navy' : 'text-ink hover:text-navy'}`}>{label}</NavLink>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={BIZ.phoneHref} className="btn-glass hidden !min-h-11 !px-4 md:inline-flex" aria-label={`Call ${BIZ.phone}`}><Phone size={16} /> <span className="hidden xl:inline">{BIZ.phone}</span></a>
          <Link to="/contact#appointment" className="btn-mint !min-h-11 !px-5 hidden sm:inline-flex">Book a visit</Link>
          <button onClick={() => setOpen((o) => !o)} className="btn-glass !min-h-11 !w-11 !px-0 lg:hidden" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.98 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong mx-auto mt-2 max-w-[1240px] rounded-[28px] !bg-white/97 p-3 lg:hidden">
            <ul>
              {[['/', 'Home'], ...LINKS].map(([to, label], i) => (
                <motion.li key={to} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <NavLink to={to} end className={({ isActive }) => `flex min-h-13 items-center rounded-2xl px-4 text-[19px] font-medium tracking-tight ${isActive ? 'bg-mint-soft text-navy' : 'text-navy'}`}>{label}</NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
