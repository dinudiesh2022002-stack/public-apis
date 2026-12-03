import { Link } from 'react-router-dom'
import { Phone, MapPin, ArrowUpRight } from 'lucide-react'
import { BIZ, SERVICES } from '../data.js'
import { Logo, LINKS } from './Nav.jsx'
import HoursList from './HoursList.jsx'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-off pt-20 pb-28 md:pb-10">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-mint/25 blur-3xl" />
      <div className="container-x relative">
        <div className="glass-tint flex flex-col items-start justify-between gap-6 rounded-[32px] p-8 md:flex-row md:items-center md:p-12">
          <div>
            <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-semibold leading-tight tracking-[-0.03em]">Ready for a <span className="serif-i text-blue">healthier smile?</span></h2>
            <p className="mt-2 text-ink">Request a visit online or give our Bandera Road team a call.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact#appointment" className="btn-dark">Request an Appointment</Link>
            <a href={BIZ.phoneHref} className="btn-glass"><Phone size={16} /> {BIZ.phone}</a>
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ink">Family, general and cosmetic dentistry on Bandera Road since 1981.</p>
            <a href={BIZ.directions} target="_blank" rel="noreferrer" className="mt-5 flex items-start gap-2 text-[15px] text-navy hover:text-blue">
              <MapPin size={18} className="mt-0.5 shrink-0 text-mint-deep" /> {BIZ.address}
            </a>
          </div>
          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ink/70">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {[['/', 'Home'], ...LINKS].map(([to, l]) => <li key={to}><Link to={to} className="text-[15px] text-navy hover:text-blue">{l}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ink/70">Popular care</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.filter((s) => ['dental-implants', 'invisalign', 'zoom-teeth-whitening', 'dental-cleaning', 'smile-makeovers', 'sedation-dentistry'].includes(s.slug)).map((s) => (
                <li key={s.slug}><Link to={`/services/${s.slug}`} className="text-[15px] text-navy hover:text-blue">{s.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ink/70">Hours</h3>
            <HoursList compact className="mt-4" />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-mist pt-6 text-[13px] text-ink/70 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {BIZ.name}. All rights reserved.</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <Link to="/patients" className="hover:text-navy">HIPAA & Patient Forms</Link>
            <a href={BIZ.website} className="inline-flex items-center gap-1 hover:text-navy">Current site <ArrowUpRight size={13} /></a>
          </p>
        </div>
      </div>
    </footer>
  )
}
