import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { appMode, env } from "@/lib/env";
import { createUserClient } from "@/lib/supabase/server";
import type { CurrentUser } from "@/lib/types";

export const DEMO_COOKIE = "demo_session";

function demoPassword(): string {
  // Locally you can use "demo1234". On a public deployment DEMO_PASSWORD must be set.
  if (env.demoPassword) return env.demoPassword;
  return process.env.NODE_ENV === "production" ? "" : "demo1234";
}

export function demoToken(): string {
  return createHash("sha256").update(`clinic-demo:${demoPassword()}`).digest("hex");
}

export function checkDemoPassword(input: string): boolean {
  const expected = demoPassword();
  if (!expected) return false;
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

/** Returns the logged-in, active staff member, or null. */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  if (appMode === "demo") {
    const c = (await cookies()).get(DEMO_COOKIE)?.value;
    if (!demoPassword() || c !== demoToken()) return null;
    return { id: "demo", email: "demo@example.com", full_name: "Demo Admin", role: "admin" };
  }
  if (appMode !== "supabase") return null;

  const supabase = await createUserClient();
  const { data } = await supabase.auth.getUser(); // verified with Supabase, not just the cookie
  if (!data.user) return null;
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role, active")
    .eq("id", data.user.id)
    .maybeSingle();
  if (!profile || !profile.active) return null;
  return {
    id: data.user.id,
    email: data.user.email ?? "",
    full_name: profile.full_name || data.user.email || "Staff",
    role: profile.role,
  };
}

export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export async function requireAdmin(): Promise<CurrentUser> {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/dashboard");
  return user;
}
