/**
 * CLINIC DETAILS — the only file you normally edit for a new client.
 *
 * Change the values below (name, phone, address, services, opening hours)
 * and the whole website updates automatically.
 */

export type DayHours = { open: string; close: string } | null; // null = closed

export const clinic = {
  name: "BrightSmile Dental Studio",
  shortName: "BrightSmile",
  tagline: "Private cosmetic & implant dentistry in the heart of Glasgow",
  city: "Glasgow",
  address: "1 Example Street, Glasgow, G1 1AA",
  phoneDisplay: "0141 000 0000",
  phoneLink: "+441410000000",
  email: "hello@example.com",
  website: "https://example.com",

  /** Time zone used for opening hours, dates and reminders. */
  timeZone: "Europe/London",
  locale: "en-GB",

  /** How quickly the clinic promises to reply (shown to patients). */
  responsePromise: "We reply within 1 working hour",

  /** Services patients can choose. Keep them non-medical (no symptoms). */
  services: [
    "Free consultation",
    "Veneers",
    "Dental implants",
    "Teeth straightening / Invisalign",
    "Teeth whitening",
    "General check-up & hygiene",
    "Something else",
  ],

  preferredTimes: ["Morning (9–12)", "Afternoon (12–3)", "Late afternoon (3–6)", "Any time"],

  /** Opening hours, 24h format. Day 0 = Sunday. */
  hours: {
    0: null,
    1: { open: "09:00", close: "18:00" },
    2: { open: "09:00", close: "18:00" },
    3: { open: "09:00", close: "18:00" },
    4: { open: "09:00", close: "18:00" },
    5: { open: "09:00", close: "18:00" },
    6: null, // Saturday: by appointment only
  } as Record<number, DayHours>,
  hoursNote: "Saturday by appointment only",

  /** Data controller details shown on the privacy page. */
  privacyContactEmail: "privacy@example.com",
} as const;

export type Clinic = typeof clinic;
