import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { business, fullAddress } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, YouTubeIcon } from "@/components/icons/SocialIcons";

const quickLinks = [
  { label: "Home", href: "/#top" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Orthodontics", href: "/#orthodontics" },
  { label: "Contact", href: "/#location" },
];

const serviceLinks = [
  { label: "General Dentistry", href: "/#general-dentistry" },
  { label: "Cosmetic Dentistry", href: "/#cosmetic-dentistry" },
  { label: "Dental Implants", href: "/#dental-implants" },
  { label: "Pediatric Dentistry", href: "/#pediatric-dentistry" },
  { label: "Emergency Dental Care", href: "/#emergency-dental-care" },
];

const headingCls = "font-sans text-[0.78rem] font-medium uppercase tracking-[0.2em] text-powder-soft";
const linkCls = "text-white/75 transition-colors hover:text-white";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy pb-28 text-white sm:pb-10">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-powder/10 blur-3xl" />

      {/* Closing call to action */}
      <div className="container-x relative border-b border-white/10 py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <h2 className="max-w-2xl text-[2.2rem] font-medium leading-[1.08] text-white sm:text-[3rem]">
            Your family&rsquo;s smile, <span className="italic text-peach">in good hands.</span>
          </h2>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="/#appointment" className="inline-flex min-h-12 items-center justify-center rounded-full bg-peach px-6 font-medium text-navy transition-all hover:-translate-y-0.5 hover:bg-[#f2a689]">
              Book an Appointment
            </Link>
            <a href={business.phone.href} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-medium text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/10">
              <Phone className="h-4 w-4" aria-hidden /> {business.phone.display}
            </a>
          </div>
        </div>
      </div>

      <div className="container-x relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm leading-relaxed text-white/70">
            Comprehensive dental care for individuals and families in Austin — general dentistry, orthodontics,
            pediatric care and emergency visits under one roof.
          </p>
          <ul className="mt-7 flex gap-2" aria-label="Brident on social media">
            {[
              { href: business.social.instagram, label: "Instagram", Icon: InstagramIcon },
              { href: business.social.facebook, label: "Facebook", Icon: FacebookIcon },
              { href: business.social.youtube, label: "YouTube", Icon: YouTubeIcon },
            ].map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Brident on ${label} (opens in a new tab)`}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/5 ring-1 ring-white/15 transition-colors hover:bg-white hover:text-navy"
                >
                  <Icon className="h-[1.05rem] w-[1.05rem]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-labelledby="footer-quick" className="lg:col-span-2 lg:col-start-6">
          <h3 id="footer-quick" className={headingCls}>Quick Links</h3>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((l) => (
              <li key={l.label}><Link href={l.href} className={linkCls}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-services" className="lg:col-span-2">
          <h3 id="footer-services" className={headingCls}>Services</h3>
          <ul className="mt-5 space-y-3">
            {serviceLinks.map((l) => (
              <li key={l.label}><Link href={l.href} className={linkCls}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className={headingCls}>Contact</h3>
          <ul className="mt-5 space-y-3">
            <li className="text-white/75">{fullAddress}</li>
            <li><a href={business.phone.href} className={linkCls}>{business.phone.international}</a></li>
            <li>
              <a href={business.officialSite} target="_blank" rel="noopener noreferrer" className={`${linkCls} inline-flex items-center gap-1.5`}>
                brident.com <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x relative border-t border-white/10 pt-8">
        <div className="flex flex-col gap-4 text-[0.82rem] text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© {year} {business.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <a href={business.locationPage} target="_blank" rel="noopener noreferrer" className="hover:text-white">Official location page</a>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-[0.75rem] leading-relaxed text-white/40">
          Design concept / demo website — not the official Brident site. The wordmark is a temporary placeholder.
          Photographs are licensed stock images (Unsplash) used for illustration and do not show Brident staff,
          patients or premises. Confirm hours, services and coverage with the office.
        </p>
      </div>
    </footer>
  );
}
