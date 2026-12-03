import { lazy, Suspense } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SERVICES } from '../data.js'
import { ServiceCard, Reveal, useTitle } from '../components/ui.jsx'

const ImplantScene = lazy(() => import('../three/ImplantScene.jsx'))
const TABS = [['all', 'All services'], ['general', 'General'], ['cosmetic', 'Cosmetic']]

export default function Services() {
  useTitle('Dental Services')
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') || 'all'
  const list = SERVICES.filter((s) => cat === 'all' || s.cat === cat)
  return (
    <>
      <section className="relative overflow-hidden mesh-bg grain pt-32 md:pt-40">
        <div className="container-x relative grid items-center gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Reveal><span className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-mint-deep" />Our services</span></Reveal>
            <Reveal delay={0.05}><h1 className="h-display mt-5">Complete care, <span className="serif-i text-blue">beautifully done.</span></h1></Reveal>
            <Reveal delay={0.1}><p className="lead mt-6 max-w-xl">General, restorative and cosmetic dentistry for the whole family, all in one practice on Bandera Road.</p></Reveal>
          </div>
          <div className="relative h-[340px] md:h-[460px]"><Suspense fallback={null}><ImplantScene compact /></Suspense></div>
        </div>
      </section>
      <section className="section pt-10">
        <div className="container-x">
          <div role="tablist" aria-label="Filter services" className="glass-strong sticky top-24 z-20 mx-auto mb-12 flex w-fit gap-1 rounded-full p-1.5">
            {TABS.map(([k, l]) => (
              <button key={k} role="tab" aria-selected={cat === k} onClick={() => setParams(k === 'all' ? {} : { cat: k }, { replace: true })} className={`relative min-h-11 rounded-full px-5 text-[15px] font-medium transition-colors ${cat === k ? 'text-navy' : 'text-ink hover:text-navy'}`}>
                {cat === k && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-mint" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className="relative">{l}</span>
              </button>
            ))}
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}
          </div>
        </div>
      </section>
    </>
  )
}
