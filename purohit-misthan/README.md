# Purohit Misthan Bhandar website

A fast, mobile-first static website for Purohit Misthan Bhandar, Goluwala, plus a printable table menu at `/menu/` and a QR code that points to it.

Stack: Vite + vanilla JS + plain CSS, plus Three.js for the hero.

**3D thali:** the page first shows a zero-weight CSS/SVG thali. After the page has loaded, phones and laptops with a real GPU swap in a WebGL thali (`src/thali3d.js`, ~138 KB gzipped, loaded lazily): steel plate on a banana leaf, boondi ladoos, samosa with steam, kaju barfi and chutney. It turns slowly, tilts with the mouse, and spins when you swipe it sideways. It is skipped on data-saver, very low-memory phones, devices without a GPU, and when "reduce motion" is on. Add `?3d` to the URL to force it on. All text, prices and photos are in one file and are rendered to static HTML at build time.

## Run it

```bash
cd purohit-misthan
npm install
npm run dev        # http://localhost:5173 (also open http://<your-laptop-ip>:5173 on your phone with: npm run dev -- --host)
npm run build      # production build in dist/ + QR code, robots.txt, sitemap.xml
npm run preview    # serve the built site
npm test           # checks the table-booking WhatsApp message
```

## Change content (no coding needed)

Everything lives in **`src/data/content.json`**:

| What | Where in the file |
|---|---|
| Phone, WhatsApp, Maps link, rating, review count | `business` |
| Address, hours, founding year, owner, Instagram, Facebook | `business.address`, `hours`, `foundedYear`, `ownerName`, `instagram`, `facebook`. Leave as `null` and the site shows "Call karke poochein" (social links are hidden). |
| Menu and prices | `menu`: change a number to change a price; add `{ "name": "...", "price": 50 }` to add an item. A category with no items shows its `note` and a call button (used for Mithai & Namkeen). |
| Bestseller cards | `bestsellers` (`price: null` shows "Rate pe call karein") |
| Reviews | `reviews` (set `stars` to the real star rating of each review) |
| WhatsApp pre-filled messages | `whatsappMessages` |
| Your credit in the footer | `madeBy`, `madeByUrl` |
| Live website address (used for SEO tags, sitemap and the QR code) | `siteUrl` |

Save the file; the dev server reloads by itself.

## Change photos

1. Put real photos in `public/images/` (for example `counter.jpg`, `interior.jpg`, `samosa.jpg`).
2. Run `npm run images`. This makes small, fast `.webp` copies (`counter.webp` at 1280px and `counter-sm.webp` at 640px).
3. In `content.json` → `images`, change `src` to the new file, e.g. `"/images/counter.webp"`, and update the `alt` text.

The current images are SVG illustrations used as placeholders. `public/og.png` (the preview image shown when the link is shared on WhatsApp) is generated from `scripts/og.svg`. If the rating changes, edit that file and run:
`node -e "require('sharp')('scripts/og.svg').png().toFile('public/og.png')"`

## QR code for tables

`npm run build` writes `dist/menu-qr.png` (and a copy at `public/menu-qr.png`) pointing to `<siteUrl>/menu/`.
**Set `siteUrl` to the real address first, then rebuild,** or the QR will point to the wrong place. Print `/menu/` from any browser (it has a Print button and a print layout).

## Deploy

The site is inside the `purohit-misthan/` folder of this repo, so set that as the base/root directory.

### Netlify (recommended, free)
1. Push this repo to GitHub.
2. app.netlify.com → **Add new site → Import an existing project** → pick the repo.
3. **Base directory:** `purohit-misthan`. Build command `npm run build`, publish directory `dist` (both are read from `netlify.toml`).
4. Deploy. You get a URL like `https://something.netlify.app`. Rename it under **Site configuration → Change site name**.
5. Put the final URL into `siteUrl` in `content.json`, commit, push. Netlify rebuilds and the QR code now points to the right place.

Without GitHub: run `npm run build` and drag the `dist` folder onto app.netlify.com/drop.

### Vercel
1. vercel.com → **Add New → Project** → import the repo.
2. **Root Directory:** `purohit-misthan`. Framework preset: Vite (auto-detected). Build `npm run build`, output `dist`.
3. Deploy, then set `siteUrl` as above.

## Custom domain (e.g. purohitmisthan.in)

1. Buy the domain (GoDaddy, Hostinger, Namecheap, etc.).
2. **Netlify:** Domain management → Add a domain → follow the DNS steps (either switch nameservers to Netlify, or add an `A` record `@ → 75.2.60.5` and a `CNAME` `www → <yoursite>.netlify.app`).
   **Vercel:** Project → Settings → Domains → add it, then add the `A` / `CNAME` records Vercel shows.
3. HTTPS is issued automatically within a few minutes to an hour.
4. Update `siteUrl` in `content.json`, push, and reprint the QR code.
5. Add the website to the Google Business Profile (Edit profile → Contact → Website).

## Files

```
content in        src/data/content.json
page template     index.html, menu/index.html   ({{tokens}} filled from content.json)
renderer          src/render.js (runs at build time)
styles            src/style.css
interactions      src/main.js (nav, reveal, thali tilt, carousel, map, booking)
3D hero           src/thali3d.js (Three.js, lazy-loaded)
booking message   src/booking.js (+ scripts/booking.test.mjs)
build extras      scripts/postbuild.mjs (QR, robots, sitemap), scripts/optimize-images.mjs
```
