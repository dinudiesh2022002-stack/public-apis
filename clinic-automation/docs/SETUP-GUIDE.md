# Setup guide (for beginners)

You don't need to write code. You'll create a few free accounts, copy some values, and click "Deploy".
Do the parts in order. ⏱ Total: about 1–2 hours.

> **Words you'll see**
> - **Repository (repo):** the folder of code stored on GitHub.
> - **Deploy:** put the website on the internet.
> - **Environment variable:** a private setting (like a password) stored on Vercel, not in the code.
> - **Secret key:** a password for computers. Never share it or paste it in chat or email.

---

## Part 1 — Create accounts (free)

| # | Website | What to do | You should see |
|---|---|---|---|
| 1 | **github.com** | Click **Sign up**, create an account. | Your GitHub home page |
| 2 | **vercel.com** | Click **Sign Up** → **Continue with GitHub** → allow access. Choose the **Hobby** plan. | Vercel dashboard |
| 3 | **supabase.com** | Click **Start your project** → **Continue with GitHub**. | Supabase dashboard |
| 4 | **resend.com** | Click **Get Started**, sign up with email. | Resend dashboard |

> Vercel Hobby is free but **for non-commercial use only**. When a clinic pays you, upgrade that
> project to **Pro ($20/month)**. Supabase free projects pause after 1 week without use, so use
> **Pro ($25/month)** for a paying clinic.

---

## Part 2 — Put the DEMO online (no database yet)

This gives you a live link to show clinics, filled with sample data.

