# Setting up for a new clinic (about 2 hours once you've done it before)

1. **Copy the project:** GitHub → this repository → **Use this template** (or fork) → name it after the clinic.
2. **Edit `src/config/clinic.ts`** on GitHub (pencil icon ✏️): name, address, phone, email, services,
   opening hours, reply promise → **Commit changes**.
3. **New Supabase project** (London) → run the SQL → turn off sign-ups → create the owner login (Setup guide Part 3).
4. **New Vercel project** from the new repository → add the environment variables → deploy (Parts 2 and 5).
5. **Custom web address (optional):** Vercel → Settings → **Domains** → add e.g. `book.clinicname.co.uk`.
   The clinic's web person adds the DNS record Vercel shows.
6. **Email domain** in Resend for the clinic's domain.
7. **WhatsApp** (optional, start early: verification takes days).
8. Put a **"Book online"** button on the clinic's existing website that links to the booking page.
9. Run the **Part 6 tests** with the clinic's receptionist, then train staff (15 minutes).
10. Sign the **DPA** and complete the **COMPLIANCE-UK.md** list before going live.
