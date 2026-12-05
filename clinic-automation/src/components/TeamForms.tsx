"use client";

import { useActionState } from "react";
import { addMember, resetMemberPassword, type TeamState } from "@/app/actions/team";
import { changePassword, type FormState } from "@/app/actions/auth";

function Msg({ s }: { s: TeamState }) {
  if (s.error) return <p role="alert" className="text-sm text-rose-600">{s.error}</p>;
  if (s.ok) return <p role="status" className="text-sm text-emerald-700">{s.ok}</p>;
  return null;
}

export function AddMemberForm() {
  const [state, action, pending] = useActionState<TeamState, FormData>(addMember, {});
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <div><label htmlFor="m_name" className="label">Full name</label><input id="m_name" name="full_name" className="field" required /></div>
      <div><label htmlFor="m_email" className="label">Email</label><input id="m_email" name="email" type="email" className="field" required /></div>
      <div>
        <label htmlFor="m_role" className="label">Role</label>
        <select id="m_role" name="role" className="field" defaultValue="staff">
          <option value="staff">Staff — manage enquiries</option>
          <option value="admin">Admin — also manage team</option>
        </select>
      </div>
      <div><label htmlFor="m_pw" className="label">Temporary password</label><input id="m_pw" name="password" type="text" minLength={10} className="field" autoComplete="off" required /></div>
      <div className="flex items-center gap-3 sm:col-span-2">
        <button className="btn-primary" disabled={pending}>{pending ? "Adding…" : "Add team member"}</button>
        <Msg s={state} />
      </div>
    </form>
  );
}

export function ResetPasswordForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState<TeamState, FormData>(resetMemberPassword, {});
  return (
    <form action={action} className="mt-2 flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <input name="password" type="text" minLength={10} placeholder="New temporary password" className="field max-w-56 py-1.5" autoComplete="off" aria-label="New temporary password" />
      <button className="btn-ghost py-1.5" disabled={pending}>Reset</button>
      <Msg s={state} />
    </form>
  );
}

export function ChangePasswordForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(changePassword, {});
  return (
    <form action={action} className="space-y-4">
      <div><label htmlFor="pw" className="label">New password</label><input id="pw" name="password" type="password" minLength={10} autoComplete="new-password" className="field" required /></div>
      <div><label htmlFor="pw2" className="label">Repeat new password</label><input id="pw2" name="confirm" type="password" autoComplete="new-password" className="field" required /></div>
      <div className="flex items-center gap-3">
        <button className="btn-primary" disabled={pending}>{pending ? "Saving…" : "Change password"}</button>
        <Msg s={state} />
      </div>
    </form>
  );
}
