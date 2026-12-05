"use client";

import { useActionState, useState } from "react";
import { clinic } from "@/config/clinic";
import { submitInquiry, type BookingState } from "@/app/actions/booking";
import { FieldError } from "@/components/ui";

const initial: BookingState = { ok: false, errors: {}, values: {} };

export function BookingForm({ demo = false }: { demo?: boolean }) {
  const [state, action, pending] = useActionState(submitInquiry, initial);
  const [startedAt] = useState(() => Date.now());
  const [method, setMethod] = useState(state.values.contact_method ?? "phone");
  const e = state.errors;
  const v = state.values;

  if (state.ok) {
    return (
      <div className="flex flex-col items-center py-10 text-center" role="status">
        <div className="grid size-14 place-items-center rounded-full bg-mint-50 text-mint">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight">Thank you, {state.firstName}!</h2>
        <p className="mt-2 max-w-sm text-muted">
          Your request has been sent. {clinic.responsePromise} to confirm a time that suits you.
        </p>
        <a href={`tel:${clinic.phoneLink}`} className="btn-ghost mt-6">
          Need us sooner? Call {clinic.phoneDisplay}
        </a>
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  const err = (k: string) => (e[k] ? { "aria-invalid": true, "aria-describedby": `${k}-err` } : {});

  return (
    <form action={action} noValidate className="space-y-5">
      <input type="hidden" name="started_at" value={startedAt} />
      {/* Spam trap: hidden from people, bots fill it in */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Company website <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {demo && (
        <p className="rounded-xl bg-amber-50 px-3.5 py-2.5 text-sm text-amber-900 ring-1 ring-amber-200">
          Demo website — please use made-up details only.
        </p>
      )}
      {e.form && (
        <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700 ring-1 ring-rose-200" role="alert">
          {e.form}
        </p>
      )}

      <div>
        <label htmlFor="service" className="label">
          What can we help with?
        </label>
        <select id="service" name="service" className="field" defaultValue={v.service ?? ""} required {...err("service")}>
          <option value="" disabled>
            Choose a treatment
          </option>
          {clinic.services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <FieldError id="service-err" msg={e.service} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="full_name" className="label">
            Full name
          </label>
          <input id="full_name" name="full_name" autoComplete="name" className="field" defaultValue={v.full_name} required {...err("full_name")} />
          <FieldError id="full_name-err" msg={e.full_name} />
        </div>
        <div>
          <label htmlFor="phone" className="label">
            Mobile number
          </label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="07700 900123" className="field" defaultValue={v.phone} required {...err("phone")} />
          <FieldError id="phone-err" msg={e.phone} />
        </div>
        <div>
          <label htmlFor="email" className="label">
            Email <span className="font-normal text-muted">{method === "email" ? "" : "(optional)"}</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className="field" defaultValue={v.email} {...err("email")} />
          <FieldError id="email-err" msg={e.email} />
        </div>
        <div>
          <label htmlFor="preferred_date" className="label">
            Preferred date <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id="preferred_date" name="preferred_date" type="date" min={today} className="field" defaultValue={v.preferred_date} {...err("preferred_date")} />
          <FieldError id="preferred_date-err" msg={e.preferred_date} />
        </div>
        <div>
          <label htmlFor="preferred_time" className="label">
            Preferred time
          </label>
          <select id="preferred_time" name="preferred_time" className="field" defaultValue={v.preferred_time ?? "Any time"}>
            {clinic.preferredTimes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="label">How should we contact you?</legend>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              ["phone", "Call me"],
              ["whatsapp", "WhatsApp"],
              ["email", "Email"],
            ] as const
          ).map(([val, label]) => (
            <label
              key={val}
              className="flex cursor-pointer items-center justify-center rounded-xl border border-line bg-white px-2 py-2.5 text-sm font-medium transition has-[:checked]:border-brand has-[:checked]:bg-brand has-[:checked]:text-white has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-mint/30"
            >
              <input type="radio" name="contact_method" value={val} className="sr-only" checked={method === val} onChange={() => setMethod(val)} />
              {label}
            </label>
          ))}
        </div>
        <FieldError id="contact_method-err" msg={e.contact_method} />
      </fieldset>

      <div className="space-y-3 rounded-xl bg-canvas p-4">
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="is_new_patient" defaultChecked={v.is_new_patient !== undefined ? v.is_new_patient === "on" : true} className="mt-0.5 size-4 accent-brand" />
          <span>I&apos;m a new patient</span>
        </label>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="feedback_ok" defaultChecked={v.feedback_ok === "on"} className="mt-0.5 size-4 accent-brand" />
          <span>After my visit, I&apos;m happy to receive one message asking about my experience</span>
        </label>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="consent" defaultChecked={v.consent === "on"} className="mt-0.5 size-4 accent-brand" {...err("consent")} />
          <span>
            I agree that {clinic.shortName} may contact me about this appointment request, as described in the{" "}
            <a href="/privacy" className="font-medium text-brand underline underline-offset-2">
              privacy notice
            </a>
            .
          </span>
        </label>
        <FieldError id="consent-err" msg={e.consent} />
      </div>

      <p className="text-xs text-muted">
        Please don&apos;t include medical details here — we&apos;ll discuss your needs privately when we call.
      </p>

      <button type="submit" className="btn-primary w-full py-3 text-base" disabled={pending}>
        {pending ? "Sending…" : "Request appointment"}
      </button>
    </form>
  );
}
