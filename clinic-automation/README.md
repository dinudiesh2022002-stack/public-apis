# Clinic Appointment Automation

A booking-enquiry system for clinics: a public appointment request page, a secure staff
dashboard, and automatic messages (staff alerts, patient acknowledgements, confirmations,
appointment reminders, review requests and old-data deletion).

Built with **Next.js 16**, **Supabase** (PostgreSQL + logins), **Resend** (email) and the
**official WhatsApp Business Cloud API**, hosted on **Vercel**.

| Guide | What it's for |
|---|---|
| [docs/SETUP-GUIDE.md](docs/SETUP-GUIDE.md) | Click-by-click setup, from zero to live |
| [docs/WHATSAPP-SETUP.md](docs/WHATSAPP-SETUP.md) | Connecting official WhatsApp messages |
| [docs/COMPLIANCE-UK.md](docs/COMPLIANCE-UK.md) | UK GDPR checklist before real patient data |
| [docs/NEW-CLIENT-CHECKLIST.md](docs/NEW-CLIENT-CHECKLIST.md) | Setting this up for each new clinic |

## Features
- Mobile-friendly booking form with validation, spam protection and consent
- "Open now / Closed — opens Monday 09:00" banner from the clinic's opening hours
- Staff dashboard: counters, status tabs, search, mobile card view
- Statuses: New → Contacted → Appointment Confirmed → Completed / Cancelled
- Internal notes and a full activity history per enquiry
- Staff can add phone / walk-in enquiries
- Roles: **Admin** (manages team) and **Staff**; database-level security (RLS)
- Automatic: staff alert, patient acknowledgement, confirmation, reminder,
  "not contacted yet" staff digest, Google review request (opt-in), retention clean-up
- Every message logged (sent / failed / skipped)
- **Demo mode** with sample data for sales demos — no database needed

## Folder map
```
src/config/clinic.ts        ← clinic name, phone, services, opening hours (edit per client)
src/app/page.tsx            ← public booking page
src/app/privacy/            ← privacy notice (template)
src/app/login/              ← staff login
src/app/dashboard/          ← staff dashboard pages
src/app/actions/            ← secure server code for forms
src/app/api/cron/reminders/ ← the automatic timer
src/lib/                    ← database access, validation, messaging, time helpers
supabase/migrations/        ← database setup SQL
```

## Commands
```bash
npm install          # first time only
npm run dev          # run on your computer at http://localhost:3000
npm test             # unit tests
npm run lint         # code checks
npm run build        # production build
```
To try it without a database, create `.env.local` with `DEMO_MODE=true` (demo password locally: `demo1234`).
