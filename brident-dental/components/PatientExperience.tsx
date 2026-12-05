import Image from "next/image";
import { experience } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Testimonials } from "@/components/Testimonials";

export function PatientExperience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="bg-cream py-24 sm:py-28 lg:py-32">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center before:block before:h-px before:w-12 before:bg-navy/40 before:content-['']">
            The Patient Experience
          </p>
          <h2 id="experience-heading" className="mt-5 text-[2.3rem] font-medium leading-[1.08] sm:text-[3rem]">
            A Comfortable Experience.
            <br />
            <span className="italic">A Healthier Smile.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[1.05rem] leading-[1.75] text-navy/75">
            From the moment you arrive to the end of your visit, every step is designed to feel calm, clear and
            unhurried.
          </p>
        </Reveal>
      </div>

      {/* Horizontal, image-led gallery: swipe on mobile, staggered row on desktop */}
      <div className="mt-14 lg:mx-auto lg:max-w-[1240px] lg:px-10">
        <ul
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0"
          aria-label="Inside the visit"
        >
          {experience.map((e, i) => (
            <li key={e.title} className={`w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-auto ${i % 2 === 1 ? "lg:mt-16" : ""}`}>
              <Reveal delay={i * 0.08}>
                <figure className="group">
                  <div className={`relative overflow-hidden rounded-[1.5rem] ${i % 2 === 0 ? "aspect-[3/4]" : "aspect-[3/3.6]"}`}>
                    <Image
                      src={e.image}
                      alt={e.alt}
                      fill
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 44vw, 78vw"
                      className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-soft)] group-hover:scale-[1.05]"
                    />
                    <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 font-serif text-[0.95rem] text-navy backdrop-blur">
                      {i + 1}
                    </span>
                  </div>
                  <figcaption className="mt-5 px-1">
                    <span className="block font-serif text-[1.3rem] text-navy">{e.title}</span>
                    <span className="mt-1.5 block text-[0.95rem] leading-relaxed text-muted">{e.caption}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Testimonials />
    </section>
  );
}
