"use client";

import { useActionState, useState } from "react";
import { addNote, updateStatus, type ActionState } from "@/app/actions/inquiries";
import { STATUSES, STATUS_LABEL, type Status } from "@/lib/types";

function Msg({ s }: { s: ActionState }) {
  if (s.error) return <p role="alert" className="text-sm text-rose-600">{s.error}</p>;
  if (s.ok) return <p role="status" className="text-sm text-emerald-700">{s.ok}</p>;
  return null;
}

export function StatusUpdater({
  id,
  status,
  appointmentLocal,
  canNotify,
}: {
  id: string;
  status: Status;
  appointmentLocal: string;
  canNotify: boolean;
}) {
  const [state, action, pending] = useActionState<ActionState, FormData>(updateStatus, {});
  const [choice, setChoice] = useState<Status>(status);

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="id" value={id} />
      <fieldset>
        <legend className="label">Status</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
          {STATUSES.map((s) => (
            <label
              key={s}
              className="flex cursor-pointer items-center justify-center rounded-xl border border-line px-2 py-2 text-center text-sm font-medium transition has-[:checked]:border-brand has-[:checked]:bg-brand has-[:checked]:text-white has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-mint/30"
            >
              <input type="radio" name="status" value={s} className="sr-only" checked={choice === s} onChange={() => setChoice(s)} />
              {s === "confirmed" ? "Confirmed" : STATUS_LABEL[s]}
            </label>
          ))}
        </div>
      </fieldset>

      {choice === "confirmed" && (
        <div className="space-y-3 rounded-xl bg-mint-50 p-4">
          <div>
            <label htmlFor="appointment_at" className="label">Appointment date &amp; time</label>
            <input id="appointment_at" name="appointment_at" type="datetime-local" step={300} defaultValue={appointmentLocal} className="field" required />
          </div>
          <label className="flex items-start gap-2.5 text-sm">
            <input type="checkbox" name="notify" defaultChecked={canNotify} disabled={!canNotify} className="mt-0.5 size-4 accent-brand" />
            <span>
              Send confirmation to patient
              {!canNotify && <span className="block text-xs text-muted">Patient has no email or WhatsApp</span>}
            </span>
          </label>
        </div>
      )}

      <div className="flex items-center gap-3">
        <button className="btn-primary" disabled={pending}>
          {pending ? "Saving…" : "Save status"}
        </button>
        <Msg s={state} />
      </div>
    </form>
  );
}

export function NoteForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(addNote, {});
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="id" value={id} />
      <label htmlFor="note" className="sr-only">Internal note</label>
      <textarea
        id="note"
        name="note"
        rows={3}
        maxLength={1000}
        className="field resize-y"
        placeholder="Internal note, e.g. “Left voicemail, try again after 2pm”. No clinical details."
      />
      <div className="flex items-center gap-3">
        <button className="btn-ghost" disabled={pending}>{pending ? "Adding…" : "Add note"}</button>
        <Msg s={state} />
      </div>
    </form>
  );
}
