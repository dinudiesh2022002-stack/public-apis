import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { HISTORY } from '../data.js'
import { PageHero, Reveal, SectionHead, Parallax, useTitle } from '../components/ui.jsx'

const VALUES = [
  ['Comfort', 'Unhurried visits, clear explanations and sedation options for anxious patients.'],
  ['Quality', 'Doctors who keep learning, from clear aligners to soft tissue lasers.'],
  ['Family', 'Care for every age, from a family that has led this practice since 2014.'],
]

export default function About() {
  useTitle('About Our Practice')
  return (
    <>
      <PageHero eyebrow="About our practice" title="Rooted in San Antonio" accent="since 1981." text="What began as Dr. Jerrold Jolly's Bandera Road office is now a family-owned practice led by Dr. Stan and Dr. Yuliya Zebrowski." img="/img/clinic-room.jpg">
        <Link to="/contact#appointment" className="btn-mint">Request an Appointment <ArrowRight size={17} /></Link>
        <Link to="/doctors" className="btn-glass">Meet the doctors</Link>
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-5 md:grid-cols-3">
          {VALUES.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="glass-strong rounded-[28px] p-8">
              <p className="text-[13px] font-semibold text-mint-deep">0{i + 1}</p>
              <h2 className="mt-6 text-[28px] font-semibold tracking-tight">{t}</h2>
              <p className="mt-3 text-ink">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section bg-off">
        <div className="container-x">
          <SectionHead center eyebrow="Our practice history" title="A practice that" accent="grew with its community." />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {HISTORY.map((h, i) => (
              <Reveal key={h.year} delay={i * 0.1} className="relative">
                <div className="glass-strong h-full rounded-[32px] p-8">
                  <p className="text-[64px] font-semibold leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1.5px_var(--color-blue)]">{h.year}</p>
                  <h3 className="mt-6 text-[22px] font-semibold tracking-tight">{h.title}</h3>
                  <p className="mt-2 text-ink">{h.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal><Parallax src="/img/consult.jpg" alt="Dentist talking with a patient" className="aspect-[4/3] rounded-[32px]" /></Reveal>
          <div>
            <SectionHead eyebrow="Our approach" title="We listen" accent="first." text="Every visit starts with a conversation about your goals and concerns. We explain what we see, walk you through your options and help you choose the care that fits you and your family." />
            <Reveal delay={0.15}><Link to="/services" className="btn-dark mt-8">Explore our services <ArrowRight size={17} /></Link></Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
