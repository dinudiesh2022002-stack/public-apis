import Image from "next/image";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { business } from "@/lib/site";
import { Reveal, ImageReveal } from "@/components/ui/Reveal";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-24 sm:py-28 lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="relative isolate lg:col-span-4">
          <div aria-hidden className="absolute -bottom-5 left-8 right-16 -z-10 h-24 rounded-b-[1.5rem] bg-lavender-deep" />
          <ImageReveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/clinic-reception.webp"
              alt="A calm dental waiting area with teal seating and soft light"
              fill
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover"
            />
          </div>
          </ImageReveal>
        </div>

        <Reveal className="lg:col-span-4 lg:px-4" delay={0.1}>
          <p className="eyebrow">About Brident</p>
          <h2 id="about-heading" className="mt-5 text-[2.3rem] font-medium leading-[1.08] sm:text-[2.8rem]">
            Trusted Dental Care in Austin, TX
          </h2>
          <p className="mt-6 text-[1.05rem] leading-[1.75] text-navy/80">
            Brident Dental &amp; Orthodontics provides comprehensive dental care for individuals and families. The
            practice offers a range of dental services, from routine preventive care to orthodontic and restorative
            treatments.
          </p>
          <p className="mt-4 text-[1rem] leading-[1.75] text-muted">
            Our East Oltorf office brings general dentists, specialists and hygienists together, and walk-ins are
            welcome.
          </p>
          <a href="#why-brident" className="link-quiet mt-8">
            Learn More About Us <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </Reveal>

        <Reveal className="lg:col-span-4 xl:pl-6" delay={0.2}>
          <aside
            aria-labelledby="booking-panel-heading"
            className="relative overflow-hidden rounded-[1.5rem] bg-mist p-7 text-center ring-1 ring-powder/25 sm:p-8"
          >
            <div aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-powder/25" />
            <h3 id="booking-panel-heading" className="relative text-[1.65rem] font-medium leading-tight">
              Book Your Appointment
            </h3>
            <p className="relative mt-3 text-[0.95rem] leading-relaxed text-navy/75">
              Your journey to a healthier smile starts here.
            </p>
            <a
              href="#appointment"
              className="group relative mt-7 flex min-h-12 items-center justify-center gap-2 rounded-full bg-peach px-5 font-medium text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f2a689]"
            >
              Schedule an Appointment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <div className="relative my-6 flex items-center gap-4 text-[0.8rem] text-muted" aria-hidden>
              <span className="h-px flex-1 bg-powder/50" />
              or
              <span className="h-px flex-1 bg-powder/50" />
            </div>
            <div className="relative grid gap-2 text-[0.92rem]">
              <a href={business.phone.href} className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-white/70 text-navy transition-colors hover:bg-white">
                <Phone className="h-4 w-4 text-powder-deep" aria-hidden /> Call Us
              </a>
              <a
                href={business.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-white/70 text-navy transition-colors hover:bg-white"
              >
                <MapPin className="h-4 w-4 text-powder-deep" aria-hidden /> Get Directions
              </a>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
