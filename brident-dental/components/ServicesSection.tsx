import Image from "next/image";
import { ArrowUpRight, Phone } from "lucide-react";
import { business, services, type Service } from "@/lib/site";
import { ServiceGlyph } from "@/components/icons/ServiceIcons";
import { Reveal, ImageReveal } from "@/components/ui/Reveal";

const get = (slug: string) => services.find((s) => s.slug === slug) as Service;

function LearnMore({ s, light = false }: { s: Service; light?: boolean }) {
  return (
    <a
      href={business.locationPage}
      target="_blank"
      rel="noopener noreferrer"
      className={`group mt-6 inline-flex items-center gap-2 text-[0.95rem] font-medium ${light ? "text-white" : "text-navy"}`}
    >
      <span className={`border-b pb-0.5 transition-colors ${light ? "border-white/40 group-hover:border-white" : "border-peach-deep/60 group-hover:border-peach-deep"}`}>
        Learn more<span className="sr-only"> about {s.title} (opens the official Brident site)</span>
      </span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    </a>
  );
}

function Tags({ items, tone = "navy" }: { items: string[]; tone?: "navy" | "light" }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Includes">
      {items.map((d) => (
        <li
          key={d}
          className={`rounded-full px-3 py-1 text-[0.8rem] ${tone === "light" ? "bg-white/15 text-white" : "bg-white text-navy/80 ring-1 ring-line"}`}
        >
          {d}
        </li>
      ))}
    </ul>
  );
}

