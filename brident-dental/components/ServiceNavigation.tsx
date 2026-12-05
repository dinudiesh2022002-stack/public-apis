import { ArrowRight } from "lucide-react";
import { services } from "@/lib/site";
import { ServiceGlyph } from "@/components/icons/ServiceIcons";
import { Reveal } from "@/components/ui/Reveal";

const tints = {
  powder: "bg-powder/30 hover:bg-powder/45",
  lavender: "bg-lavender hover:bg-lavender-deep",
  peach: "bg-peach/45 hover:bg-peach/60",
} as const;

export function ServiceNavigation() {
  return (
    <section aria-label="Find a service" className="relative z-10 -mt-20 lg:-mt-24">
      <div className="container-x">
        <Reveal className="rounded-[1.75rem] bg-white/90 p-2.5 shadow-[var(--shadow-soft)] ring-1 ring-line/70 backdrop-blur sm:p-3">
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
            {services.map((s) => (
              <li key={s.slug}>
                <a
                  href={`#${s.slug}`}
                  className={`group flex h-full min-h-[8.5rem] flex-col justify-between rounded-[1.25rem] p-4 transition-all duration-500 ease-[var(--ease-soft)] hover:-translate-y-1 sm:min-h-[9.5rem] sm:p-5 ${tints[s.tint]}`}
                >
                  <ServiceGlyph
                    name={s.icon}
                    className="h-9 w-9 text-navy transition-transform duration-500 ease-[var(--ease-soft)] group-hover:-rotate-6 group-hover:scale-110"
                  />
                  <span className="mt-6 flex items-end justify-between gap-2 text-[0.95rem] leading-snug text-navy sm:text-[1rem]">
                    <span>{s.navTitle}</span>
                    <ArrowRight
                      className="mb-0.5 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
