# Kanha Properties website

A one-page site for Kanha Properties (Deepak Aggarwal), Ridhi Sidhi Enclave, Sri Ganganagar.
Plain HTML, CSS and JavaScript with a Three.js 3D hero. No build step, no backend.

## Files

- `index.html`: the page
- `style.css`: design and phone layout
- `app.js`: menu, WhatsApp/email forms, scroll reveals, card tilt, map
- `scene.js`: 3D township in the hero (Three.js r160, kept in `vendor/`)
- `img/`: representative photos from Unsplash. Replace them with real property photos.
- `test/form.test.js`: checks the forms build the right WhatsApp messages

## Run locally

```bash
python3 -m http.server 8765
# open http://localhost:8765
node test/form.test.js   # needs the server above and Playwright
```

## Put it online

Upload this folder as is to Netlify (drag and drop), Vercel, GitHub Pages or any web host.

## How enquiries work

Every form and button opens WhatsApp (+91 94140 15140) with the message already written.
"Or send by email" opens an email to daadeepak3@gmail.com. Nothing is stored on the site.

## To fill in later

- Real property listings and photos (cards now link to WhatsApp per category)
- Full opening hours (only "open till 8 PM" is known)
- Logo, a photo of Deepak ji, RERA number if any
