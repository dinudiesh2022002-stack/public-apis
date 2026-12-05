import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { SITE_URL, allServices, business, hours } from "@/lib/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const title = "Brident Dental & Orthodontics Austin | Family Dentist on East Oltorf";
const description =
  "Family dental care and orthodontics at 2400 East Oltorf Street, Austin, TX. General, pediatric, cosmetic and emergency dentistry, implants and braces. Walk-ins welcome. Call (512) 822-7275.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Brident Dental & Orthodontics Austin" },
  description,
  alternates: { canonical: "/" },
  keywords: [
    "dentist Austin TX",
    "family dentist Austin",
    "orthodontist Austin",
    "emergency dentist Austin",
    "pediatric dentist Austin",
    "East Oltorf dentist",
    "78741 dentist",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: business.name,
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "A dentist talking with a patient" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  formatDetection: { telephone: true },
  // Design concept: keep it out of search results so it never competes with brident.com
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#FFFEFC",
  width: "device-width",
  initialScale: 1,
};

/** Dentist structured data built only from verified facts — no ratings or reviews. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": `${SITE_URL}/#dentist`,
  name: business.name,
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: "+1-512-822-7275",
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  openingHoursSpecification: hours
    .filter((h) => h.opens && h.closes)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${h.day}`,
      opens: h.opens,
      closes: h.closes,
    })),
  medicalSpecialty: ["Dentistry", "Orthodontics", "PediatricDentistry"],
  availableService: allServices.map((name) => ({ "@type": "MedicalProcedure", name })),
  sameAs: [business.officialSite, business.social.instagram, business.social.facebook, business.social.youtube],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <div className="bg-navy px-4 py-2 text-center text-[0.78rem] leading-snug text-white/85">
          Design concept — not the official Brident website. To book, visit{" "}
          <a href="https://www.brident.com/" className="font-medium text-white underline underline-offset-2">
            brident.com
          </a>{" "}
          or call the office.
        </div>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
