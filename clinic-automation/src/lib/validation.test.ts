import { describe, expect, it } from "vitest";
import { inquirySchema, normalisePhone } from "./validation";
import { clinicLocalToUtc, utcToClinicLocalInput } from "./time";

const future = new Date(Date.now() + 3 * 86400_000).toISOString().slice(0, 10);
const valid = {
  full_name: "Jane Doe",
  phone: "07700 900123",
  email: "",
  service: "Veneers",
  preferred_date: future,
  preferred_time: "Any time",
  contact_method: "phone",
  is_new_patient: "on",
  consent: "on",
};

describe("booking form validation", () => {
  it("accepts a valid request and normalises the phone", () => {
    const r = inquirySchema.parse(valid);
    expect(r.phone).toBe("+447700900123");
    expect(r.email).toBeNull();
    expect(r.feedback_ok).toBe(false);
    expect(r.is_new_patient).toBe(true);
  });
  it("requires consent", () => {
    expect(inquirySchema.safeParse({ ...valid, consent: undefined }).success).toBe(false);
  });
  it("rejects bad phone, past date, unknown service, links in names", () => {
    expect(inquirySchema.safeParse({ ...valid, phone: "123" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...valid, preferred_date: "2020-01-01" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...valid, service: "<script>" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...valid, full_name: "http://spam.com" }).success).toBe(false);
  });
  it("requires an email when email contact is chosen", () => {
    expect(inquirySchema.safeParse({ ...valid, contact_method: "email" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...valid, contact_method: "email", email: "a@b.co" }).success).toBe(true);
  });
  it("normalises phone formats", () => {
    expect(normalisePhone("0044 7700 900123")).toBe("+447700900123");
    expect(normalisePhone("(0141) 204-4080")).toBe("+441412044080");
  });
});

describe("UK time handling", () => {
  it("converts winter (GMT) and summer (BST) local times", () => {
    expect(clinicLocalToUtc("2026-01-15T10:00")).toBe("2026-01-15T10:00:00.000Z");
    expect(clinicLocalToUtc("2026-07-15T10:00")).toBe("2026-07-15T09:00:00.000Z");
    expect(utcToClinicLocalInput("2026-07-15T09:00:00.000Z")).toBe("2026-07-15T10:00");
  });
});
