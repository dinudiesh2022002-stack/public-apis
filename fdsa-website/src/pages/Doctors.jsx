import { Link } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import { DOCTORS } from '../data.js'
import { PageHero, Reveal, DoctorAvatar, Tilt, useTitle } from '../components/ui.jsx'

export default function Doctors() {
  useTitle('Meet Our Doctors')
  return (
    <>
      <PageHero eyebrow="Meet our doctors" title="The Zebrowskis," accent="your family dentists." text="Dr. Stan and Dr. Yuliya Zebrowski joined the practice in 2009 and took ownership in 2014." img="/img/clinic-equipment.jpg" />
      {DOCTORS.map((d, i) => (
        <section key={d.slug} id={d.slug} className={`section ${i % 2 ? 'bg-off' : ''}`}>
          <div className={`container-x grid items-center gap-12 lg:grid-cols-2 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
            <Reveal><Tilt max={5} className="glass-strong rounded-[36px] p-3"><DoctorAvatar name={d.name} className="aspect-[4/5] rounded-[28px]" /></Tilt></Reveal>
            <div>
              <Reveal><span className="eyebrow">{d.title} · {d.origin}</span></Reveal>
              <Reveal delay={0.05}><h2 className="h-section mt-4">{d.name}</h2></Reveal>
              <Reveal delay={0.1}><p className="lead mt-5">{d.summary}</p></Reveal>
              <ul className="mt-8 space-y-3">
                {d.points.map((p, j) => (
                  <Reveal as="li" key={p} delay={0.12 + j * 0.05} className="glass flex items-start gap-3 rounded-2xl p-4">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint"><Check size={14} strokeWidth={3} /></span><span className="text-[15px]">{p}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
      <section className="section text-center">
        <div className="container-x">
          <Reveal><h2 className="h-section">Meet them <span className="serif-i text-blue">in person.</span></h2></Reveal>
          <Reveal delay={0.1}><Link to="/contact#appointment" className="btn-mint mt-8">Request an Appointment <ArrowRight size={17} /></Link></Reveal>
        </div>
      </section>
    </>
  )
}
