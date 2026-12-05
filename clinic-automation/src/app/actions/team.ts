"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { appMode } from "@/lib/env";
import { createSystemClient } from "@/lib/supabase/server";
import { memberSchema, passwordSchema } from "@/lib/validation";

export type TeamState = { error?: string; ok?: string };

function notInDemo(): TeamState | null {
  return appMode === "supabase" ? null : { error: "Team management is disabled in demo mode." };
}

export async function addMember(_prev: TeamState, fd: FormData): Promise<TeamState> {
  await requireAdmin();
  const blocked = notInDemo();
  if (blocked) return blocked;
  const parsed = memberSchema.safeParse({
    full_name: fd.get("full_name"),
    email: fd.get("email"),
    role: fd.get("role"),
    password: fd.get("password"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const m = parsed.data;
  const admin = createSystemClient();
  const { data, error } = await admin.auth.admin.createUser({
    email: m.email,
    password: m.password,
    email_confirm: true,
    user_metadata: { full_name: m.full_name },
  });
  if (error || !data.user) return { error: error?.message ?? "Could not create user." };
  // The database trigger created a profile; set the chosen role and name.
  const upd = await admin.from("profiles").update({ role: m.role, full_name: m.full_name }).eq("id", data.user.id);
  if (upd.error) return { error: upd.error.message };
  revalidatePath("/dashboard/team");
  return { ok: `${m.full_name} added. Share the temporary password with them privately.` };
}

export async function setMemberActive(fd: FormData) {
  const me = await requireAdmin();
  if (notInDemo()) return;
  const id = String(fd.get("id") ?? "");
  const active = fd.get("active") === "true";
  if (id === me.id) return; // you can't deactivate yourself
  const admin = createSystemClient();
  await admin.from("profiles").update({ active }).eq("id", id);
  // Block or unblock sign-in as well.
  await admin.auth.admin.updateUserById(id, { ban_duration: active ? "none" : "876000h" });
  revalidatePath("/dashboard/team");
}

export async function resetMemberPassword(_prev: TeamState, fd: FormData): Promise<TeamState> {
  await requireAdmin();
  const blocked = notInDemo();
  if (blocked) return blocked;
  const id = String(fd.get("id") ?? "");
  const pw = passwordSchema.safeParse(fd.get("password"));
  if (!pw.success) return { error: pw.error.issues[0].message };
  const { error } = await createSystemClient().auth.admin.updateUserById(id, { password: pw.data });
  if (error) return { error: error.message };
  return { ok: "Password reset. Share it privately." };
}
