import { bookingLink } from './booking.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover)').matches;

/* Mobile nav */
const toggle = $('.nav__toggle');
const links = $('#nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.addEventListener('click', (e) => e.target.closest('a') && (links.classList.remove('open'), toggle.setAttribute('aria-expanded', false)));

/* Section reveal */
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -10% 0px' });
$$('[data-reveal]').forEach((el) => io.observe(el));

/* Hero thali: pointer/touch tilt + scroll shrink */
const thali = $('#thali');
const stage = $('.hero__art');
if (!reduced && thali) {
  const tilt = (x, y) => {
    thali.style.setProperty('--rx', `${(-y * 14).toFixed(1)}deg`);
    thali.style.setProperty('--rz', `${(x * 18).toFixed(1)}deg`);
  };
  addEventListener('pointermove', (e) => tilt(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5), { passive: true });
  // Phone tilt (works without permission on Android Chrome; iOS needs a permission prompt, so it simply stays on idle sway)
  addEventListener('deviceorientation', (e) => e.gamma != null && tilt(Math.max(-1, Math.min(1, e.gamma / 40)) / 2, Math.max(-1, Math.min(1, (e.beta - 45) / 40)) / 2), { passive: true });
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const p = Math.min(scrollY / innerHeight, 1);
      stage.style.setProperty('--ps', (1 - p * 0.25).toFixed(3));
      ticking = false;
    });
  }, { passive: true });

  // Upgrade to the WebGL thali after first paint, skipping data-saver and very low-memory phones.
  // If WebGL fails, the CSS thali above simply stays.
  // Software-rendered WebGL (no GPU) would freeze the page, so those devices keep the CSS thali. Add ?3d to force it.
  const gl = document.createElement('canvas').getContext('webgl');
  const info = gl?.getExtension('WEBGL_debug_renderer_info');
  const gpu = gl && !/swiftshader|llvmpipe|software/i.test(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '');
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  if ((gpu || /[?&]3d\b/.test(location.search)) && !navigator.connection?.saveData && (navigator.deviceMemory ?? 4) >= 2) {
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 300));
    const start = () => idle(() => import('./thali3d.js').then((m) => m.mount(stage)).catch(() => {}));
    document.readyState === 'complete' ? start() : addEventListener('load', start);
  }
}

/* Card pointer tilt (±8°) */
if (!reduced && finePointer) {
  $$('.dish[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--ty', `${(((e.clientX - r.left) / r.width - 0.5) * 16).toFixed(1)}deg`);
      el.style.setProperty('--tx', `${(-((e.clientY - r.top) / r.height - 0.5) * 16).toFixed(1)}deg`);
    });
    el.addEventListener('pointerleave', () => { el.style.removeProperty('--tx'); el.style.removeProperty('--ty'); });
  });
}

/* Menu coverflow carousel (native scroll-snap; JS only styles cards) */
const car = $('.carousel');
const cards = $$('.menu-card', car);
const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
const coverflow = () => {
  const mid = car.scrollLeft + car.clientWidth / 2;
  const w = step();
  cards.forEach((c) => {
    const d = Math.max(-2, Math.min(2, (c.offsetLeft + c.offsetWidth / 2 - mid) / w));
    c.style.setProperty('--cy', `${(-d * 28).toFixed(1)}deg`);
    c.style.setProperty('--cs', (1 - Math.abs(d) * 0.12).toFixed(3));
    c.style.setProperty('--co', (1 - Math.abs(d) * 0.3).toFixed(2));
  });
};
if (!reduced) {
  let raf = 0;
  car.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(coverflow); }, { passive: true });
  addEventListener('resize', coverflow);
  coverflow();
}
const go = (dir) => car.scrollBy({ left: dir * step(), behavior: reduced ? 'auto' : 'smooth' });
$$('.arrow').forEach((b) => b.addEventListener('click', () => go(+b.dataset.dir)));
car.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1); }
});

/* Lazy map embed: only load Google Maps iframe when near the viewport */
const map = $('.map');
new IntersectionObserver(([e], obs) => {
  if (!e.isIntersecting) return;
  obs.disconnect();
  const f = document.createElement('iframe');
  f.src = map.dataset.map;
  f.title = 'Purohit Misthan Bhandar ka Google Map';
  f.loading = 'lazy';
  f.referrerPolicy = 'no-referrer-when-downgrade';
  map.replaceChildren(f);
}, { rootMargin: '300px' }).observe(map);

/* Booking form -> WhatsApp */
const form = $('#book-form');
const dateIn = form.elements.date;
dateIn.min = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
dateIn.value ||= dateIn.min;
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const res = bookingLink(form.dataset.wa, Object.fromEntries(new FormData(form)));
  const err = $('.form__err', form);
  err.hidden = !res.error;
  err.textContent = res.error || '';
  if (res.url) window.open(res.url, '_blank', 'noopener');
});
