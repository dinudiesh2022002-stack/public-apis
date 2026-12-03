import { Link } from 'react-router-dom'
import { Phone, MapPin, Navigation, CalendarCheck } from 'lucide-react'
import { BIZ } from '../data.js'
import HoursList from './HoursList.jsx'
import { Reveal } from './ui.jsx'

export default function ContactBlock() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.35fr]">
      <Reveal className="glass-strong flex flex-col rounded-[32px] p-7 md:p-9">
        <h3 className="text-[24px] font-semibold tracking-tight">{BIZ.name}</h3>
        <a href={BIZ.directions} target="_blank" rel="noreferrer" className="mt-4 flex items-start gap-3 text-[16px] text-navy hover:text-blue">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint-soft text-mint-deep"><MapPin size={18} /></span>
          <span className="pt-2">{BIZ.street}<br />{BIZ.city}</span>
        </a>
        <a href={BIZ.phoneHref} className="mt-3 flex items-center gap-3 text-[16px] text-navy hover:text-blue">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky text-blue"><Phone size={18} /></span>{BIZ.phone}
        </a>
        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          <a href={BIZ.phoneHref} className="btn-dark !px-4"><Phone size={16} /> Call</a>
          <a href={BIZ.directions} target="_blank" rel="noreferrer" className="btn-glass !px-4"><Navigation size={16} /> Directions</a>
          <Link to="/contact#appointment" className="btn-mint !px-4"><CalendarCheck size={16} /> Book</Link>
        </div>
        <div className="mt-8 border-t border-mist pt-6">
          <h4 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink/70">Business hours</h4>
          <HoursList />
        </div>
      </Reveal>
      <Reveal delay={0.08} className="glass-strong min-h-[380px] overflow-hidden rounded-[32px] p-2">
        <iframe title={`Map to ${BIZ.name}`} src={BIZ.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[380px] w-full rounded-[26px] border-0 grayscale-[30%]" />
      </Reveal>
    </div>
  )
}
