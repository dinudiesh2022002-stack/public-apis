import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { business } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How this demo website handles information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main id="main" className="min-h-screen bg-cream">
      <div className="border-b border-line">
        <div className="container-x flex h-20 items-center justify-between">
          <Link href="/" aria-label="Back to home"><Logo /></Link>
          <Link href="/" className="inline-flex items-center gap-2 text-[0.92rem] font-medium text-navy hover:text-powder-deep">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to home
          </Link>
        </div>
      </div>
      <article className="container-x max-w-3xl py-20">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-5 text-[2.6rem] font-medium leading-tight sm:text-[3.2rem]">Privacy Policy</h1>
        <div className="mt-6 rounded-xl bg-peach-soft/70 px-5 py-4 text-[0.92rem] leading-relaxed text-navy/85">
          <strong>Placeholder.</strong> This page is part of a design demo. Replace it with the practice&rsquo;s
          reviewed privacy policy and HIPAA Notice of Privacy Practices before launch.
        </div>
        <div className="mt-10 space-y-6 text-[1.02rem] leading-[1.8] text-navy/80">
          <h2 className="text-[1.6rem] font-medium text-navy">Information on this demo site</h2>
          <p>
            The appointment request form on this demo runs entirely in your browser. It checks that fields are filled
            in correctly, but it does not send, store or share anything you type.
          </p>
          <h2 className="text-[1.6rem] font-medium text-navy">Third-party content</h2>
          <p>
            The location map is provided by Google Maps and loads only when you scroll to it. Links to social media
            and to brident.com open those sites, which have their own privacy policies.
          </p>
          <h2 className="text-[1.6rem] font-medium text-navy">Contact</h2>
          <p>
            For questions about your records or the practice&rsquo;s privacy practices, contact the office at{" "}
            <a href={business.phone.href} className="font-medium text-navy underline underline-offset-4">{business.phone.display}</a>{" "}
            or visit{" "}
            <a href={business.officialSite} className="font-medium text-navy underline underline-offset-4" target="_blank" rel="noopener noreferrer">brident.com</a>.
          </p>
        </div>
      </article>
    </main>
  );
}
