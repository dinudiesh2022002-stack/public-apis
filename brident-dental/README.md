# Brident Dental & Orthodontics — Austin (design concept)

A single-page marketing site concept for the Brident office at 2400 East Oltorf Street, Austin, TX.
Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint     # TypeScript check
```

## Structure

```
app/            layout (fonts, metadata, Dentist JSON-LD), page, privacy, sitemap, robots, icon
components/     Header, Hero, ServiceNavigation, AboutSection, ServicesSection, WhyChooseUs,
                PatientExperience, Testimonials, AppointmentSection, LocationSection, Footer,
                MobileActionBar, ui/ (Button, Logo, Reveal), icons/ (service + social line icons)
lib/site.ts     every business fact, service, nav item and piece of repeated copy
public/images   licensed Unsplash photos, resized to WebP
```

## Design system

| Token | Hex | Use |
| --- | --- | --- |
| `powder` | `#8DB9F0` | Brand blue: accents, tints, icons |
| `lavender` | `#E9E8F8` | Section and panel backgrounds |
| `peach` | `#F5B69E` | Primary CTAs, underlines, small highlights |
| `navy` | `#172747` | Headings, body text, footer |
| `cream` | `#FFFEFC` | Page background |
| `mist` | `#EDF4FC` | Light-blue sections |
| `muted` | `#68738A` | Secondary text |
| `powder-deep` | `#3B67A8` | Accessible blue for buttons and links on white |

The headings use Playfair Display and the body text uses DM Sans, both loaded with `next/font`.

## Facts and placeholders

- Checked against the official location page on 2026-12-05: the address, the phone number, Tue–Fri hours (9 AM – 6 PM), Sun/Mon closed, walk-ins welcome, the services list, the dental plans line (including Medicaid and CHIP) and the official social profiles. **Saturday** appeared only as an unlabeled "Today 8 AM – 4 PM" line, so the site shows "Call to confirm".
- **Placeholders to replace before launch:**
  - the wordmark in `components/ui/Logo.tsx` (it is not the official logo)
  - `SITE_URL` in `lib/site.ts`
  - the privacy policy page
  - "Learn more" links, which currently point to the official location page
- **Photography:** all photos are Unsplash stock used for illustration. None of them shows Brident staff, patients or premises, and the footer says so.
- **Reviews:** `testimonials` in `lib/site.ts` is empty, so the section links to the office's Google reviews. Add genuine reviews, shared with permission, to show them. The site generates no rating or review schema.
- **Appointment form:** the form is a front-end demo with validation only. Nothing is sent or stored. Before it collects real requests, connect a HIPAA-appropriate booking provider with a signed BAA.
