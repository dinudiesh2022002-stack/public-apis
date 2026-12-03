import { Link, useParams } from 'react-router-dom'
import { Check, ArrowLeft, Phone } from 'lucide-react'
import { SERVICES, BIZ } from '../data.js'
import { PageHero, Reveal, ServiceCard, SectionHead, useTitle } from '../components/ui.jsx'
import AppointmentForm from '../components/AppointmentForm.jsx'
import NotFound from './NotFound.jsx'

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = SERVICES.find((x) => x.slug === slug)
  useTitle(s?.name)
  if (!s) return <NotFound />
  const related = SERVICES.filter((x) => x.cat === s.cat && x.slug !== s.slug).slice(0, 3)
  return (
    <>
      <PageHero eyebrow={s.cat === 'general' ? 'General dentistry' : 'Cosmetic dentistry'} title={s.name} text={s.short} img={`/img/${s.img}.jpg`}>
        <a href="#book" className="btn-mint">Request an Appointment</a>
        <a href={BIZ.phoneHref} className="btn-glass"><Phone size={16} /> Call</a>
      </PageHero>
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <Link to="/services" className="inline-flex items-center gap-1.5 text-[15px] font-medium text-blue"><ArrowLeft size={16} /> All services</Link>
            <h2 className="mt-6 text-[clamp(1.8rem,3.5vw,2.6rem)] font-semibold leading-tight tracking-[-0.03em]">About {s.name.toLowerCase()}</h2>
            <p className="lead mt-5">{s.body}</p>
            <p className="mt-6 rounded-2xl bg-off p-5 text-[14px] text-ink">Every mouth is different. Your dentist will examine you and talk through whether this treatment is right for you before anything begins.</p>
          </Reveal>
          <Reveal delay={0.1} className="glass-tint h-fit rounded-[28px] p-8">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-mint-deep">At a glance</h3>
            <ul className="mt-5 space-y-4">
              {s.points.map((p) => <li key={p} className="flex gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint"><Check size={14} strokeWidth={3} /></span>{p}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>
      <section id="book" className="section bg-off">
        <div className="container-x">
          <SectionHead center eyebrow="Appointment request" title="Ready to" accent="talk it through?" className="mb-10" />
          <div className="mx-auto max-w-4xl"><AppointmentForm key={s.slug} defaultService={s.name} /></div>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Related care" title="You might" accent="also like." className="mb-10" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((r, i) => <ServiceCard key={r.slug} s={r} i={i} />)}</div>
        </div>
      </section>
    </>
  )
}
