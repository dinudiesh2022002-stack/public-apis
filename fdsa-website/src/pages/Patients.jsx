import { Link } from 'react-router-dom'
import { FileText, ShieldCheck, Users, CalendarX, ScanFace, ClipboardCheck, Phone, ArrowRight } from 'lucide-react'
import { BIZ } from '../data.js'
import { PageHero, Reveal, SectionHead, useTitle } from '../components/ui.jsx'

const FORMS = [
  { icon: Users, title: 'New Patient Registration', text: 'Your contact details and basic information, completed before your first visit.' },
  { icon: FileText, title: 'Patient Forms', text: 'The standard paperwork we need on file for every patient.' },
  { icon: ClipboardCheck, title: 'Consent for Services', text: 'Review and sign consent for the dental care you will receive.' },
  { icon: ShieldCheck, title: 'HIPAA Form', text: 'How we protect, use and share your health information.' },
]

export default function Patients() {
  useTitle('New Patients & Forms')
  return (
    <>
      <PageHero eyebrow="New patient resources" title="Welcome to" accent="the family." text="Everything you need before your first visit: forms, policies and a virtual screening option." img="/img/waiting-room.jpg">
        <Link to="/contact#appointment" className="btn-mint">Request an Appointment</Link>
        <a href={BIZ.phoneHref} className="btn-glass"><Phone size={16} /> {BIZ.phone}</a>
      </PageHero>

      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Patient forms" title="Paperwork," accent="done early." text="Completing forms before you arrive means more time with your dentist. Ask our front desk for the current versions." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {FORMS.map(({ icon: I, title, text }, i) => (
              <Reveal key={title} delay={(i % 2) * 0.08} className="glass-strong relative flex flex-col rounded-[28px] p-7">
                <span className="placeholder-tag !left-auto !right-4">Link to real form</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky text-blue"><I size={22} /></span>
                <h3 className="mt-5 text-[21px] font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-ink">{text}</p>
                <a href={BIZ.phoneHref} className="mt-5 inline-flex items-center gap-1.5 font-medium text-blue">Request this form <ArrowRight size={16} /></a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="virtual-screening" className="section bg-off">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Virtual dental screening" title="A first look," accent="from anywhere." text="Share your concern with our team remotely. We'll review it and help you decide on the right next step, whether that's a routine visit or a specific consultation." />
            <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-3">
              <a href={BIZ.phoneHref} className="btn-dark"><Phone size={16} /> Ask about a screening</a>
            </Reveal>
            <p className="mt-4 text-[13px] text-ink/70">A virtual screening does not replace an in-person exam.</p>
          </div>
          <Reveal delay={0.1} className="glass-strong rounded-[32px] p-8">
            <ScanFace size={36} className="text-mint-deep" />
            <ol className="mt-6 space-y-5">
              {['Contact the office to start a screening', 'Share your concern and any photos requested', 'Our team reviews and suggests next steps', 'Book the in-office visit that fits'].map((t, i) => (
                <li key={t} className="flex items-center gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint font-semibold">{i + 1}</span><span className="text-[16px]">{t}</span></li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section id="missed-appointments" className="section">
        <div className="container-x">
          <Reveal className="glass-tint mx-auto max-w-3xl rounded-[32px] p-8 md:p-12">
            <CalendarX size={32} className="text-blue" />
            <h2 className="mt-5 text-[28px] font-semibold tracking-tight">Missed Appointment Policy</h2>
            <p className="mt-3 text-ink">If you can't make your appointment, please call us as early as possible so we can offer the time to another patient. Ask our front desk for the full policy.</p>
            <p className="mt-4 text-[13px] text-amber-800">Placeholder summary: replace with the practice's exact policy wording.</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