export function ServicesSection() {
  const general = get("general-dentistry");
  const ortho = get("orthodontics");
  const implants = get("dental-implants");
  const cosmetic = get("cosmetic-dentistry");
  const pediatric = get("pediatric-dentistry");
  const emergency = get("emergency-dental-care");

  return (
    <section id="services" aria-labelledby="services-heading" className="relative bg-white py-24 sm:py-28 lg:py-32">
      <div className="container-x">
        {/* Section intro */}
        <Reveal className="grid gap-6 border-b border-line pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">Our Services</p>
            <h2 id="services-heading" className="mt-5 text-[2.4rem] font-medium leading-[1.06] sm:text-[3.2rem]">
              Complete Dental Care
              <br className="hidden sm:block" /> for Every Smile
            </h2>
          </div>
          <p className="max-w-md text-[1.05rem] leading-[1.75] text-navy/75 lg:col-span-5 lg:justify-self-end">
            Explore dental services designed to support your family&rsquo;s oral health — from cleanings and
            fillings to root canals, crowns, extractions and oral surgery.
          </p>
        </Reveal>

        {/* Row 1 — a wide feature and an image-led panel */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:gap-6">
          <Reveal id={general.slug} className="scroll-mt-32 lg:col-span-7">
            <article className="grid h-full overflow-hidden rounded-[1.75rem] bg-mist sm:grid-cols-2">
              <div className="relative min-h-[18rem] sm:min-h-full">
                <Image src={general.image} alt={general.imageAlt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className="object-cover" />
              </div>
              <div className="flex flex-col justify-between p-7 sm:p-9">
                <div>
                  <span className="text-[0.78rem] font-medium uppercase tracking-[0.2em] text-powder-deep">01</span>
                  <h3 className="mt-4 text-[1.9rem] font-medium leading-tight">{general.title}</h3>
                  <p className="mt-4 leading-[1.7] text-navy/75">{general.summary}</p>
                  <Tags items={general.details} />
                </div>
                <LearnMore s={general} />
              </div>
            </article>
          </Reveal>

          <Reveal id={ortho.slug} className="scroll-mt-32 lg:col-span-5" delay={0.1}>
            <article className="group relative isolate flex h-full min-h-[26rem] flex-col justify-end overflow-hidden rounded-[1.75rem] p-7 text-white sm:p-9">
              <Image
                src={ortho.image}
                alt={ortho.imageAlt}
                fill
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="-z-10 object-cover object-[50%_35%] transition-transform duration-[1.6s] ease-[var(--ease-soft)] group-hover:scale-[1.04]"
              />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/90 via-navy/45 to-navy/5" />
              <span className="text-[0.78rem] font-medium uppercase tracking-[0.2em] text-powder-soft">02</span>
              <h3 className="mt-3 text-[1.9rem] font-medium leading-tight text-white">{ortho.title}</h3>
              <p className="mt-3 max-w-sm leading-[1.7] text-white/85">{ortho.summary}</p>
              <LearnMore s={ortho} light />
            </article>
          </Reveal>
        </div>

        {/* Row 2 — three different rhythms */}
        <div className="mt-5 grid gap-5 md:grid-cols-3 lg:mt-6 lg:gap-6">
          <Reveal id={implants.slug} className="scroll-mt-32">
            <article className="flex h-full flex-col rounded-[1.75rem] bg-peach-soft p-7 sm:p-8">
              <div className="flex items-start justify-between">
                <ServiceGlyph name={implants.icon} className="h-10 w-10 text-navy" />
                <span className="text-[0.78rem] font-medium uppercase tracking-[0.2em] text-peach-deep">03</span>
              </div>
              <h3 className="mt-8 text-[1.6rem] font-medium leading-tight">{implants.title}</h3>
              <p className="mt-3 leading-[1.7] text-navy/75">{implants.summary}</p>
              <div className="relative mt-7 aspect-[16/10] overflow-hidden rounded-2xl">
                <Image src={implants.image} alt={implants.imageAlt} fill sizes="(min-width: 768px) 30vw, 92vw" className="object-cover object-[50%_60%]" />
              </div>
              <div className="mt-auto">
                <LearnMore s={implants} />
              </div>
            </article>
          </Reveal>

          <Reveal id={cosmetic.slug} className="scroll-mt-32" delay={0.08}>
            <article className="flex h-full flex-col">
              <ImageReveal className="relative aspect-[4/3.6] overflow-hidden rounded-[1.75rem] md:aspect-[4/4.2]">
                <Image src={cosmetic.image} alt={cosmetic.imageAlt} fill sizes="(min-width: 768px) 30vw, 92vw" className="object-cover object-[50%_25%]" />
              </ImageReveal>
              <div className="px-1 pt-6">
                <div className="flex items-center gap-3">
                  <span className="text-[0.78rem] font-medium uppercase tracking-[0.2em] text-powder-deep">04</span>
                  <span className="h-px flex-1 bg-line" aria-hidden />
                </div>
                <h3 className="mt-4 text-[1.6rem] font-medium leading-tight">{cosmetic.title}</h3>
                <p className="mt-3 leading-[1.7] text-navy/75">{cosmetic.summary}</p>
                <LearnMore s={cosmetic} />
              </div>
            </article>
          </Reveal>

          <Reveal id={pediatric.slug} className="scroll-mt-32" delay={0.16}>
            <article className="flex h-full flex-col rounded-[1.75rem] bg-lavender p-7 sm:p-8">
              <div className="relative mx-auto aspect-square w-[68%] overflow-hidden rounded-full ring-8 ring-white/70">
                <Image src={pediatric.image} alt={pediatric.imageAlt} fill sizes="(min-width: 768px) 20vw, 60vw" className="object-cover object-[62%_50%]" />
              </div>
              <span className="mt-7 text-[0.78rem] font-medium uppercase tracking-[0.2em] text-powder-deep">05</span>
              <h3 className="mt-3 text-[1.6rem] font-medium leading-tight">{pediatric.title}</h3>
              <p className="mt-3 leading-[1.7] text-navy/75">
                {pediatric.summary} This office treats patients of all ages, including young children.
              </p>
              <div className="mt-auto">
                <LearnMore s={pediatric} />
              </div>
            </article>
          </Reveal>
        </div>

        {/* Row 3 — emergency band: direct, high-contrast, phone-first */}
        <Reveal id={emergency.slug} className="mt-5 scroll-mt-32 lg:mt-6">
          <article className="grid overflow-hidden rounded-[1.75rem] bg-navy text-white lg:grid-cols-12">
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7 lg:p-14">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-peach text-navy">
                  <ServiceGlyph name="emergency" className="h-6 w-6" />
                </span>
                <span className="text-[0.78rem] font-medium uppercase tracking-[0.2em] text-peach">06 · Urgent care</span>
              </div>
              <h3 className="mt-6 text-[2rem] font-medium leading-tight text-white sm:text-[2.4rem]">{emergency.title}</h3>
              <p className="mt-4 max-w-lg text-[1.05rem] leading-[1.7] text-white/80">
                {emergency.summary} Tooth pain, a broken tooth or a swollen jaw shouldn&rsquo;t wait — call the office
                and our team will help you find the soonest available time. Walk-ins are welcome.
              </p>
              <p className="mt-3 max-w-lg text-[0.88rem] leading-relaxed text-white/60">
                For a medical emergency, such as trouble breathing or uncontrolled bleeding, call 911.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href={business.phone.href}
                  className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-peach px-6 font-medium text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f2a689]"
                >
                  <Phone className="h-4 w-4" aria-hidden /> Call {business.phone.display}
                </a>
                <a href="#location" className="inline-flex min-h-12 items-center justify-center rounded-full px-6 font-medium text-white ring-1 ring-inset ring-white/30 transition-colors hover:bg-white/10">
                  Hours &amp; directions
                </a>
              </div>
            </div>
            <div className="relative min-h-[16rem] lg:col-span-5">
              <Image src={emergency.image} alt={emergency.imageAlt} fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy/40 to-transparent lg:from-navy/60" />
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
