"use client";

import { useActionState } from "react";
import { createStaffInquiry, type StaffCreateState } from "@/app/actions/inquiries";
import { clinic } from "@/config/clinic";
import { FieldError } from "@/components/ui";

export function StaffInquiryForm() {
  const [state, action, pending] = useActionState<StaffCreateState, FormData>(createStaffInquiry, {
    errors: {},
    values: {},
  });
  const e = state.errors;
  const v = state.values;
  return (
    <form action={action} noValidate className="card space-y-5 p-5 sm:p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="full_name" className="label">Patient name</label>
          <input id="full_name" name="full_name" className="field" defaultValue={v.full_name} />
          <FieldError id="full_name-err" msg={e.full_name} />
        </div>
        <div>
          <label htmlFor="phone" className="label">Phone</label>
          <input id="phone" name="phone" type="tel" className="field" defaultValue={v.phone} />
          <FieldError id="phone-err" msg={e.phone} />
        </div>
        <div>
          <label htmlFor="email" className="label">Email (optional)</label>
          <input id="email" name="email" type="email" className="field" defaultValue={v.email} />
          <FieldError id="email-err" msg={e.email} />
        </div>
        <div>
          <label htmlFor="service" className="label">Treatment</label>
          <select id="service" name="service" className="field" defaultValue={v.service ?? clinic.services[0]}>
            {clinic.services.map((s) => <option key={s}>{s}</option>)}
          </select>
          <FieldError id="service-err" msg={e.service} />
        </div>
        <div>
          <label htmlFor="contact_method" className="label">Contact by</label>
          <select id="contact_method" name="contact_method" className="field" defaultValue={v.contact_method ?? "phone"}>
            <option value="phone">Phone call</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="email">Email</option>
          </select>
          <FieldError id="contact_method-err" msg={e.contact_method} />
        </div>
        <div>
          <label htmlFor="preferred_date" className="label">Preferred date</label>
          <input id="preferred_date" name="preferred_date" type="date" className="field" defaultValue={v.preferred_date} />
          <FieldError id="preferred_date-err" msg={e.preferred_date} />
        </div>
        <div>
          <label htmlFor="preferred_time" className="label">Preferred time</label>
          <select id="preferred_time" name="preferred_time" className="field" defaultValue={v.preferred_time ?? "Any time"}>
            {clinic.preferredTimes.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <div className="space-y-2.5 rounded-xl bg-canvas p-4 text-sm">
        <label className="flex gap-2.5"><input type="checkbox" name="is_new_patient" defaultChecked className="size-4 accent-brand" /> New patient</label>
        <label className="flex gap-2.5"><input type="checkbox" name="feedback_ok" className="size-4 accent-brand" /> Patient agreed to a feedback message after the visit</label>
        <label className="flex gap-2.5"><input type="checkbox" name="consent" className="size-4 accent-brand" /> Patient agreed to be contacted about this request</label>
        <FieldError id="consent-err" msg={e.consent} />
      </div>
      <button className="btn-primary" disabled={pending}>{pending ? "Saving…" : "Save enquiry"}</button>
    </form>
  );
}
