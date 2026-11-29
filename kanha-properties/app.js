// Page behaviour: menu, WhatsApp links, forms, reveals, card tilt, lazy map.
const WA = '919414015140';
const waLink = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

document.getElementById('yr').textContent = new Date().getFullYear();

// Pre-filled WhatsApp messages on every [data-wa] link.
document.querySelectorAll('[data-wa]').forEach((a) => {
  a.href = waLink(a.dataset.wa);
  a.target = '_blank';
  a.rel = 'noopener';
});

// Mobile menu.
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const setMenu = (open) => {
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.classList.toggle('open', open);
};
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Nav shadow after scrolling.
const nav = document.getElementById('nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20), { passive: true });

// Hero quick finder -> WhatsApp.
document.getElementById('enquire').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `Namaste Deepak ji, property ke baare mein baat karni hai.\nI want to: ${f.get('intent')}\nProperty: ${f.get('type')}\nBudget: ${f.get('budget')}`;
  open(waLink(msg), '_blank', 'noopener');
});

// Contact form -> WhatsApp, with an email fallback built from the same fields.
const form = document.getElementById('contact');
const err = document.getElementById('formErr');
const mailAlt = document.getElementById('mailAlt');
const compose = () => {
  const f = new FormData(form);
  return `Namaste Deepak ji,\nName: ${f.get('name').trim()}\nPhone: ${f.get('phone').trim()}\n${f.get('msg').trim()}`;
};
form.addEventListener('input', () => {
  mailAlt.href = `mailto:daadeepak3@gmail.com?subject=${encodeURIComponent('Property enquiry')}&body=${encodeURIComponent(compose())}`;
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.elements.name, phone = form.elements.phone;
  const digits = phone.value.replace(/\D/g, '');
  name.setAttribute('aria-invalid', !name.value.trim());
  phone.setAttribute('aria-invalid', digits.length < 10);
  if (!name.value.trim()) { err.textContent = 'Please enter your name.'; return name.focus(); }
  if (digits.length < 10) { err.textContent = 'Please enter a 10 digit phone number.'; return phone.focus(); }
  err.textContent = '';
  open(waLink(compose()), '_blank', 'noopener');
});

// Scroll reveals.
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// 3D tilt on property cards (mouse/pen only; touch phones keep native swipe).
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--ry', `${x * 12}deg`);
      card.style.setProperty('--rx', `${-y * 10}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--rx', '0deg');
    });
  });
}

// Google map loads only when asked or when it scrolls near, so the page stays light.
const map = document.getElementById('map');
const loadMap = () => {
  if (map.querySelector('iframe')) return;
  const f = document.createElement('iframe');
  f.src = map.dataset.src;
  f.title = 'Kanha Properties on Google Maps';
  f.loading = 'lazy';
  f.referrerPolicy = 'no-referrer-when-downgrade';
  map.replaceChildren(f);
};
map.querySelector('.map-load').addEventListener('click', loadMap);
new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { loadMap(); o.disconnect(); } }, { rootMargin: '300px' }).observe(map);
