(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  $('#year').textContent = new Date().getFullYear();

  // Nav: solid on scroll, mobile menu, active link
  const nav = $('#nav'), toggle = $('#navToggle'), links = $('#navLinks');
  const onScroll = () => nav.classList.toggle('is-solid', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const setMenu = open => { links.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const navMap = new Map($$('.nav__links a[href^="#"]').map(a => [a.getAttribute('href').slice(1), a]));
  const io2 = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    navMap.forEach(a => a.classList.remove('is-active'));
    navMap.get(e.target.id)?.classList.add('is-active');
  }), { rootMargin: '-45% 0px -50% 0px' });
  navMap.forEach((_, id) => { const el = document.getElementById(id); if (el) io2.observe(el); });

  // Reveal on scroll (staggered within a parent)
  const rio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const sibs = $$(':scope > .reveal', e.target.parentElement);
    e.target.style.transitionDelay = Math.min(sibs.indexOf(e.target), 6) * 70 + 'ms';
    e.target.classList.add('in'); rio.unobserve(e.target);
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => rio.observe(el));

  // Parallax + 3D tilt (pointer devices, motion allowed)
  if (!reduce) {
    const px = $$('[data-parallax]');
    let ticking = false;
    const run = () => {
      const vh = innerHeight;
      px.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const d = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax);
        el.style.translate = `0 ${d.toFixed(1)}px`;
      });
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    run();

    if (fine) $$('[data-tilt], [data-tilt-scene]').forEach(el => {
      const max = el.matches('[data-tilt-scene]') ? 4 : 6;
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.classList.add('tilting');
        el.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg)`;
        el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%');
      });
      el.addEventListener('pointerleave', () => { el.classList.remove('tilting'); el.style.transform = ''; });
    });
  }

  // Service tabs (ARIA tabs with arrow keys)
  const tabs = $$('[role="tab"]');
  const select = t => tabs.forEach(b => {
    const on = b === t;
    b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
    document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length]; select(n); n.focus();
    });
  });

  // Testimonial carousel
  const track = $('#track'), dots = $('#dots'), slides = $$('.quote', track);
  slides.forEach(() => dots.append(document.createElement('i')));
  const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
  const idx = () => Math.round(track.scrollLeft / step());
  const maxIdx = () => Math.round((track.scrollWidth - track.clientWidth) / step());
  const paint = () => { const i = idx(); [...dots.children].forEach((d, j) => d.classList.toggle('on', j === i)); };
  const go = i => track.scrollTo({ left: Math.max(0, Math.min(i, maxIdx())) * step() });
  $('#prev').onclick = () => go(idx() - 1);
  $('#next').onclick = () => go(idx() >= maxIdx() ? 0 : idx() + 1);
  track.addEventListener('scroll', () => requestAnimationFrame(paint), { passive: true }); paint();
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') $('#next').click(); if (e.key === 'ArrowLeft') $('#prev').click(); });
  if (!reduce) {
    let hold = false;
    ['pointerenter', 'focusin'].forEach(ev => track.parentElement.addEventListener(ev, () => hold = true));
    ['pointerleave', 'focusout'].forEach(ev => track.parentElement.addEventListener(ev, () => hold = false));
    setInterval(() => { if (!hold && !document.hidden) $('#next').click(); }, 6500);
  }

  // Appointment demo form: no network calls, nothing stored
  const form = $('#apptForm'), date = $('#apptDate'), time = $('#apptTime'), status = $('#apptStatus');
  const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  date.min = iso(new Date());
  date.addEventListener('change', () => {
    const slots = window.slotsFor(date.value);
    time.innerHTML = '';
    if (!slots.length) {
      time.append(new Option(date.value ? 'Closed this day' : 'Choose a date first', ''));
      time.disabled = true;
      if (date.value) date.setCustomValidity('We are closed weekends. Please choose Monday–Friday.');
    } else {
      date.setCustomValidity('');
      time.append(new Option('Select a time', ''), ...slots.map(s => new Option(s, s)));
      time.disabled = false;
    }
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = $$('input, select', form).filter(f => !f.checkValidity());
    $$('input, select', form).forEach(f => f.setAttribute('aria-invalid', !f.checkValidity()));
    if (bad.length) {
      status.className = 'appt__status err';
      status.textContent = bad[0].validationMessage || 'Please complete the highlighted fields.';
      bad[0].focus(); return;
    }
    status.className = 'appt__status ok';
    status.textContent = `Thanks, ${form.first.value.trim()}. This is a demo, so your request was not sent and no appointment was booked. To schedule, please call (608) 467-8022.`;
    form.reset(); time.disabled = true; time.innerHTML = '<option value="">Choose a date first</option>';
    $$('[aria-invalid]', form).forEach(f => f.removeAttribute('aria-invalid'));
  });
})();

// Half-hour slots matching posted hours: Mon–Thu 7–5, Fri 7–2, closed weekends, no slots 12:00–12:30 (as on the current request form).
window.slotsFor = value => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return [];
  const [y, m, d] = value.split('-').map(Number);
  const day = new Date(y, m - 1, d).getDay();
  const close = { 1: 17, 2: 17, 3: 17, 4: 17, 5: 14 }[day];
  if (!close) return [];
  const out = [];
  for (let t = 7 * 60; t < close * 60; t += 30) {
    if (t >= 12 * 60 && t < 13 * 60) continue;
    const h = Math.floor(t / 60), mm = t % 60;
    out.push(`${(h + 11) % 12 + 1}:${mm ? '30' : '00'} ${h < 12 ? 'AM' : 'PM'}`);
  }
  return out;
};
