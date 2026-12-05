import Link from "next/link";
import { clinic } from "@/config/clinic";
import { env } from "@/lib/env";

export const metadata = { title: "Privacy notice" };

/**
 * TEMPLATE privacy notice for the appointment form (UK GDPR).
 * Have it reviewed by the clinic / a legal adviser before going live.
 */
export default function PrivacyPage() {
  const months = Math.round(env.retentionDays / 30);
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-12">
      <Link href="/" className="text-sm font-medium text-brand">
        ← Back to booking
      </Link>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Privacy notice — appointment requests</h1>
      <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-ink/90">
        <p>
          <strong>{clinic.name}</strong> ({clinic.address}) is the data controller for the information you give us
          on this form. Questions or requests: <a className="underline" href={`mailto:${clinic.privacyContactEmail}`}>{clinic.privacyContactEmail}</a>.
        </p>
        <h2 className="text-lg font-semibold">What we collect</h2>
        <p>
          Your name, phone number, email (optional), the type of appointment you&apos;re interested in, your
          preferred date/time and how you&apos;d like to be contacted. We do not ask for medical details on this form.
        </p>
        <h2 className="text-lg font-semibold">Why we use it</h2>
        <p>
          To respond to your request and arrange, confirm and remind you about your appointment. Our lawful basis
          is taking steps at your request before providing care, and our legitimate interest in running our
          appointment service. If you tick the feedback box, we&apos;ll send you one message after your visit
          asking about your experience — you can withdraw this at any time.
        </p>
        <h2 className="text-lg font-semibold">Who we share it with</h2>
        <p>
          Trusted service providers that help us run this service under contract: our hosting and database
          providers, our email provider and, if you choose WhatsApp, Meta (WhatsApp Business). We never sell your data.
        </p>
        <h2 className="text-lg font-semibold">How long we keep it</h2>
        <p>
          Appointment requests are deleted automatically after about {months} months. If you become a patient,
          your clinical records are kept separately under NHS / professional record-keeping rules.
        </p>
        <h2 className="text-lg font-semibold">Your rights</h2>
        <p>
          You can ask to see, correct or delete your information, or object to how we use it, by emailing us. You
          can also complain to the Information Commissioner&apos;s Office (ico.org.uk).
        </p>
      </div>
    </main>
  );
}
