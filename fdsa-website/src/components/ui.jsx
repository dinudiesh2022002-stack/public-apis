import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M className={className} initial={{ opacity: 0, y, filter: 'blur(6px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, delay, ease }}>
      {children}
    </M>
  )
}

// 3D tilt on pointer devices; flat on touch.
export function Tilt({ children, className = '', max = 8 }) {
  const ref = useRef(null)
  const x = useMotionValue(0.5), y = useMotionValue(0.5)
  const rx = useSpring(useTransform(y, [0, 1], [max, -max]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(x, [0, 1], [-max, max]), { stiffness: 200, damping: 20 })
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width); y.set((e.clientY - r.top) / r.height)
  }
  const reset = () => { x.set(0.5); y.set(0.5) }
  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={reset} style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className={className}>
        {children}
      </motion.div>
    </div>
  )
}

export function Parallax({ src, alt, className = '', strength = 60, pos = 'center' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength])
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img src={src} alt={alt} loading="lazy" decoding="async" style={{ y, scale: 1.18, objectPosition: pos }} className="absolute inset-0 h-full w-full object-cover" />
    </div>
  )
}

export function SectionHead({ eyebrow, title, accent, text, center = false, className = '' }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && <Reveal><span className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-mint-deep" />{eyebrow}</span></Reveal>}
      <Reveal delay={0.05}><h2 className="h-section mt-4">{title} {accent && <span className="serif-i text-blue">{accent}</span>}</h2></Reveal>
      {text && <Reveal delay={0.1}><p className="lead mt-5">{text}</p></Reveal>}
    </div>
  )
}

export function PageHero({ eyebrow, title, accent, text, img, children }) {
  return (
    <section className="relative overflow-hidden mesh-bg grain pt-32 md:pt-44 pb-16 md:pb-24">
      <div className="container-x relative grid items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Reveal><span className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-mint-deep" />{eyebrow}</span></Reveal>
          <Reveal delay={0.05}><h1 className="h-display mt-5">{title} {accent && <span className="serif-i text-blue">{accent}</span>}</h1></Reveal>
          {text && <Reveal delay={0.1}><p className="lead mt-6 max-w-xl">{text}</p></Reveal>}
          {children && <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-3">{children}</Reveal>}
        </div>
        {img && (
          <Reveal delay={0.15}>
            <Parallax src={img} alt="" className="aspect-[4/3] rounded-[32px] shadow-2xl shadow-navy/10" strength={30} />
          </Reveal>
        )}
      </div>
    </section>
  )
}

export function ServiceCard({ s, i = 0 }) {
  return (
    <Reveal delay={(i % 3) * 0.06} className="h-full">
      <Tilt className="group glass-strong relative flex h-full flex-col overflow-hidden rounded-[28px] p-2.5 transition-shadow duration-500 hover:shadow-[0_30px_60px_-20px_rgba(16,42,67,0.28)]">
        <div className="relative aspect-[16/11] overflow-hidden rounded-[20px]">
          <img src={`/img/${s.img}.jpg`} alt={s.name} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent" />
          <span className="absolute left-3 bottom-3 rounded-full glass px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy">{s.cat === 'general' ? 'General' : 'Cosmetic'}</span>
        </div>
        <div className="flex flex-1 flex-col px-3 pb-3 pt-5" style={{ transform: 'translateZ(30px)' }}>
          <h3 className="text-[21px] font-semibold tracking-tight">{s.name}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink">{s.short}</p>
          <Link to={`/services/${s.slug}`} className="mt-auto pt-5 inline-flex items-center gap-1.5 text-[15px] font-medium text-blue" aria-label={`Learn more about ${s.name}`}>
            Learn more <ArrowUpRight size={17} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </Tilt>
    </Reveal>
  )
}

export function DoctorAvatar({ name, className = '' }) {
  const initials = name.replace('Dr. ', '').split(' ').filter((w) => !w.endsWith('.')).map((w) => w[0]).join('')
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-sky via-white to-mint-soft ${className}`}>
      <span className="placeholder-tag">Photo placeholder · replace</span>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="float glass-strong flex h-32 w-32 items-center justify-center rounded-full text-4xl font-semibold tracking-tight text-navy">{initials}</div>
      </div>
      <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-mint/40 blur-3xl" />
    </div>
  )
}

export function useTitle(t) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  if (typeof document !== 'undefined') document.title = t ? `${t} | Family Dentistry of San Antonio` : 'Family Dentistry of San Antonio | Family & Cosmetic Dentist on Bandera Rd'
}
