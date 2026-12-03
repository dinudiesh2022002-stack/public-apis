import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Award, HeartHandshake, Sparkles, Clock, Smile, ShieldCheck, ScanFace, FileText, Users, Quote, CalendarCheck, Phone, MessageSquareText } from 'lucide-react'
import { BIZ, SERVICES, DOCTORS, HISTORY, PATIENT_RESOURCES } from '../data.js'
import { Reveal, SectionHead, ServiceCard, Parallax, Tilt, DoctorAvatar, useTitle } from '../components/ui.jsx'
import AppointmentForm from '../components/AppointmentForm.jsx'
import ContactBlock from '../components/ContactBlock.jsx'
import { openStatus } from '../lib/hours.js'

const ImplantScene = lazy(() => import('../three/ImplantScene.jsx'))
const ease = [0.22, 1, 0.36, 1]

function Hero() {
  const status = openStatus()
  const words = ['Your', 'Smile', 'Deserves']
  return (
    <section className="relative overflow-hidden mesh-bg grain pt-28 md:pt-36">
      <div className="pointer-events-none absolute -right-40 top-20 h-[36rem] w-[36rem] rounded-full bg-mint/30 blur-3xl" />
      <div className="container-x relative grid items-center gap-6 lg:min-h-[calc(100svh-9rem)] lg:grid-cols-[1.05fr_1fr]">
        <div className="relative z-10 pt-6 lg:pt-0">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8, ease }} className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-navy">
            <span className="h-2 w-2 rounded-full bg-mint-deep" /> Caring for San Antonio families since 1981
          </motion.span>
          <h1 className="h-display mt-6">
            {words.map((w, i) => (
              <motion.span key={w} className="mr-[0.22em] inline-block" initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 1.15 + i * 0.08, duration: 1, ease }}>{w}</motion.span>
            ))}
            <motion.span className="serif-i block text-blue" initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 1.4, duration: 1, ease }}>Exceptional Care.</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.55, duration: 0.9, ease }} className="lead mt-6 max-w-[34rem]">
            Personalized family and cosmetic dentistry in San Antonio, focused on comfort, quality, and healthier smiles.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.65, duration: 0.9, ease }} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact#appointment" className="btn-mint !min-h-14 !px-7 text-[16px]">Request an Appointment <ArrowRight size={18} /></Link>
            <Link to="/services" className="btn-glass !min-h-14 !px-7 text-[16px]">Explore Our Services</Link>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1 }} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] text-ink">
            <span className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${status.open ? 'bg-mint-deep animate-pulse' : 'bg-ink/40'}`} />{status.label}</span>
            <a href={BIZ.phoneHref} className="flex items-center gap-2 hover:text-navy"><Phone size={15} /> {BIZ.phone}</a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1, duration: 1.4, ease }} className="relative h-[420px] sm:h-[520px] lg:h-[680px]">
          <div className="absolute inset-0 lg:-inset-x-24">
            <Suspense fallback={<div className="absolute inset-0 flex items-center justify-center"><div className="h-48 w-48 rounded-full bg-gradient-to-br from-white to-sky blur-sm" /></div>}>
              <ImplantScene />
            </Suspense>
          </div>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.9, duration: 1, ease }} className="glass float absolute bottom-6 left-0 flex items-center gap-3 rounded-[22px] p-2.5 pr-5 sm:bottom-16">
            <img src="/img/smile-hero.jpg" alt="" className="h-14 w-14 rounded-2xl object-cover" />
            <div><p className="text-[13px] font-semibold">Family & cosmetic care</p><p className="text-[12px] text-ink">One practice, every smile</p></div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.05, duration: 1, ease }} className="glass absolute right-0 top-6 rounded-[22px] px-4 py-3 sm:top-20" style={{ animation: 'float 7s ease-in-out infinite' }}>
            <p className="flex items-center gap-2 text-[13px] font-semibold"><Award size={16} className="text-mint-deep" /> Invisalign certified</p>
            <p className="text-[12px] text-ink">Dr. Stan O. Zebrowski</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function Marquee() {
  const items = SERVICES.map((s) => s.name)
  return (
    <div className="relative overflow-hidden border-y border-mist bg-white py-5" aria-hidden="true">
      <div className="marquee flex w-max gap-10 whitespace-nowrap">
        {[...items, ...items].map((n, i) => (
          <span key={i} className="flex items-center gap-10 text-[clamp(1.1rem,2vw,1.5rem)] font-medium tracking-tight text-navy/70">{n}<Sparkles size={16} className="text-mint-deep" /></span>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <section className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <Reveal><Parallax src="/img/clinic-room.jpg" alt="Bright, modern dental treatment room" className="aspect-[4/5] rounded-[36px] shadow-2xl shadow-navy/10" /></Reveal>
          <Reveal delay={0.2} className="glass absolute -bottom-6 right-4 max-w-[15rem] rounded-[24px] p-5 sm:-right-6">
            <p className="text-[44px] font-semibold leading-none tracking-tight">1981</p>
            <p className="mt-2 text-[14px] text-ink">The year our Bandera Road office first opened its doors.</p>
          </Reveal>
        </div>
        <div>
          <SectionHead eyebrow="About our practice" title="A family practice," accent="built on trust." text="Family Dentistry of San Antonio has cared for smiles on Bandera Road for more than four decades. Today the practice is owned and led by Dr. Stan and Dr. Yuliya Zebrowski, who bring general, cosmetic and restorative care together under one roof." />
          <Reveal delay={0.15} className="mt-8 grid gap-3 sm:grid-cols-2">
            {[['General dentistry', 'Checkups, cleanings, fillings & implants'], ['Cosmetic dentistry', 'Whitening, Invisalign & smile makeovers']].map(([t, d]) => (
              <div key={t} className="rounded-[22px] border border-mist bg-off p-5">
                <p className="font-semibold">{t}</p><p className="mt-1 text-[14px] text-ink">{d}</p>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.2}><Link to="/about" className="btn-dark mt-8">Our story <ArrowRight size={17} /></Link></Reveal>
        </div>
      </div>
    </section>
  )
}

const WHY = [
  { icon: HeartHandshake, title: 'Family owned & led', text: 'Owned by the Zebrowski family since 2014. You see doctors who know your history.' },
  { icon: Award, title: 'Invisalign certified', text: 'Dr. Stan is Invisalign certified and a member of the American Academy of Clear Aligners.' },
  { icon: Smile, title: 'Comfort first', text: 'Sedation options are available for patients who feel anxious about dental visits.' },
  { icon: Sparkles, title: 'Cosmetic focus', text: 'Dr. Yuliya has special interests in cosmetic dentistry and removable prosthodontics.' },
  { icon: Clock, title: 'Early & evening hours', text: 'Appointments from 7:30 AM some days, and until 7:00 PM on Mondays.' },
  { icon: ShieldCheck, title: 'Everything in one place', text: 'From children’s checkups to implants and smile makeovers.' },
]

function Why() {
  return (
    <section className="section relative overflow-hidden bg-off">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-sky blur-3xl" />
      <div className="container-x relative">
        <SectionHead center eyebrow="Why choose us" title="Care that feels" accent="personal." text="The things our patients value most, all based on how the practice actually works." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map(({ icon: I, title, text }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.07} className="h-full">
              <Tilt className="glass-strong group h-full rounded-[28px] p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-mint to-sky text-navy shadow-[inset_0_1px_0_rgba(255,255,255,.8)] transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"><I size={22} /></div>
                <h3 className="mt-6 text-[20px] font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink">{text}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceRow({ cat, eyebrow, title, accent, text }) {
  const list = SERVICES.filter((s) => s.cat === cat).slice(0, 6)
  return (
    <section className="section" id={cat}>
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead eyebrow={eyebrow} title={title} accent={accent} text={text} />
          <Reveal><Link to={`/services?cat=${cat}`} className="btn-glass shrink-0">View all <ArrowUpRight size={17} /></Link></Reveal>
        </div>
        {/* phones: swipeable row; larger screens: grid */}
        <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {list.map((s, i) => <div key={s.slug} className="w-[82%] shrink-0 snap-center sm:w-auto"><ServiceCard s={s} i={i} /></div>)}
        </div>
      </div>
    </section>
  )
}

function AllServices() {
  return (
    <section className="section bg-navy text-white relative overflow-hidden">
      <div className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-blue/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-10 h-[26rem] w-[26rem] rounded-full bg-mint/20 blur-3xl" />
      <div className="container-x relative">
        <Reveal><span className="eyebrow !text-mint"><span className="h-1.5 w-1.5 rounded-full bg-mint" />All dental services</span></Reveal>
        <Reveal delay={0.05}><h2 className="h-section mt-4 max-w-3xl">Sixteen treatments. <span className="serif-i text-mint">One trusted team.</span></h2></Reveal>
        <div className="mt-12 grid gap-x-10 md:grid-cols-2">
          {['general', 'cosmetic'].map((cat) => (
            <div key={cat}>
              <p className="mb-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-white/50">{cat === 'general' ? 'General dentistry' : 'Cosmetic dentistry'}</p>
              <ul>
                {SERVICES.filter((s) => s.cat === cat).map((s, i) => (
                  <Reveal as="li" key={s.slug} delay={i * 0.03}>
                    <Link to={`/services/${s.slug}`} className="group flex min-h-14 items-center justify-between border-b border-white/10 text-[18px] tracking-tight transition-colors hover:text-mint">
                      {s.name}<ArrowUpRight size={18} className="opacity-40 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                    </Link>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Doctors() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHead center eyebrow="Meet our doctors" title="Two dentists." accent="One family." text="Dr. Stan and Dr. Yuliya Zebrowski joined the practice in 2009 and have led it as owners since 2014." />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {DOCTORS.map((d, i) => (
            <Reveal key={d.slug} delay={i * 0.1} className="h-full">
              <Tilt max={5} className="glass-strong group h-full overflow-hidden rounded-[32px] p-2.5">
                <DoctorAvatar name={d.name} className="aspect-[5/4] rounded-[24px]" />
                <div className="p-5 md:p-7">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-mint-deep">{d.title}</p>
                  <h3 className="mt-1 text-[28px] font-semibold tracking-tight">{d.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink">{d.summary}</p>
                  <Link to={`/doctors#${d.slug}`} className="mt-5 inline-flex items-center gap-1.5 font-medium text-blue">Full biography <ArrowUpRight size={17} /></Link>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function History() {
  return (
    <section className="section relative overflow-hidden bg-off">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead eyebrow="Our practice history" title="Four decades" accent="on Bandera Road." />
          <Reveal delay={0.15}><Parallax src="/img/waiting-room.jpg" alt="Calm, modern waiting area" className="mt-8 hidden aspect-[4/3] rounded-[28px] lg:block" strength={30} /></Reveal>
        </div>
        <ol className="relative border-l border-mint/60 pl-8 md:pl-12">
          {HISTORY.map((h, i) => (
            <Reveal as="li" key={h.year} delay={i * 0.08} className="relative pb-14 last:pb-0">
              <span className="absolute -left-[41px] top-2 flex h-4 w-4 items-center justify-center rounded-full bg-white ring-4 ring-mint md:-left-[57px]" />
              <p className="text-[clamp(3rem,8vw,5.5rem)] font-semibold leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1.5px_var(--color-blue)]">{h.year}</p>
              <h3 className="mt-3 text-[22px] font-semibold tracking-tight">{h.title}</h3>
              <p className="mt-2 max-w-lg text-[16px] leading-relaxed text-ink">{h.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ReviewsTeaser() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHead center eyebrow="Patient reviews" title="Kind words from" accent="our patients." text="We only show reviews from verified sources. These spots are ready for genuine Google reviews." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="glass-strong relative h-full rounded-[28px] p-7">
                <span className="placeholder-tag !static mb-5 inline-block">Verified review placeholder</span>
                <Quote size={28} className="text-mint-deep" />
                <p className="mt-4 text-[16px] leading-relaxed text-ink/70">Replace this card with a real patient review from Google, quoted word-for-word with the patient's permission.</p>
                <p className="mt-6 text-[14px] font-semibold text-ink/60">Patient name · Source</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center"><a href={BIZ.reviewsSearch} target="_blank" rel="noreferrer" className="btn-glass">Read our reviews on Google <ArrowUpRight size={17} /></a></Reveal>
      </div>
    </section>
  )
}

function Screening() {
  return (
    <section className="section pt-0">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-sky via-white to-mint-soft p-8 md:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-mint/50 blur-3xl" />
            <div className="relative grid items-center gap-10 lg:grid-cols-2">
              <div>
                <span className="eyebrow"><ScanFace size={15} /> Virtual dental screening</span>
                <h2 className="h-section mt-4">Start from <span className="serif-i text-blue">your sofa.</span></h2>
                <p className="lead mt-5 max-w-lg">Not sure what you need? Tell us about your concern with a virtual screening and our team will help you plan the right in-office visit.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/patients#virtual-screening" className="btn-dark">How it works <ArrowRight size={17} /></Link>
                  <a href={BIZ.phoneHref} className="btn-glass"><Phone size={16} /> Ask our team</a>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[['01', 'Share', 'Tell us your concern'], ['02', 'Review', 'Our team takes a look'], ['03', 'Visit', 'Plan your appointment']].map(([n, t, d], i) => (
                  <motion.div key={n} whileHover={{ y: -8 }} className="glass rounded-[24px] p-4 md:p-5" style={{ marginTop: i * 24 }}>
                    <p className="text-[13px] font-semibold text-mint-deep">{n}</p>
                    <p className="mt-6 text-[18px] font-semibold tracking-tight">{t}</p>
                    <p className="mt-1 text-[13px] text-ink">{d}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Resources() {
  const icons = [Users, FileText, ShieldCheck, FileText, CalendarCheck, ScanFace]
  return (
    <section className="section bg-off">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead eyebrow="New patient resources" title="Everything ready" accent="before you arrive." />
          <Reveal><Link to="/patients" className="btn-glass shrink-0">Patient center <ArrowUpRight size={17} /></Link></Reveal>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PATIENT_RESOURCES.map((r, i) => {
            const I = icons[i]
            return (
              <Reveal key={r.title} delay={(i % 3) * 0.06}>
                <Link to="/patients" className="glass-strong group flex h-full items-start gap-4 rounded-[24px] p-6 transition-transform duration-500 hover:-translate-y-1">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue shadow-sm"><I size={20} /></span>
                  <span><span className="block text-[17px] font-semibold tracking-tight">{r.title}</span><span className="mt-1 block text-[14px] text-ink">{r.text}</span></span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ClubTeaser() {
  return (
    <section className="section">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <div className="relative mx-auto aspect-[1.586] w-full max-w-md" style={{ perspective: 1200 }}>
            <motion.div whileHover={{ rotateY: -12, rotateX: 6 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }} className="absolute inset-0 overflow-hidden rounded-[28px] bg-gradient-to-br from-navy via-[#1a4a6e] to-blue p-7 text-white shadow-[0_40px_80px_-30px_rgba(16,42,67,0.7)]" style={{ transformStyle: 'preserve-3d' }}>
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-mint/30 blur-2xl" />
              <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,.18)_45%,transparent_60%)]" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center justify-between"><img src="/favicon.svg" alt="" className="h-10 w-10 rounded-xl" /><span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-mint">Member</span></div>
                <div>
                  <p className="text-[24px] font-semibold tracking-tight">FDSA Dental Savings Club</p>
                  <p className="mt-1 text-[13px] text-white/70">Family Dentistry of San Antonio</p>
                </div>
              </div>
            </motion.div>
          </div>
        </Reveal>
        <div className="order-1 lg:order-2">
          <SectionHead eyebrow="Dental savings club" title="Care without insurance," accent="made simpler." text="The FDSA Dental Savings Club is the practice's in-house membership plan for patients. Ask our team about current membership details and what's included." />
          <Reveal delay={0.15}><Link to="/savings-club" className="btn-mint mt-8">Learn about the club <ArrowRight size={17} /></Link></Reveal>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  useTitle('')
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Why />
      <ServiceRow cat="general" eyebrow="General dentistry" title="Healthy smiles," accent="for life." text="Preventive and restorative care for every age, from a child's first checkup to dental implants." />
      <ServiceRow cat="cosmetic" eyebrow="Cosmetic dentistry" title="Confidence," accent="refined." text="Whitening, clear aligners and smile makeovers, planned around the smile you want." />
      <AllServices />
      <Doctors />
      <History />
      <ReviewsTeaser />
      <Screening />
      <Resources />
      <ClubTeaser />
      <section id="appointment" className="section bg-off relative overflow-hidden">
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-mint/30 blur-3xl" />
        <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHead eyebrow="Appointment request" title="Let's find" accent="your time." text="Send a request and our team will contact you to confirm. For anything urgent, please call the office." />
            <Reveal delay={0.15} className="mt-8 space-y-3">
              <a href={BIZ.phoneHref} className="flex items-center gap-3 text-[17px] font-medium"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm"><Phone size={18} /></span>{BIZ.phone}</a>
              <p className="flex items-center gap-3 text-[15px] text-ink"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm"><MessageSquareText size={18} /></span>Mon to Fri · closed weekends</p>
            </Reveal>
          </div>
          <Reveal delay={0.1}><AppointmentForm /></Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Contact & location" title="Visit us on" accent="Bandera Road." className="mb-12" />
          <ContactBlock />
        </div>
      </section>
    </>
  )
}
