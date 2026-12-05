import "server-only";
import { appMode } from "@/lib/env";
import { createSystemClient, createUserClient } from "@/lib/supabase/server";
import { demoRepo } from "./demo";
import type { Repo } from "./repo";
import { supabaseRepo } from "./supabase";

/** Data access as the logged-in staff member (database rules apply). */
export async function userRepo(): Promise<Repo> {
  if (appMode === "demo") return demoRepo;
  assertConfigured();
  return supabaseRepo(await createUserClient());
}

/** Full-access data access for trusted server code only (public form, reminder timer). */
export function systemRepo(): Repo {
  if (appMode === "demo") return demoRepo;
  assertConfigured();
  return supabaseRepo(createSystemClient());
}

function assertConfigured() {
  if (appMode === "unconfigured") {
    throw new Error("Database is not configured. See docs/SETUP-GUIDE.md (environment variables).");
  }
}
