# UK GDPR checklist — read BEFORE handling real patient data

> This is practical guidance, not legal advice. Have the clinic (or its adviser) review it.

## Who is who
- **The clinic = Data Controller.** It decides why the data is collected.
- **You (your agency) = Data Processor.** You run the system for them.
- **Supabase, Vercel, Resend, Meta = Sub-processors.**

## Must-do list
- [ ] **Sign a Data Processing Agreement (DPA)** between you and the clinic (UK GDPR Article 28).
- [ ] **Accept the DPAs** of Supabase, Vercel, Resend (and Meta if WhatsApp is used). They're in each
      dashboard's legal/privacy section. Paid plans are recommended for client work.
- [ ] Create the Supabase project in **London** and keep `vercel.json` region `lhr1`.
- [ ] Have the clinic review **/privacy** (`src/app/privacy/page.tsx`) and add the link to their website.
- [ ] Confirm the clinic is registered with the **ICO** (data protection fee). Most clinics already are.
- [ ] Keep the form **non-medical**: no symptoms or free-text health details. (Already designed this way.)
- [ ] Give each staff member their **own login**, and deactivate leavers on the **Team** page the same day.
- [ ] Agree the **retention period** (`RETENTION_DAYS`, default 365) with the clinic.
- [ ] Turn **off** public sign-ups in Supabase (Setup guide 3b).
- [ ] Turn on **2-factor authentication** for your GitHub, Vercel and Supabase accounts.
- [ ] Have a **breach plan**: if data leaks, the clinic must tell the ICO within **72 hours**. Tell the clinic immediately.
- [ ] Review messages: send only to people who opted in, include no incentives, and never send only to happy patients.

## Already built in
- Database security rules: the public can't read anything, staff can't delete, only admins manage the team
- All secret keys stay on the server (environment variables)
- Server-side validation and spam protection on every form
- Automatic deletion of old enquiries
- Audit trail (who changed what, when) and a log of every message sent
- Security headers (no framing, HSTS, etc.)
