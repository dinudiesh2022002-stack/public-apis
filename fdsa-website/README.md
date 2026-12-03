# Family Dentistry of San Antonio: website redesign

React 18 + Vite + Tailwind CSS v4 + Framer Motion + React Three Fiber (3D implant hero) + Lenis smooth scroll.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm test         # opening-hours + form-validation self-checks
```

## Pages
Home · About · Services (filter General/Cosmetic) · 16 service detail pages · Doctors · Patients (forms, virtual screening, missed-appointment policy) · Savings Club · Reviews · Contact (map, hours, appointment form) · 404

All business facts live in `src/data.js`. Edit there, not in the pages.

## Before launch: replace these placeholders
- **Doctor photos**: `photo: null` in `src/data.js`. The cards currently show initials with an amber "Photo placeholder" tag.
- **Patient reviews**: the amber "Verified review placeholder" cards on Home and Reviews. Use genuine Google reviews only.
- **Savings Club**: benefits, pricing and terms are not on the page yet. Add them once the practice confirms them.
- **Patient forms**: link each card on `/patients` to the real form (registration, patient forms, consent, HIPAA).
- **Missed appointment policy**: replace the summary with the practice's exact wording.
- **Appointment form**: demo only, nothing is sent (`src/components/AppointmentForm.jsx`). Connect a HIPAA-compliant booking or form backend.
- **Photos**: stock photos from Unsplash (free licence) in `public/img/`. Swap in real office photos when available.
- **Logo**: `public/favicon.svg` is a stand-in mark. Use the practice's real logo if it has one.

## Hosting note
This is a single-page app. On the host, rewrite all paths to `index.html` (Netlify `_redirects`: `/* /index.html 200`; Vercel does this automatically).
