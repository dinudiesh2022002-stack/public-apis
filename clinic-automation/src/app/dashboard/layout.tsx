import { connection } from "next/server";
import { clinic } from "@/config/clinic";
import { logout } from "@/app/actions/auth";
import { DashboardNav } from "@/components/DashboardNav";
import { Logo, SetupNotice } from "@/components/ui";
import { requireUser } from "@/lib/auth";
import { appMode } from "@/lib/env";

export const metadata = { title: "Dashboard", robots: { index: false } };

export default async function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  await connection(); // always render per request (logged-in data)
  if (appMode === "unconfigured") {
    return (
      <main className="grid min-h-screen place-items-center p-5">
        <SetupNotice />
      </main>
    );
  }
  const user = await requireUser();

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="bg-brand text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="flex items-center justify-between gap-3 px-4 pt-4 lg:block lg:px-5 lg:pt-6">
          <Logo name={clinic.shortName} light />
          <form action={logout} className="lg:hidden">
            <button className="rounded-lg px-3 py-1.5 text-sm text-white/80 hover:bg-white/10">Log out</button>
          </form>
        </div>
        <div className="px-3 py-3 lg:mt-8 lg:flex-1">
          <DashboardNav isAdmin={user.role === "admin"} />
        </div>
        <div className="hidden border-t border-white/10 p-5 lg:block">
          <p className="truncate text-sm font-medium">{user.full_name}</p>
          <p className="text-xs capitalize text-white/60">{user.role}</p>
          <form action={logout} className="mt-3">
            <button className="text-sm text-white/70 hover:text-white">Log out</button>
          </form>
        </div>
      </aside>
      <div className="min-w-0">
        {appMode === "demo" && (
          <div className="bg-amber-100 px-5 py-2 text-center text-sm text-amber-900">
            Demo mode — sample data only. Changes reset when the server restarts and no real messages are sent.
          </div>
        )}
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
