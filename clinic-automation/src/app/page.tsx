import { connection } from "next/server";
import { clinic } from "@/config/clinic";
import { BookingForm } from "@/components/BookingForm";
import { Logo, SetupNotice } from "@/components/ui";
import { appMode } from "@/lib/env";
import { isOpenNow, nextOpening } from "@/lib/time";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_INDEX = [1, 2, 3, 4, 5, 6, 0];

export default async function BookingPage() {
  await connection(); // open/closed status is calculated on every visit
  const open = isOpenNow();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-line bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Logo name={clinic.name} />
          <a href={`tel:${clinic.phoneLink}`} className="btn-ghost hidden sm:inline-flex">
            Call {clinic.phoneDisplay}
          </a>
          <a href={`tel:${clinic.phoneLink}`} className="btn-ghost sm:hidden" aria-label={`Call ${clinic.phoneDisplay}`}>
            Call
          </a>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-6xl flex-1 gap-10 px-5 py-10 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-16 lg:py-16">
        <section className="order-1">
          <p className="text-sm font-semibold uppercase tracking-wider text-mint">{clinic.city}</p>
          <h1 className="mt-3 text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
            Book your visit in under a minute.
          </h1>
          <p className="mt-4 max-w-md text-lg text-muted">{clinic.tagline}.</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ring-1 ring-inset ${
                open ? "bg-mint-50 text-emerald-800 ring-emerald-200" : "bg-white text-ink ring-line"
              }`}
            >
              <span className={`size-2 rounded-full ${open ? "bg-emerald-500" : "bg-amber-500"}`} />
              {open ? "Open now" : `Closed now · opens ${nextOpening()}`}
            </span>
            <span className="inline-flex items-center rounded-full bg-white px-3 py-1.5 text-sm font-medium text-ink ring-1 ring-inset ring-line">
              {clinic.responsePromise}
            </span>
          </div>

          {!open && (
            <p className="mt-4 max-w-md text-sm text-muted">
              We&apos;re closed right now, but you can still send your request — it&apos;ll be first in our queue
              when we open.
            </p>
          )}

          <dl className="mt-10 hidden max-w-md gap-6 sm:grid sm:grid-cols-2 lg:grid">
            <div>
              <dt className="text-sm font-semibold">Opening hours</dt>
              <dd className="mt-2 space-y-1 text-sm text-muted">
                {DAYS.map((d, i) => {
                  const h = clinic.hours[DAY_INDEX[i]];
                  return (
                    <div key={d} className="flex justify-between gap-4">
                      <span>{d}</span>
                      <span className="tabular-nums">{h ? `${h.open}–${h.close}` : "Closed"}</span>
                    </div>
                  );
                })}
                <p className="pt-1 text-xs">{clinic.hoursNote}</p>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold">Find us</dt>
              <dd className="mt-2 text-sm text-muted">{clinic.address}</dd>
              <dt className="mt-5 text-sm font-semibold">Get in touch</dt>
              <dd className="mt-2 space-y-1 text-sm text-muted">
                <a className="block hover:text-ink" href={`tel:${clinic.phoneLink}`}>
                  {clinic.phoneDisplay}
                </a>
                <a className="block hover:text-ink" href={`mailto:${clinic.email}`}>
                  {clinic.email}
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section className="order-2 lg:row-span-2">
          <div className="card p-6 shadow-[0_1px_2px_rgba(15,42,58,.04),0_12px_40px_-12px_rgba(15,42,58,.15)] sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight">Request an appointment</h2>
            <p className="mt-1 text-sm text-muted">We&apos;ll call or message you to confirm a time.</p>
            <div className="mt-6">{appMode === "unconfigured" ? <SetupNotice /> : <BookingForm demo={appMode === "demo"} />}</div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {clinic.name} · {clinic.address}
          </span>
          <span className="flex gap-4">
            <a href="/privacy" className="hover:text-ink">
              Privacy notice
            </a>
            <a href="/login" className="hover:text-ink">
              Staff login
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
