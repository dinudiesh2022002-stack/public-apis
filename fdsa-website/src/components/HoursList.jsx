import { useEffect, useState } from 'react'
import { HOURS } from '../data.js'
import { fmt, openStatus, chicagoNow } from '../lib/hours.js'

const ORDER = [1, 2, 3, 4, 5, 6, 0]

export default function HoursList({ compact = false, className = '' }) {
  const [now, setNow] = useState(chicagoNow)
  useEffect(() => { const t = setInterval(() => setNow(chicagoNow()), 60000); return () => clearInterval(t) }, [])
  const status = openStatus(now)
  return (
    <div className={className}>
      <p className={`mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[13px] font-medium ${status.open ? 'bg-mint-soft text-mint-deep' : 'bg-mist text-ink'}`}>
        <span className={`h-2 w-2 rounded-full ${status.open ? 'bg-mint-deep animate-pulse' : 'bg-ink/40'}`} />{status.label}
      </p>
      <ul className={compact ? 'space-y-1.5' : 'divide-y divide-mist'}>
        {ORDER.map((d) => {
          const h = HOURS[d]
          const today = d === now.day
          return (
            <li key={d} className={`flex justify-between gap-4 text-[15px] ${compact ? '' : 'py-3'} ${today ? 'font-semibold text-navy' : 'text-ink'}`}>
              <span>{compact ? h.day.slice(0, 3) : h.day}{today && !compact && <span className="ml-2 rounded-full bg-sky px-2 py-0.5 text-[11px] font-semibold text-blue">Today</span>}</span>
              <span className="tabular-nums">{h.open ? `${fmt(h.open)} – ${fmt(h.close)}` : 'Closed'}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
