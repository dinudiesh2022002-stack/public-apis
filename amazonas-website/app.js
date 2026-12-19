(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = $('#nav'), bar = $('#actionbar'), hero = $('#hero');
  const first = hero || $('main > section');

  /* ---- Language: saved choice, else the browser's ---- */
  function setLang(l) {
    root.dataset.lang = l; root.lang = l;
    $$('[data-es]').forEach(el => el.placeholder = el.dataset[l]);
    try { localStorage.setItem('amz-lang', l); } catch {}
  }
  let saved = null; try { saved = localStorage.getItem('amz-lang'); } catch {}
  setLang(saved || ((navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en'));
  $('#lang').addEventListener('click', () => setLang(root.dataset.lang === 'es' ? 'en' : 'es'));

  /* ---- Glass tone follows the section under it ---- */
  let current = null;
  function setTone(t) { nav.dataset.tone = t; bar.dataset.tone = t; }
  const toneIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { current = e.target; setTone(e.target.dataset.tone || 'dark'); }
  }), { rootMargin: '-4% 0px -94% 0px' });
  $$('main > section, main > .promo').forEach(s => toneIO.observe(s));

  /* ---- Hero plate switcher (home only) ---- */
  if (hero) {
    const copies = $$('.copy', hero), words = $$('.bigword', hero), plates = $$('.plate img', hero),
          tags = $$('.tag > span', hero), thumbs = $$('.thumb', hero);
    let i = 0, timer;
    const show = n => {
      i = (n + copies.length) % copies.length;
      const d = copies[i].dataset;
      for (const k of ['bg', 'deep', 'fg']) hero.style.setProperty('--' + k, d[k]);
      hero.dataset.tone = d.tone;
      $('meta[name=theme-color]').content = d.bg;
      [copies, words, plates, tags].forEach(list => list.forEach((el, k) => el.classList.toggle('is-active', k === i)));
      copies.forEach((el, k) => el.setAttribute('aria-hidden', k !== i));
      thumbs.forEach((t, k) => t.setAttribute('aria-current', k === i));
      if (current === hero || !current) setTone(d.tone);
    };
    const stop = () => clearInterval(timer);
    const step = d => { stop(); show(i + d); };
    thumbs.forEach((t, k) => t.addEventListener('click', () => { stop(); show(k); }));
    $$('.arrow', hero).forEach(b => b.addEventListener('click', () => step(+b.dataset.step)));
    hero.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
    let x0 = null, y0 = 0;
    hero.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
    hero.addEventListener('pointerup', e => {
      if (x0 === null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    });
    if (!reduce) timer = setInterval(() => document.hidden || show(i + 1), 6000);
  }

  /* ---- Mobile drawer ---- */
  const toggle = $('.nav__toggle');
  const openNav = open => { nav.classList.toggle('is-open', open); toggle.setAttribute('aria-expanded', open); };
  toggle.addEventListener('click', () => openNav(!nav.classList.contains('is-open')));
  $$('#drawer a').forEach(a => a.addEventListener('click', () => openNav(false)));
  addEventListener('keydown', e => e.key === 'Escape' && openNav(false));

  if (matchMedia('(hover: hover)').matches && !reduce) {
    nav.addEventListener('pointermove', e => {
      const r = nav.getBoundingClientRect();
      nav.style.setProperty('--mx', (e.clientX - r.left) + 'px'); nav.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  }

  /* ---- Mobile action bar appears once the first screen is passed ---- */
  new IntersectionObserver(([e]) => bar.classList.toggle('is-shown', !e.isIntersecting), { threshold: .15 }).observe(first);

  const revIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); revIO.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(el => revIO.observe(el));

  /* ---- Menu page: highlight the category in view ---- */
  const tabs = $$('.tabs a[href^="#"]');
  if (tabs.length) {
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      tabs.forEach(a => a.setAttribute('aria-current', a.hash === '#' + e.target.id));
      tabs.find(a => a.hash === '#' + e.target.id)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
    }), { rootMargin: '-30% 0px -60% 0px' });
    $$('.mcat').forEach(s => spy.observe(s));
  }

  /* ---- Today's hours (Austin time) ---- */
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    .indexOf(new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'America/Chicago' }).format(new Date()));
  $$('#hours li').forEach(li => {
    if (!li.dataset.days.split(',').includes(String(day))) return;
    li.classList.add('is-today');
    const today = $('#today-hours'); if (today) today.textContent = li.lastElementChild.textContent;
  });

  /* ---- Catering request → prefilled email (no data leaves the browser) ---- */
  $('#cater-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const body = `Nombre / Name: ${f.name}\nTeléfono / Phone: ${f.phone}\nFecha / Date: ${f.date}\nPersonas / Guests: ${f.guests}\n\n${f.message}`;
    location.href = `mailto:restaurante@amazonaslatinmarket.com?subject=${encodeURIComponent('Catering — ' + f.date)}&body=${encodeURIComponent(body)}`;
  });
})();
