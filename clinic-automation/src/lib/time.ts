import { clinic } from "@/config/clinic";

const tz = clinic.timeZone;

/** Parts of a date as seen in the clinic's time zone. */
function partsInTz(date: Date) {
  const f = new Intl.DateTimeFormat("en-GB", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
    weekday: "short",
  });
  const p = Object.fromEntries(f.formatToParts(date).map((x) => [x.type, x.value]));
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
  return {
    year: +p.year,
    month: +p.month,
    day: +p.day,
    hour: +p.hour,
    minute: +p.minute,
    second: +p.second,
    weekday,
  };
}

/** Convert "2026-12-07T10:30" (clinic local time) to a UTC ISO string. */
export function clinicLocalToUtc(local: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(local);
  if (!m) throw new Error("Invalid date/time");
  const [, y, mo, d, h, mi] = m.map(Number);
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  // Work out the zone offset at that moment, then correct (twice handles DST edges).
  let ts = guess;
  for (let i = 0; i < 2; i++) {
    const p = partsInTz(new Date(ts));
    const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
    ts = guess - (asUtc - ts);
  }
  return new Date(ts).toISOString();
}

/** UTC ISO -> "2026-12-07T10:30" in clinic local time (for <input type="datetime-local">). */
export function utcToClinicLocalInput(iso: string): string {
  const p = partsInTz(new Date(iso));
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${p.year}-${pad(p.month)}-${pad(p.day)}T${pad(p.hour)}:${pad(p.minute)}`;
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  return new Intl.DateTimeFormat(clinic.locale, {
    timeZone: tz,
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function formatDate(ymd: string | null | undefined): string {
  if (!ymd) return "Flexible";
  const [y, m, d] = ymd.split("-").map(Number);
  return new Intl.DateTimeFormat(clinic.locale, {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

export function timeAgo(iso: string, now = new Date()): string {
  const s = Math.round((now.getTime() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  return `${d} day${d === 1 ? "" : "s"} ago`;
}

/** Is the clinic open right now (based on config hours)? */
export function isOpenNow(now = new Date()): boolean {
  const p = partsInTz(now);
  const h = clinic.hours[p.weekday];
  if (!h) return false;
  const mins = p.hour * 60 + p.minute;
  const toMin = (s: string) => {
    const [a, b] = s.split(":").map(Number);
    return a * 60 + b;
  };
  return mins >= toMin(h.open) && mins < toMin(h.close);
}

/** Human text for when the clinic next opens, e.g. "Monday at 09:00". */
export function nextOpening(now = new Date()): string {
  const p = partsInTz(now);
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  for (let i = 0; i < 8; i++) {
    const wd = (p.weekday + i) % 7;
    const h = clinic.hours[wd];
    if (!h) continue;
    if (i === 0) {
      const mins = p.hour * 60 + p.minute;
      const [oh, om] = h.open.split(":").map(Number);
      if (mins < oh * 60 + om) return `today at ${h.open}`;
      continue;
    }
    return `${i === 1 ? "tomorrow" : days[wd]} at ${h.open}`;
  }
  return "soon";
}
