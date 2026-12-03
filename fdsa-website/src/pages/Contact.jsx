import { PageHero, SectionHead, Reveal, useTitle } from '../components/ui.jsx'
import AppointmentForm from '../components/AppointmentForm.jsx'
import ContactBlock from '../components/ContactBlock.jsx'
import { BIZ } from '../data.js'
import { Phone } from 'lucide-react'

export default function Contact() {
  useTitle('Contact & Appointments')
  return (
    <>
      <PageHero eyebrow="Contact" title="We'd love" accent="to see you." text={`${BIZ.address}. Call, get directions or request an appointment below.`} img="/img/waiting-room.jpg">
        <a href={BIZ.phoneHref} className="btn-dark"><Phone size={16} /> {BIZ.phone}</a>
        <a href={BIZ.directions} target="_blank" rel="noreferrer" className="btn-glass">Get directions</a>
      </PageHero>
      <section className="section pt-6"><div className="container-x"><ContactBlock /></div></section>
      <section id="appointment" className="section bg-off">
        <div className="container-x">
          <SectionHead center eyebrow="Appointment request" title="Request your" accent="visit." text="Tell us when suits you and our team will contact you to confirm." className="mb-10" />
          <Reveal className="mx-auto max-w-4xl"><AppointmentForm /></Reveal>
        </div>
      </section>
    </>
  )
}
