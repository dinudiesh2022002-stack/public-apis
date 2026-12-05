import { ArrowUpRight } from "lucide-react";
import { testimonials, business } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Renders nothing until genuine, permission-granted reviews are added to
 * `testimonials` in lib/site.ts. No ratings or review schema are generated.
 */
export function Testimonials() {
  if (testimonials.length === 0) {
    // Until real reviews are supplied, point people to genuine public reviews.
    return (
      <div id="reviews" className="container-x mt-20 scroll-mt-32">
        <Reveal className="flex flex-col items-start justify-between gap-6 rounded-[1.5rem] bg-lavender px-7 py-8 sm:flex-row sm:items-center sm:px-10">
          <div>
            <h3 className="text-[1.6rem] font-medium leading-tight">Hear it from patients</h3>
            <p className="mt-2 max-w-xl text-[0.98rem] leading-relaxed text-navy/75">
              Read independent reviews of our East Oltorf office, written by real patients.
            </p>
          </div>
          <a
            href={business.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 font-medium text-navy ring-1 ring-navy/10 transition-all duration-300 hover:-translate-y-0.5 hover:ring-navy/30"
          >
            Read reviews on Google
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </Reveal>
      </div>
    );
  }

  return (
    <div id="reviews" className="container-x mt-24 scroll-mt-32">
      <Reveal>
        <h3 className="text-center text-[1.9rem] font-medium">What patients say</h3>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name + t.quote.slice(0, 12)} className="rounded-[1.5rem] bg-lavender p-7">
              <blockquote>
                <p className="font-serif text-[1.15rem] leading-relaxed text-navy">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-5 text-[0.9rem] text-muted">
                  {t.name} · {t.source}
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-[0.8rem] text-muted">Reviews shared with permission from patients of {business.name}.</p>
      </Reveal>
    </div>
  );
}
