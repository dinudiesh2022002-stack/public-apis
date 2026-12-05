import { STATUS_LABEL, type Status } from "@/lib/types";

const STATUS_STYLE: Record<Status, string> = {
  new: "bg-sky-50 text-sky-800 ring-sky-200",
  contacted: "bg-amber-50 text-amber-800 ring-amber-200",
  confirmed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  completed: "bg-slate-100 text-slate-700 ring-slate-200",
  cancelled: "bg-rose-50 text-rose-700 ring-rose-200",
};

const STATUS_DOT: Record<Status, string> = {
  new: "bg-sky-500",
  contacted: "bg-amber-500",
  confirmed: "bg-emerald-500",
  completed: "bg-slate-400",
  cancelled: "bg-rose-500",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${STATUS_STYLE[status]}`}
    >
      <span className={`size-1.5 rounded-full ${STATUS_DOT[status]}`} />
      {STATUS_LABEL[status]}
    </span>
  );
}

export function Logo({ name, light = false }: { name: string; light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden
        className={`grid size-9 place-items-center rounded-xl ${light ? "bg-white/10 text-mint" : "bg-brand text-mint"}`}
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7.5.4 2.5 1 6 2.6 6 1.4 0 1.6-3 2.4-5 .4-1 .9-1.5 2-1.5s1.6.5 2 1.5c.8 2 1 5 2.4 5 1.6 0 2.2-3.5 2.6-6 .5-3 2-4.5 2-7.5C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3Z" strokeLinejoin="round" />
        </svg>
      </span>
      <span className={`text-[15px] font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>{name}</span>
    </span>
  );
}

export function FieldError({ msg, id }: { msg?: string; id: string }) {
  if (!msg) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-rose-600">
      {msg}
    </p>
  );
}

export function SetupNotice() {
  return (
    <div className="card mx-auto max-w-lg p-6 text-center">
      <h2 className="text-lg font-semibold">Setup needed</h2>
      <p className="mt-2 text-sm text-muted">
        The database isn&apos;t connected yet. Add the Supabase environment variables (see{" "}
        <code>docs/SETUP-GUIDE.md</code>), or set <code>DEMO_MODE=true</code> to try it with sample data.
      </p>
    </div>
  );
}