1. Open **vercel.com** → click **Add New…** → **Project**.
2. Find the repository with this code → click **Import**.
3. **Root Directory:** click **Edit** → choose the `clinic-automation` folder → **Continue**.
4. Open **Environment Variables** and add these (Name → Value):
   - `DEMO_MODE` → `true`
   - `DEMO_PASSWORD` → a password you choose (you'll type this on the staff login page)
5. Click **Deploy**. Wait 1–2 minutes.
6. ✅ You'll see "Congratulations!" and a link like `https://clinic-automation-xxxx.vercel.app`.
7. Open the link → you'll see the booking page. Open `/login` at the end of the link, type any email
   plus your demo password → you'll see the dashboard.

> The demo resets now and then, and it sends no real messages. Use made-up details only.

---

## Part 3 — Create the real database (Supabase)

1. Open **supabase.com/dashboard** → **New project**.
2. Fill in:
   - **Name:** the clinic's name, e.g. `brightsmile`
   - **Database Password:** click **Generate a password** and save it in a password manager
   - **Region:** **West EU (London)** ← important for UK clinics (data stays in the UK)
3. Click **Create new project**. Wait about 2 minutes until it says the project is ready.

### 3a. Create the tables and security rules
1. In the left menu, click **SQL Editor**.
2. Click **+ New query** (or "New SQL snippet").
3. Open the file `supabase/migrations/001_initial_schema.sql` from this project, copy **all** of it,
   and paste it into the editor.
4. Click **Run** (bottom right).
5. ✅ You should see **"Success. No rows returned"**.

### 3b. Turn OFF public sign-ups (important for security)
1. Left menu → **Authentication** → **Sign In / Providers** (or **Providers**).
2. Find **Allow new users to sign up** → switch it **OFF** → **Save**.
   This means only you can create staff logins.

### 3c. Create the first admin login (the clinic owner or you)
1. Left menu → **Authentication** → **Users** → **Add user** → **Create new user**.
2. Enter an email and a strong password, and tick **Auto Confirm User**.
3. Click **Create user**.
4. ✅ The **first** user automatically becomes **Admin**. Add other staff later from the dashboard's
   **Team** page.

### 3d. Copy your keys
1. Left menu → **Project Settings** (gear icon) → **Data API**. Copy the **Project URL**.
2. **Project Settings** → **API Keys**:
   - Copy the **Publishable key** (starts with `sb_publishable_`).
   - Under **Secret keys**, click to reveal and copy the **secret key** (starts with `sb_secret_`).
   (If you only see "anon" and "service_role" keys, use **anon** as publishable and
   **service_role** as secret.)

---

## Part 4 — Email (Resend)

1. In **resend.com** → **API Keys** → **Create API Key** → name it `clinic` → **Add**. Copy the key (starts with `re_`).
2. **Sending to patients needs a domain you control** (e.g. the clinic's website domain):
   **Domains** → **Add Domain** → type the domain → Resend shows some DNS records → whoever manages
   the clinic's website adds those records → click **Verify**. ✅ Status shows **Verified**.
3. Just testing? Use `EMAIL_FROM=onboarding@resend.dev`. Resend then only delivers to **your own** signup email.

---

## Part 5 — Connect everything in Vercel

1. **vercel.com** → open your project → **Settings** → **Environment Variables**.
2. **Delete** `DEMO_MODE` and `DEMO_PASSWORD` (for a real clinic).
3. Add these (see `.env.example` for the full list):

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | your site link, e.g. `https://clinic-automation-xxxx.vercel.app` (no `/` at the end) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |
| `SUPABASE_SECRET_KEY` | Supabase secret key |
| `CRON_SECRET` | any long random text, e.g. 40 letters and numbers |
| `RESEND_API_KEY` | Resend key |
| `EMAIL_FROM` | e.g. `BrightSmile Dental <bookings@clinicdomain.co.uk>` |
| `STAFF_NOTIFY_EMAILS` | reception email(s), separated by commas |
| `GOOGLE_REVIEW_URL` | the clinic's Google review link (optional) |

4. Go to **Deployments** → on the newest deployment click **⋯** → **Redeploy** → **Redeploy**.
5. ✅ After about a minute, the site uses the real database.

---

## Part 6 — Test it (10 minutes)

1. Open the booking page on your phone. Submit a request with **your own** name, phone and email.
   - ✅ You see "Thank you!"
   - ✅ The staff email address gets "New enquiry"
   - ✅ Your email gets "We've received your request"
2. Go to `/login` → sign in with the admin user from 3c.
   - ✅ Your request is at the top with status **New**.
3. Open it → choose **Confirmed** → pick a time tomorrow → **Save status**.
   - ✅ You get a confirmation email, and **Messages sent** shows **sent**.
4. **Team** → add a staff member → log in as them in a private browser window.
   - ✅ They can see enquiries but not the Team page.

If a message shows **failed**, the reason is written underneath it (usually a wrong key or an unverified domain).

---

## Automatic reminders (the timer)

`vercel.json` tells Vercel to run `/api/cron/reminders` **once a day at 07:00 UTC** (that's 07:00 or 08:00 UK time).
The free Hobby plan allows only once a day. On **Pro** you can run it hourly: change
`"schedule": "0 7 * * *"` to `"schedule": "0 * * * *"`.

Each run it:
1. emails staff a list of enquiries still **New** after `FOLLOWUP_AFTER_HOURS`
2. reminds patients whose appointment is within `REMINDER_WINDOW_HOURS`
3. sends a Google review request after **Completed** (only if the patient ticked the box)
4. deletes enquiries older than `RETENTION_DAYS`

To check it: Vercel project → **Settings** → **Cron Jobs** → **Run**.

---

## Problems?

| You see | Fix |
|---|---|
| "Setup needed" | A Supabase variable is missing. Check Part 5, then redeploy. |
| Can't log in | Check the user exists in Supabase → Authentication → Users and is confirmed. |
| Logged in but sent back to the login page | The profile row is missing or deactivated: Supabase → Table Editor → `profiles`. |
| Emails "skipped" | `RESEND_API_KEY` / `EMAIL_FROM` / `STAFF_NOTIFY_EMAILS` not set. |
| Emails "failed" | The domain isn't verified in Resend, or `EMAIL_FROM` uses another domain. |
