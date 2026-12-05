# WhatsApp setup (official WhatsApp Business Cloud API)

WhatsApp is optional; email works without it. Allow **3–10 days**, because Meta must verify the business.
It must be done **with the clinic's details** (the clinic is the sender).

## What you need
- The clinic's Facebook / Meta Business account (**business.facebook.com**)
- A phone number that is **not** already used in the normal WhatsApp app
- The clinic's business documents (for verification)

## Steps
1. Go to **developers.facebook.com** → **My Apps** → **Create App** → choose **Business** type, then
   link it to the clinic's Business portfolio.
2. In the app, find **WhatsApp** → **Set up**.
3. **WhatsApp** → **API Setup** → **Add phone number** → verify it by SMS code.
4. Copy the **Phone number ID** → this is `WHATSAPP_PHONE_NUMBER_ID`.
5. **Create a permanent token:** business.facebook.com → **Settings** → **Users** → **System users** →
   **Add** (role Admin) → **Generate new token** → select your app → tick
   `whatsapp_business_messaging` and `whatsapp_business_management` → copy it → this is
   `WHATSAPP_ACCESS_TOKEN`. (The 24-hour "temporary token" on the API Setup page is for testing only.)
6. **Business verification:** Business settings → **Security Centre** → **Start verification**.
7. **Add a payment method** in WhatsApp Manager (Meta charges per message; utility messages cost a few pence in the UK).

## Create these message templates
WhatsApp Manager → **Message templates** → **Create template**. Category **Utility**, language **English (UK)**.
Names and the order of `{{ }}` values must match **exactly**:

| Template name | Body text (suggested) |
|---|---|
| `inquiry_received` | Hi {{1}}, thank you for contacting {{2}}. We've received your appointment request and will be in touch shortly. |
| `appointment_confirmed` | Hi {{1}}, your appointment is confirmed for {{2}} at {{3}}. Reply or call us if you need to change it. |
| `appointment_reminder` | Hi {{1}}, a reminder of your appointment on {{2}} at {{3}}. Please call us if you can't make it. |
| `review_request` | Hi {{1}}, thank you for visiting {{2}}. If you have a moment, we'd value your honest review: {{3}} |
| `staff_new_inquiry` | New enquiry: {{1}} is interested in {{2}}. Open: {{3}} |

`review_request` may be classed as **Marketing** by Meta. That's fine; it's only sent to patients who opted in.

## Add to Vercel
`WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_TEMPLATE_LANG=en_GB` and, optionally,
`STAFF_WHATSAPP_NUMBER` (e.g. `+447700900123`). Then **Redeploy**.

Patients who choose **WhatsApp** on the form get WhatsApp messages. Staff can also tap the
**WhatsApp** button on an enquiry to chat from their own phone.
