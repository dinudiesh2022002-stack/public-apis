"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { checkDemoPassword, DEMO_COOKIE, demoToken, requireUser } from "@/lib/auth";
import { appMode } from "@/lib/env";
import { createUserClient } from "@/lib/supabase/server";
import { passwordSchema } from "@/lib/validation";

export type FormState = { error?: string; ok?: string; email?: string };

const loginSchema = z.object({
  email: z.string().trim().max(120),
  password: z.string().min(1, "Enter your password").max(200),
});

export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse({ email: fd.get("email"), password: fd.get("password") });
  if (!parsed.success) return { error: "Please enter your email and password." };
  const { email, password } = parsed.data;

  if (appMode === "demo") {
    if (!checkDemoPassword(password)) return { error: "Wrong demo password.", email };
    (await cookies()).set(DEMO_COOKIE, demoToken(), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8,
    });
    redirect("/dashboard");
  }
  if (appMode !== "supabase") return { error: "The app isn't connected to a database yet." };

  const supabase = await createUserClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  // Same message for every failure, so attackers can't tell which emails exist.
  if (error) return { error: "Email or password is incorrect.", email };
  redirect("/dashboard");
}

export async function logout() {
  if (appMode === "demo") (await cookies()).delete(DEMO_COOKIE);
  else if (appMode === "supabase") await (await createUserClient()).auth.signOut();
  redirect("/login");
}

export async function changePassword(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireUser();
  if (appMode !== "supabase") return { error: "Not available in demo mode." };
  const pw = passwordSchema.safeParse(fd.get("password"));
  if (!pw.success) return { error: pw.error.issues[0].message };
  if (pw.data !== fd.get("confirm")) return { error: "The two passwords don't match." };
  const { error } = await (await createUserClient()).auth.updateUser({ password: pw.data });
  if (error) return { error: error.message };
  return { ok: "Password updated." };
}
