// Build-time renderer: turns content.json into static HTML so the page is fast and SEO-friendly.
// Used by vite.config.js (runs in Node, not in the browser).
import { readFileSync } from 'node:fs';

export const loadContent = (path) => JSON.parse(readFileSync(path, 'utf8'));

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function render(c) {
  const b = c.business;
  const ph = c.placeholderText;
  const wa = (msg) => `https://wa.me/${b.whatsapp}?text=${encodeURIComponent(msg)}`;
  const price = (p, alt = 'Rate pe call karein') => (p == null ? alt : `₹${p}`);
  const img = (key, attrs = '') => {
    const i = c.images[key];
    return `<img src="${esc(i.src)}" alt="${esc(i.alt)}" loading="lazy" decoding="async" ${attrs}>`;
  };
  const stars = (n = 5) => `<span class="stars" role="img" aria-label="${n} stars">${'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z"/></svg>'.repeat(n)}</span>`;
  const itemCount = c.menu.reduce((n, m) => n + m.items.length, 0);

  const menuCard = (m) => `
    <article class="menu-card" data-tilt>
      <div class="menu-card__frame">
        <h3 class="menu-card__title">${esc(m.category)}</h3>
        ${m.items.length ? `<ul class="menu-list">${m.items.map((it) => `
          <li><span>${esc(it.name)}</span><i aria-hidden="true"></i><b>${price(it.price)}</b></li>`).join('')}
        </ul>` : `<p class="menu-card__note">${esc(m.note || 'Rate ke liye call karein')}</p>
        <a class="btn btn--ghost" href="tel:${b.phoneTel}">Call: ${esc(b.phoneDisplay)}</a>`}
      </div>
    </article>`;

  const tokens = {
    name: esc(b.name),
    nameHi: esc(b.nameHi),
    town: esc(b.town),
    phoneDisplay: esc(b.phoneDisplay),
    phoneTel: b.phoneTel,
    rating: b.rating,
    reviewCount: b.reviewCount,
    itemCount: `${Math.floor(itemCount / 5) * 5}+`,
    mapsUrl: esc(b.mapsUrl),
    mapsEmbed: esc(`https://www.google.com/maps?q=${encodeURIComponent(b.mapsEmbedQuery)}&output=embed`),
    address: esc(b.address ?? `${b.town}, ${b.district}, ${b.state} · Address: ${ph}`),
    hours: esc(b.hours ?? ph),
    priceRange: esc(b.priceRangeText),
    waOrder: esc(wa(c.whatsappMessages.order)),
    waBulk: esc(wa(c.whatsappMessages.bulk)),
    waGeneral: esc(wa(c.whatsappMessages.general)),
    whatsapp: b.whatsapp,
    siteUrl: c.siteUrl,
    year: new Date().getFullYear(),
    madeBy: c.madeByUrl ? `<a href="${esc(c.madeByUrl)}">${esc(c.madeBy)}</a>` : esc(c.madeBy),
    founded: b.foundedYear ? `Since ${b.foundedYear}` : '',
    imgCounter: img('counter', 'width="640" height="480"'),
    imgInterior: img('interior', 'width="480" height="360"'),
    social: [b.instagram && `<a href="${esc(b.instagram)}" rel="noopener">Instagram</a>`, b.facebook && `<a href="${esc(b.facebook)}" rel="noopener">Facebook</a>`].filter(Boolean).join(' · '),

    bestsellers: c.bestsellers.map((s) => `
      <article class="dish" data-tilt>
        <div class="dish__img">${img(s.image, 'width="320" height="240"')}</div>
        <div class="dish__body">
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.desc)}</p>
          <span class="dish__price">${price(s.price)}</span>
        </div>
      </article>`).join(''),

    menuCards: c.menu.map(menuCard).join(''),

    reviews: c.reviews.map((r) => `
      <figure class="review" data-reveal>
        ${stars(r.stars ?? 5)}
        <blockquote>“${esc(r.text)}”</blockquote>
        <figcaption><b>${esc(r.author)}</b> · Google review</figcaption>
      </figure>`).join(''),

    printMenu: c.menu.map((m) => `
      <section class="pm-cat">
        <h2>${esc(m.category)}</h2>
        ${m.items.length ? `<ul>${m.items.map((it) => `<li><span>${esc(it.name)}</span><i></i><b>${price(it.price)}</b></li>`).join('')}</ul>`
          : `<p>${esc(m.note || 'Rate ke liye call karein')}</p>`}
      </section>`).join(''),

    jsonLd: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: b.name,
      alternateName: b.nameHi,
      url: c.siteUrl,
      telephone: b.phoneTel,
      image: `${c.siteUrl}/og.png`,
      servesCuisine: ['Indian', 'Mithai', 'Chaat', 'Snacks'],
      priceRange: '₹',
      hasMap: b.mapsUrl,
      menu: `${c.siteUrl}/menu/`,
      address: {
        '@type': 'PostalAddress',
        ...(b.address && { streetAddress: b.address }),
        addressLocality: b.town,
        addressRegion: b.state,
        addressCountry: 'IN',
      },
      aggregateRating: { '@type': 'AggregateRating', ratingValue: b.rating, reviewCount: b.reviewCount, bestRating: 5 },
      ...(b.hours && { openingHours: b.hours }),
      ...([b.instagram, b.facebook].some(Boolean) && { sameAs: [b.instagram, b.facebook].filter(Boolean) }),
    }).replace(/</g, '\\u003c'),
  };

  return (html) => html.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in tokens ? tokens[k] : m));
}
