import { setMemberActive } from "@/app/actions/team";
import { AddMemberForm, ResetPasswordForm } from "@/components/TeamForms";
import { requireAdmin } from "@/lib/auth";
import { appMode } from "@/lib/env";
import { createUserClient } from "@/lib/supabase/server";
import type { Member } from "@/lib/types";

export const metadata = { title: "Team" };

async function loadMembers(): Promise<Member[]> {
  if (appMode !== "supabase") {
    const now = new Date().toISOString();
    return [
      { id: "demo", email: "owner@example.com", full_name: "Demo Admin", role: "admin", active: true, created_at: now },
      { id: "demo2", email: "reception@example.com", full_name: "Front Desk", role: "staff", active: true, created_at: now },
    ];
  }
  const { data, error } = await (await createUserClient())
    .from("profiles")
    .select("id, email, full_name, role, active, created_at")
    .order("created_at");
  if (error) throw new Error(error.message);
  return data as Member[];
}

export default async function TeamPage() {
  const me = await requireAdmin();
  const members = await loadMembers();

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Team</h1>
        <p className="mt-1 text-sm text-muted">Who can log in to the dashboard. Only admins see this page.</p>
      </div>

      <section className="card divide-y divide-line">
        {members.map((m) => (
          <div key={m.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5">
            <div className="min-w-0">
              <p className="font-medium">
                {m.full_name || m.email}{" "}
                {m.id === me.id && <span className="text-xs font-normal text-muted">(you)</span>}
              </p>
              <p className="truncate text-sm text-muted">{m.email}</p>
              <p className="mt-1 text-xs">
                <span className="rounded-full bg-canvas px-2 py-0.5 capitalize ring-1 ring-line">{m.role}</span>{" "}
                {!m.active && <span className="rounded-full bg-rose-50 px-2 py-0.5 text-rose-700">Deactivated</span>}
              </p>
              {m.id !== me.id && (
                <details className="mt-2 text-sm">
                  <summary className="cursor-pointer text-muted hover:text-ink">Reset password</summary>
                  <ResetPasswordForm id={m.id} />
                </details>
              )}
            </div>
            {m.id !== me.id && (
              <form action={setMemberActive}>
                <input type="hidden" name="id" value={m.id} />
                <input type="hidden" name="active" value={String(!m.active)} />
                <button className="btn-ghost py-1.5 text-sm">{m.active ? "Deactivate" : "Reactivate"}</button>
              </form>
            )}
          </div>
        ))}
      </section>

      <section className="card p-5 sm:p-6">
        <h2 className="font-semibold">Add a team member</h2>
        <p className="mb-5 mt-1 text-sm text-muted">
          They can log in straight away. Ask them to change the password under “My account”.
        </p>
        <AddMemberForm />
      </section>
    </div>
  );
}
