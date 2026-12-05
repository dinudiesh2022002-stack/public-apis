"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CircleAlert, Clock, Info, Loader2, MapPin, Phone, RotateCcw } from "lucide-react";
import { allServices, business, fullAddress, hoursSummary } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";

type Values = {
  name: string;
  phone: string;
  email: string;
  date: string;
  service: string;
  message: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { name: "", phone: "", email: "", date: "", service: "", message: "" };
const MESSAGE_MAX = 500;

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  const digits = v.phone.replace(/\D/g, "");
  const national = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  if (!national) e.phone = "Please enter a phone number so the team can reach you.";
  else if (national.length !== 10) e.phone = "Please enter a 10-digit US phone number.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "That email address doesn’t look quite right.";
  if (!v.date) e.date = "Please choose a preferred date.";
  else if (v.date < todayISO()) e.date = "Please choose today or a future date.";
  if (!v.service) e.service = "Please select the service you need.";
  if (v.message.length > MESSAGE_MAX) e.message = `Please keep your message under ${MESSAGE_MAX} characters.`;
  return e;
}

function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export function AppointmentSection() {
  const uid = useId();
  const reduce = useReducedMotion();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");

  const id = (k: keyof Values) => `${uid}-${k}`;

  const set = (k: keyof Values) => (val: string) => {
    const next = { ...values, [k]: k === "phone" ? formatPhone(val) : val };
    setValues(next);
    if (touched[k]) setErrors((prev) => ({ ...prev, [k]: validate(next)[k] }));
  };

  const blur = (k: keyof Values) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((prev) => ({ ...prev, [k]: validate(values)[k] }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, phone: true, email: true, date: true, service: true, message: true });
    const first = (Object.keys(found) as (keyof Values)[])[0];
    if (first) {
      document.getElementById(id(first))?.focus();
      return;
    }
    // DEMO ONLY: nothing is transmitted or stored. Connect a HIPAA-appropriate
    // booking provider (with a signed BAA) before collecting real requests.
    setStatus("submitting");
    window.setTimeout(() => setStatus("done"), 900);
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setTouched({});
    setStatus("idle");
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  const Field = ({
    k,
    label,
    children,
    hint,
    className = "",
  }: {
    k: keyof Values;
    label: string;
    children: React.ReactNode;
    hint?: string;
    className?: string;
  }) => (
    <div className={className}>
      <label htmlFor={id(k)} className="mb-2 block text-[0.88rem] font-medium text-navy">
        {label}
        {k !== "message" && <span className="text-peach-deep" aria-hidden> *</span>}
      </label>
      {children}
      {hint && !errors[k] && (
        <p id={`${id(k)}-hint`} className="mt-1.5 text-[0.8rem] text-muted">
          {hint}
        </p>
      )}
      {errors[k] && (
        <p id={`${id(k)}-error`} className="mt-1.5 flex items-center gap-1.5 text-[0.82rem] text-[#b4532f]">
          <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden />
          {errors[k]}
        </p>
      )}
    </div>
  );

  const aria = (k: keyof Values, hint = false) => ({
    id: id(k),
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${id(k)}-error` : hint ? `${id(k)}-hint` : undefined,
  });

  return (
    <section id="appointment" aria-labelledby="appointment-heading" className="relative overflow-hidden bg-lavender py-24 sm:py-28 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-peach/25 blur-3xl" />
      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Request an Appointment</p>
          <h2 id="appointment-heading" className="mt-5 text-[2.4rem] font-medium leading-[1.06] sm:text-[3.1rem]">
            Ready for Your Next Dental Visit?
          </h2>
          <p className="mt-6 max-w-md text-[1.05rem] leading-[1.75] text-navy/80">
            Get in touch with our team to discuss your dental care needs. Send a request below and the office will
            follow up to find a time that works — or call us directly.
          </p>

          <ul className="mt-10 space-y-5 text-[0.98rem]">
            <li className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-powder-deep">
                <Phone className="h-[1.1rem] w-[1.1rem]" aria-hidden />
              </span>
              <span>
                <span className="block text-[0.8rem] uppercase tracking-[0.16em] text-muted">Call the office</span>
                <a href={business.phone.href} className="font-medium text-navy hover:text-powder-deep">
                  {business.phone.international}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-powder-deep">
                <Clock className="h-[1.1rem] w-[1.1rem]" aria-hidden />
              </span>
              <span>
                <span className="block text-[0.8rem] uppercase tracking-[0.16em] text-muted">Office hours</span>
                <span className="font-medium">{hoursSummary}</span>
                <span className="block text-[0.88rem] text-muted">Walk-ins welcome · Call to confirm weekend times</span>
              </span>
            </li>
            <li className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-powder-deep">
                <MapPin className="h-[1.1rem] w-[1.1rem]" aria-hidden />
              </span>
              <span>
                <span className="block text-[0.8rem] uppercase tracking-[0.16em] text-muted">Visit</span>
                <span className="font-medium">{fullAddress}</span>
              </span>
            </li>
          </ul>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <div className="relative rounded-[1.75rem] bg-white p-6 shadow-[var(--shadow-soft)] sm:p-9">
            <div className="mb-7 flex items-start gap-3 rounded-xl bg-peach-soft/70 px-4 py-3 text-[0.85rem] leading-relaxed text-navy/85">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-peach-deep" aria-hidden />
              <p>
                <strong className="font-semibold">Demo form.</strong> This preview doesn&rsquo;t send or store anything,
                and a request is not a confirmed appointment. Please don&rsquo;t include medical history or other
                health details here — to book today, call{" "}
                <a href={business.phone.href} className="font-medium underline underline-offset-2">
                  {business.phone.display}
                </a>
                .
              </p>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {status === "done" ? (
                <motion.div
                  key="done"
                  role="status"
                  aria-live="polite"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="py-10 text-center"
                >
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mist">
                    <svg viewBox="0 0 24 24" className="h-7 w-7 text-powder-deep" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                      <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="mt-6 text-[1.8rem] font-medium">Thanks, {values.name.trim().split(" ")[0]}.</h3>
                  <p className="mx-auto mt-3 max-w-md leading-relaxed text-navy/75">
                    In this demo, your request was checked but <strong>not sent</strong>. On the live site, the office
                    would contact you to confirm a time. Until then, the fastest way to book is to call.
                  </p>
                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <a href={business.phone.href} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-peach px-6 font-medium text-navy">
                      <Phone className="h-4 w-4" aria-hidden /> Call {business.phone.display}
                    </a>
                    <button type="button" onClick={reset} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-medium text-navy ring-1 ring-inset ring-navy/20 hover:bg-mist">
                      <RotateCcw className="h-4 w-4" aria-hidden /> Start over
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={onSubmit} exit={{ opacity: 0 }} aria-describedby={`${uid}-required`}>
                  <p id={`${uid}-required`} className="sr-only">
                    Fields marked with an asterisk are required.
                  </p>
                  {errorCount > 0 && touched.name && (
                    <p role="alert" className="mb-6 rounded-xl bg-[#fdf0ea] px-4 py-3 text-[0.88rem] text-[#9a4426]">
                      Please fix {errorCount === 1 ? "1 field" : `${errorCount} fields`} below.
                    </p>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    {Field({
                      k: "name",
                      label: "Full name",
                      className: "sm:col-span-2",
                      children: (
                        <input {...aria("name")} type="text" autoComplete="name" className="field" value={values.name} onChange={(e) => set("name")(e.target.value)} onBlur={blur("name")} placeholder="Jordan Rivera" />
                      ),
                    })}
                    {Field({
                      k: "phone",
                      label: "Phone number",
                      children: (
                        <input {...aria("phone")} type="tel" inputMode="tel" autoComplete="tel-national" className="field" value={values.phone} onChange={(e) => set("phone")(e.target.value)} onBlur={blur("phone")} placeholder="(512) 555-0123" />
                      ),
                    })}
                    {Field({
                      k: "email",
                      label: "Email",
                      children: (
                        <input {...aria("email")} type="email" autoComplete="email" className="field" value={values.email} onChange={(e) => set("email")(e.target.value)} onBlur={blur("email")} placeholder="you@example.com" />
                      ),
                    })}
                    {Field({
                      k: "date",
                      label: "Preferred date",
                      hint: "We’ll confirm availability with you.",
                      children: (
                        <input {...aria("date", true)} type="date" min={todayISO()} className="field" value={values.date} onChange={(e) => set("date")(e.target.value)} onBlur={blur("date")} />
                      ),
                    })}
                    {Field({
                      k: "service",
                      label: "Service required",
                      children: (
                        <div className="relative">
                          <select {...aria("service")} className="field appearance-none pr-10" value={values.service} onChange={(e) => set("service")(e.target.value)} onBlur={blur("service")}>
                            <option value="">Select a service</option>
                            {allServices.map((s) => (
                              <option key={s}>{s}</option>
                            ))}
                            <option>Not sure — I&rsquo;d like advice</option>
                          </select>
                          <svg viewBox="0 0 20 20" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" fill="currentColor" aria-hidden>
                            <path d="M5.5 7.5 10 12l4.5-4.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      ),
                    })}
                    {Field({
                      k: "message",
                      label: "Message (optional)",
                      className: "sm:col-span-2",
                      hint: `Times that suit you, or questions about your visit. ${values.message.length}/${MESSAGE_MAX}`,
                      children: (
                        <textarea {...aria("message", true)} rows={4} maxLength={MESSAGE_MAX + 50} className="field resize-y" value={values.message} onChange={(e) => set("message")(e.target.value)} onBlur={blur("message")} placeholder="e.g. Weekday afternoons work best for us." />
                      ),
                    })}
                  </div>

                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="group inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2.5 rounded-full bg-powder-deep px-7 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#335c97] disabled:translate-y-0 disabled:opacity-70 sm:w-auto"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Checking…
                        </>
                      ) : (
                        <>
                          Request an Appointment
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                        </>
                      )}
                    </button>
                    <p className="text-[0.8rem] text-muted sm:max-w-[15rem] sm:text-right">
                      The office will contact you to confirm. Requests aren&rsquo;t automatic bookings.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
