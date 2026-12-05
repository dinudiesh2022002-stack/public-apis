"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/dashboard", label: "Enquiries", exact: true },
  { href: "/dashboard/new", label: "Add enquiry" },
  { href: "/dashboard/team", label: "Team", admin: true },
  { href: "/dashboard/account", label: "My account" },
];

export function DashboardNav({ isAdmin }: { isAdmin: boolean }) {
  const path = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto lg:flex-col">
      {LINKS.filter((l) => !l.admin || isAdmin).map((l) => {
        const active = l.exact ? path === l.href || path.startsWith("/dashboard/inquiries") : path.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition ${
              active ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
