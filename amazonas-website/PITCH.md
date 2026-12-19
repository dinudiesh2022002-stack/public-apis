# Amazonas — website concept & Instagram pitch

## Business
- Amazonas | Venezuelan Food in Austin — @amazonasfoodatx (3,136 followers, 1,260 posts)
- Venezuelan restaurant: arepas, tequeños, empanadas, cachapas, pabellón. Breakfast · Lunch · Dinner, pasapalos & catering
- Instagram bio: 13702 Thermal Dr, Austin TX 78728 · Lun–Sáb 8am–9pm, Dom 9am–9pm · orders (737) 775-6901
- New food truck at 13702 Thermal Dr ("¡Ahora somos 2 en Austin!")
- Same family: Amazonas Latin Market (amazonaslatinmarket.com), Artisan Finger (catering trays)
- Posts and flyers are in Spanish, so the audience is mostly Spanish-speaking

## Their current site (food.amazonaslatinmarket.com)
- WordPress + slider; ordering goes to Toast
- About 7 s to load on a phone, ~119 requests, 3 MB+
- **Contact details don't match Instagram:**

  | | Website | Instagram |
  |---|---|---|
  | Address | 10901 Domain Dr | 13702 Thermal Dr |
  | Phone | 737-537-3137 | 737-775-6901 |
  | Sunday | Closed | 9am–9pm |

  DoorDash/MapQuest list a third address: 15630 Vision Dr, Pflugerville.
- No catering/pasapalos section, no Christmas menu, no promo, English only, no meta description

## Concept demo
- Live: https://amazonas-concept-demo.vercel.app (Vercel project `amazonas-concept-demo`)
- Pages: Home, menu.html, catering.html. Edit `build.py` and run `python3 build.py` to regenerate them; redeploy by pointing the Vercel fetch script at the new commit.
- Reviews and the "Nuestra historia" text are labeled samples: swap in real Google reviews and the owner's story before going live.
- Source: `amazonas-website/index.html` (single file, Unsplash placeholder photos)
- Spanish first with an EN toggle; Christmas menu, $0.99 promo, catering trays + request form; Call / Directions / Order bar on phones
- Has a visible "Concepto no oficial" notice + `noindex`. Remove both only after the owner says yes.
- **Confirm with the owner:** which location is current (Thermal Dr / Vision Dr / Domain Dr), phone, hours,
  menu prices and dish descriptions (taken from their flyers; descriptions written by us), photos

## Pitch plan (Instagram DM)
They already **saw** the first DM and did not reply. Don't ask "did you see my message?".
The next message has to bring something useful on its own: the address/phone mismatch + the demo link.

### Step 1 — send now (Spanish, link included)
> ¡Hola equipo Amazonas! 🇻🇪 Me encantó el menú de Navidad 😍
>
> Una cosa que noté: su web (food.amazonaslatinmarket.com) todavía muestra 10901 Domain Dr y otro teléfono, mientras que en Instagram dice 13702 Thermal Dr y (737) 775-6901. Algunos clientes podrían ir al lugar equivocado.
>
> Les hice un concepto de cómo podría verse una web nueva, rápida en el celular, en español e inglés, con el menú de Navidad, la promo de tequeños y los pedidos de catering 👉 https://amazonas-concept-demo.vercel.app
>
> Es gratis verlo, sin compromiso. ¡Cualquier cosa me dicen!

English version (if they reply in English):
> Hi Amazonas team! 🇻🇪 Loved the Christmas menu 😍
>
> Quick heads-up: your website (food.amazonaslatinmarket.com) still shows 10901 Domain Dr and a different phone number, while Instagram says 13702 Thermal Dr and (737) 775-6901. Some customers might end up at the wrong place.
>
> I put together a concept of what a new site could look like — fast on phones, Spanish + English, with the Christmas menu, the tequeño promo and catering requests 👉 https://amazonas-concept-demo.vercel.app
>
> Free to look, no strings attached. Let me know what you think!

Don't call the old site bad. The mismatch is a fact that helps them; say only that.

### Step 2 — no reply in 2–3 days
Reply to one of their Stories (a Story reply lands in the main inbox more often than a request), or send:
> ¡Hola! Les dejo un video cortito de cómo se ve en el celular 👇 Las fotos son de ejemplo, iría con las suyas.

Attach a 20–30 s phone screen recording: hero swipe → menú → Navidad → catering.

### Step 3 — still nothing
Email the Step 1 text (a bit more formal) to restaurante@amazonaslatinmarket.com.
Christmas items are the hook; after New Year, lead with catering and the promo instead.

### If they ask about price
Don't quote in the first message. Ask on a 10-minute call what they need (own photos, which
location(s), online ordering through Toast as now, Spanish/English), then offer a package.
