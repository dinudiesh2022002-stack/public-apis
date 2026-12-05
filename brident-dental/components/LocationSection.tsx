"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin, Navigation, Phone } from "lucide-react";
import { business, hours } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";

export function LocationSection() {
  // Highlight today's row after hydration (avoids a server/client mismatch)
  const [today, setToday] = useState<string | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-US", { weekday: "long", timeZone: "America/Chicago" }));
  }, []);

  return (
    <section id="location" aria-labelledby="location-heading" className="bg-white py-24 sm:py-28 lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Location &amp; Contact</p>
          <h2 id="location-heading" className="mt-5 text-[2.3rem] font-medium leading-[1.08] sm:text-[2.9rem]">
            Visit Brident Dental &amp; Orthodontics
          </h2>

          <address className="mt-8 not-italic">
            <span className="block font-serif text-[1.45rem] leading-snug text-navy">
              {business.address.street}
              <br />
              {business.address.city}, {business.address.region} {business.address.postalCode}
            </span>
            <a href={business.phone.href} className="mt-4 inline-flex items-center gap-2 text-[1.05rem] font-medium text-powder-deep hover:text-navy">
              <Phone className="h-4 w-4" aria-hidden /> {business.phone.international}
            </a>
          </address>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={business.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy px-6 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-soft"
            >
              <Navigation className="h-4 w-4" aria-hidden /> Get Directions
            </a>
            <a
              href={business.phone.href}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-peach px-6 font-medium text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f2a689]"
            >
              <Phone className="h-4 w-4" aria-hidden /> Call to Book
            </a>
          </div>

          <div className="mt-12">
            <h3 className="font-sans text-[0.8rem] font-medium uppercase tracking-[0.2em] text-muted">Office hours</h3>
            <table className="mt-4 w-full text-[0.95rem]">
              <caption className="sr-only">Weekly office hours</caption>
              <tbody>
                {hours.map((h) => {
                  const isToday = today === h.day;
                  return (
                    <tr key={h.day} className={`border-b border-line last:border-0 ${isToday ? "bg-mist" : ""}`}>
                      <th scope="row" className="py-3 pl-3 text-left font-normal text-navy">
                        {h.day}
                        {isToday && <span className="ml-2 rounded-full bg-powder-deep px-2 py-0.5 text-[0.7rem] font-medium text-white">Today</span>}
                      </th>
                      <td className={`py-3 pr-3 text-right ${h.opens ? "font-medium text-navy" : "text-muted"}`}>{h.hours}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-4 text-[0.82rem] leading-relaxed text-muted">
              Walk-ins welcome. Evening and weekend appointments may be available — please call to confirm current
              hours before visiting.
            </p>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <div className="relative h-full min-h-[24rem] overflow-hidden rounded-[1.75rem] bg-mist ring-1 ring-line lg:min-h-[38rem]">
            {/* Placeholder shown while (or if) the embedded map can't load */}
            <div
              aria-hidden
              className={`absolute inset-0 grid place-items-center transition-opacity duration-500 ${mapLoaded ? "opacity-0" : "opacity-100"}`}
              style={{
                backgroundImage:
                  "linear-gradient(rgba(141,185,240,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(141,185,240,.18) 1px, transparent 1px)",
                backgroundSize: "44px 44px",
              }}
            >
              <span className="flex flex-col items-center gap-3 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-powder-deep shadow-[var(--shadow-soft)]">
                  <MapPin className="h-6 w-6" />
                </span>
                <span className="font-serif text-[1.15rem] text-navy">2400 East Oltorf Street</span>
                <span className="text-[0.85rem] text-muted">Austin, TX 78741</span>
              </span>
            </div>
            <iframe
              title={`Map showing ${business.name}, ${business.address.street}, Austin`}
              src={business.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={() => setMapLoaded(true)}
              className="absolute inset-0 h-full w-full border-0 grayscale-[35%] contrast-[1.02] saturate-[0.85]"
            />
            <a
              href={business.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-2xl bg-white/95 px-5 py-4 shadow-[var(--shadow-soft)] backdrop-blur transition-transform hover:-translate-y-0.5 sm:left-auto sm:w-[22rem]"
            >
              <span>
                <span className="block font-serif text-[1.1rem] text-navy">Brident · East Oltorf</span>
                <span className="block text-[0.85rem] text-muted">Open in Google Maps</span>
              </span>
              <ArrowUpRight className="h-5 w-5 text-powder-deep" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
