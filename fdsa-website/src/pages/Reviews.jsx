import { ArrowUpRight, Quote, PenLine } from 'lucide-react'
import { BIZ } from '../data.js'
import { PageHero, Reveal, useTitle } from '../components/ui.jsx'

export default function Reviews() {
  useTitle('Patient Reviews')
  return (
    <>
      <PageHero eyebrow="Patient reviews" title="Real patients," accent="real words." text="We only publish genuine, verified reviews. Read what patients say on Google, or share your own experience." img="/img/smile-portrait.jpg">
        <a href={BIZ.reviewsSearch} target="_blank" rel="noreferrer" className="btn-mint">Read reviews on Google <ArrowUpRight size={17} /></a>
        <a href={BIZ.reviewsSearch} target="_blank" rel="noreferrer" className="btn-glass"><PenLine size={16} /> Leave a review</a>
      </PageHero>
      <section className="section">
        <div className="container-x columns-1 gap-5 sm:columns-2 lg:columns-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Reveal key={i} delay={(i % 3) * 0.06} className="mb-5 break-inside-avoid">
              <div className="glass-strong rounded-[28px] p-7">
                <span className="placeholder-tag !static mb-5 inline-block">Verified review placeholder</span>
                <Quote size={26} className="text-mint-deep" />
                <p className="mt-4 text-ink/70">{i % 2 ? 'Paste a genuine patient review here, word-for-word, from Google or another verified source.' : 'Replace with a real review. Only use reviews the practice has permission to display, and keep the original wording.'}</p>
                <p className="mt-6 text-[14px] font-semibold text-ink/60">Patient name · Google</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
