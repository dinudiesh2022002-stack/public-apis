import Image from "next/image";
import { highlights, business } from "@/lib/site";
import { Reveal, ImageReveal } from "@/components/ui/Reveal";

export function WhyChooseUs() {
  return (
    <section id="why-brident" aria-labelledby="why-heading" className="relative overflow-hidden bg-mist py-24 sm:py-28 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-powder/25 blur-3xl" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Images */}
        <div className="relative lg:col-span-6">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow">Why Brident</p>
              <h2 id="why-heading" className="mt-5 max-w-lg text-[2.4rem] font-medium leading-[1.06] sm:text-[3.1rem]">
                Dental Care That Puts Your Family First
              </h2>
            </Reveal>
            <div className="relative isolate mt-10">
              <div aria-hidden className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-[1.75rem] bg-peach/40" />
              <ImageReveal>
              <div className="relative aspect-[16/11] overflow-hidden rounded-[1.75rem]">
                <Image
                  src="/images/family.webp"
                  alt="A mother, father and young son smiling together on a sofa at home"
                  fill
                  sizes="(min-width: 1024px) 45vw, 92vw"
                  className="object-cover object-[50%_40%]"
                />
              </div>
              </ImageReveal>
            </div>
          </div>
        </div>

        {/* Verified features — set as an editorial list, not cards */}
        <div className="lg:col-span-6 lg:pl-6 lg:pt-36">
          <Reveal>
          <ol className="divide-y divide-powder/40 border-y border-powder/40">
            {highlights.map((h, i) => (
              <li key={h.title} className="group grid grid-cols-[3.25rem_1fr] gap-4 py-7 sm:grid-cols-[4.5rem_1fr] sm:py-8">
                  <span className="font-serif text-[1.9rem] leading-none text-powder-deep/70 transition-colors duration-300 group-hover:text-peach-deep sm:text-[2.3rem]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-sans text-[1.15rem] font-semibold tracking-normal text-navy sm:text-[1.2rem]">{h.title}</h3>
                    <p className="mt-2 max-w-md leading-[1.7] text-navy/75">{h.body}</p>
                  </div>
                </li>
            ))}
          </ol>
          </Reveal>
          <p className="mt-6 text-[0.85rem] leading-relaxed text-muted">
            Coverage varies by plan. Please call{" "}
            <a href={business.phone.href} className="font-medium text-navy underline decoration-peach-deep/60 underline-offset-4 hover:decoration-peach-deep">
              {business.phone.display}
            </a>{" "}
            to confirm your insurance or payment options before your visit.
          </p>
        </div>
      </div>
    </section>
  );
}
