import { motion } from 'framer-motion'
import { Phone, HelpCircle, Wallet, Users } from 'lucide-react'
import { BIZ } from '../data.js'
import { PageHero, Reveal, SectionHead, useTitle } from '../components/ui.jsx'

export default function Club() {
  useTitle('FDSA Dental Savings Club')
  return (
    <>
      <PageHero eyebrow="Dental savings club" title="FDSA Dental" accent="Savings Club." text="The practice's in-house membership plan, an option for patients who want to plan their dental care." img="/img/smile-woman.jpg">
        <a href={BIZ.phoneHref} className="btn-mint"><Phone size={16} /> Ask about joining</a>
      </PageHero>
      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="mx-auto aspect-[1.586] w-full max-w-lg" style={{ perspective: 1200 }}>
              <motion.div animate={{ rotateY: [-10, 10, -10], rotateX: [4, -4, 4] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} className="relative h-full overflow-hidden rounded-[30px] bg-gradient-to-br from-navy via-[#1a4a6e] to-blue p-8 text-white shadow-[0_50px_90px_-30px_rgba(16,42,67,0.7)]" style={{ transformStyle: 'preserve-3d' }}>
                <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-mint/30 blur-2xl" />
                <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,.18)_45%,transparent_60%)]" />
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between"><img src="/favicon.svg" alt="" className="h-11 w-11 rounded-xl" /><span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-mint">Member</span></div>
                  <div><p className="text-[28px] font-semibold tracking-tight">Dental Savings Club</p><p className="text-[14px] text-white/70">Family Dentistry of San Antonio</p></div>
                </div>
              </motion.div>
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="How it works" title="Ask us for" accent="the details." text="Membership benefits, pricing and terms are set by the practice and can change. Our front desk can explain the current plan and whether it suits you or your family." />
            <p className="mt-6 rounded-2xl bg-amber-50 p-4 text-[14px] text-amber-800">Placeholder: add the club's official benefits and terms here once confirmed by the practice. No prices or benefits have been invented.</p>
          </div>
        </div>
      </section>
      <section className="section bg-off">
        <div className="container-x grid gap-5 md:grid-cols-3">
          {[[Wallet, 'Without insurance?', 'Ask whether the club is a good fit if you don’t have dental insurance.'], [Users, 'For families', 'Ask about membership options for more than one family member.'], [HelpCircle, 'Questions?', 'Call the office and our team will walk you through it.']].map(([I, t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="glass-strong rounded-[28px] p-8">
              <I size={28} className="text-mint-deep" /><h3 className="mt-5 text-[21px] font-semibold tracking-tight">{t}</h3><p className="mt-2 text-ink">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
