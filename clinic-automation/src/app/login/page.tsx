import { connection } from "next/server";
import { redirect } from "next/navigation";
import { clinic } from "@/config/clinic";
import { LoginForm } from "@/components/LoginForm";
import { Logo } from "@/components/ui";
import { getCurrentUser } from "@/lib/auth";
import { appMode } from "@/lib/env";

export const metadata = { title: "Staff login" };

export default async function LoginPage() {
  await connection(); // always render per request (logged-in data)
  if (await getCurrentUser()) redirect("/dashboard");
  return (
    <main className="grid min-h-screen place-items-center bg-brand px-5 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Logo name={clinic.name} light />
        </div>
        <div className="card p-7">
          <h1 className="text-xl font-semibold tracking-tight">Staff login</h1>
          <p className="mt-1 text-sm text-muted">Manage appointment requests.</p>
          {appMode === "demo" && (
            <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900 ring-1 ring-amber-200">
              Demo mode: use any email and the demo password.
            </p>
          )}
          <LoginForm />
        </div>
        <p className="mt-6 text-center text-sm text-white/70">
          Forgot your password? Ask your clinic admin to reset it.
        </p>
      </div>
    </main>
  );
}
