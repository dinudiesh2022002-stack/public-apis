(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Mobile menu */
  const burger = $('.burger'), links = $('#nav-links');
  const setMenu = open => {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    links.classList.toggle('open', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', e => { if (!e.target.closest('.nav')) setMenu(false); });

  /* Active nav link on scroll */
  const navMap = new Map($$('.nav-links a[href^="#"]').map(a => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      navMap.forEach(a => a.classList.remove('active'));
      navMap.get(en.target.id)?.classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navMap.forEach((_, id) => { const el = document.getElementById(id); el && spy.observe(el); });

  /* Reveal on scroll */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });

  /* 3D: layered parallax scenes + tilt cards (desktop pointers only) */
  if (finePointer && !reduce) {
    document.body.classList.add('has-pointer');
    $$('[data-tilt-scene]').forEach(scene => {
      const layers = $$('[data-depth]', scene);
      scene.addEventListener('pointermove', e => {
        const r = scene.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        layers.forEach(l => {
          const d = +l.dataset.depth;
          l.style.transform = `translate3d(${x * d}px, ${y * d}px, 0) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
        });
      });
      scene.addEventListener('pointerleave', () => layers.forEach(l => (l.style.transform = '')));
    });
    $$('[data-tilt]').forEach(card => {
      const target = card.querySelector('.portrait') || card;
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        target.style.transform = `perspective(1100px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => (target.style.transform = ''));
    });
    const glow = $('.cursor-glow');
    let gx = 0, gy = 0, raf = 0;
    addEventListener('pointermove', e => {
      gx = e.clientX; gy = e.clientY;
      if (!raf) raf = requestAnimationFrame(() => { glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`; raf = 0; });
    }, { passive: true });
  }

  /* Hours: highlight today + open/closed status in the office's time zone (Central) */
  const HOURS = { 1: [8, 16], 2: [10, 17], 3: [10, 18], 4: [8, 16] }; // 24h, from the official site
  const fmt = h => `${((h + 11) % 12) + 1}:00 ${h < 12 ? 'AM' : 'PM'}`;
  try {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    const get = t => parts.find(p => p.type === t).value;
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    const now = (+get('hour') % 24) + (+get('minute')) / 60;
    $(`#hours-list [data-day="${day}"]`)?.classList.add('today');
    const pill = $('#open-pill'), today = $('#today-hours'), h = HOURS[day];
    if (h) {
      const open = now >= h[0] && now < h[1];
      pill.textContent = open ? 'Open now' : 'Closed now';
      pill.classList.toggle('is-open', open);
      today.textContent = `${fmt(h[0])} – ${fmt(h[1])}`;
    } else {
      const label = day === 5 ? 'Appointment only' : 'Closed today';
      pill.textContent = label;
      today.textContent = label;
    }
  } catch { /* leave static hours */ }

  /* Reviews carousel */
  const track = $('#car-track'), slides = $$('.review', track), dotsWrap = $('#car-dots');
  const dots = slides.map((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', `Review ${i + 1} of ${slides.length}`);
    b.addEventListener('click', () => go(i));
    dotsWrap.appendChild(b);
    return b;
  });
  const current = () => {
    const left = track.scrollLeft;
    let best = 0;
    slides.forEach((s, i) => { if (Math.abs(s.offsetLeft - track.offsetLeft - left) < Math.abs(slides[best].offsetLeft - track.offsetLeft - left)) best = i; });
    return best;
  };
  const go = i => {
    const n = (i + slides.length) % slides.length;
    track.scrollTo({ left: slides[n].offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  };
  const sync = () => { const c = current(); dots.forEach((d, i) => d.setAttribute('aria-selected', i === c)); };
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  $('#car-prev').addEventListener('click', () => go(current() - 1));
  const next = () => go(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4 ? 0 : current() + 1);
  $('#car-next').addEventListener('click', next);
  sync();
  let auto = !reduce && setInterval(next, 6500);
  const stop = () => { clearInterval(auto); auto = null; };
  ['pointerdown', 'focusin', 'wheel', 'touchstart'].forEach(ev => track.parentElement.addEventListener(ev, stop, { passive: true }));

  /* Service detail dialog */
  const modal = $('#svc-modal'), body = $('#modal-body');
  $$('[data-modal]').forEach(btn => btn.addEventListener('click', () => {
    body.replaceChildren($(`#tpl-${btn.dataset.modal}`).content.cloneNode(true));
    modal.showModal();
  }));
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) modal.close(); });

  /* Demo appointment form: validates locally, never transmits or stores */
  const form = $('#appt-form'), status = $('#form-status');
  const dateEl = $('#appt-date');
  dateEl.min = new Date().toISOString().slice(0, 10);
  form.addEventListener('submit', e => {
    e.preventDefault();
    let firstBad = null;
    $$('input[required]', form).forEach(inp => {
      const bad = !inp.checkValidity();
      inp.setAttribute('aria-invalid', bad);
      if (bad && !firstBad) firstBad = inp;
    });
    if (firstBad) {
      status.textContent = 'Please complete your name, a valid email and phone number.';
      firstBad.focus();
      return;
    }
    form.reset();
    status.textContent = 'Thanks! This is a demonstration — nothing was sent. Please call (972) 669-9060 to book your visit.';
  });
})();
