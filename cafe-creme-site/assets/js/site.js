/* Café Crème — shared header/footer, tilt, reveal, ring carousel, open-now */
(() => {
  const page = document.body.dataset.page || '';
  const solid = document.body.dataset.header === 'light';
  const ORDER_DT = 'https://cafecremedowntown.square.site/s/order';
  const ORDER_OL = 'https://cafecremeaustin.square.site/';

  const logo = `<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="20" rx="19" ry="15" fill="#B8763A"/><path d="M11 17h15v4a7 7 0 0 1-7 7h-1a7 7 0 0 1-7-7z" fill="#F7F1E6"/><path d="M26 18.5h2.2a2.3 2.3 0 0 1 0 4.6H25.6" stroke="#F7F1E6" stroke-width="1.8" fill="none"/><path d="M15 11.5c0 1.6 1.4 1.6 1.4 3.2M19 11.5c0 1.6 1.4 1.6 1.4 3.2" stroke="#F7F1E6" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`;
  const cur = p => (p === page ? ' aria-current="page"' : '');

  const header = document.createElement('header');
  header.className = 'hdr' + (solid ? ' light' : '');
  header.innerHTML = `<div class="wrap">
    <a class="brand" href="index.html">${logo}<span>Café Crème<small>Austin · Since 2014</small></span></a>
    <nav aria-label="Main"><ul class="nav" id="nav">
      <li><a href="menu.html"${cur('menu')}>Menu</a></li>
      <li><button aria-haspopup="true">Locations ▾</button><div class="drop">
        <a href="downtown.html"${cur('downtown')}>Downtown · Central Library</a>
        <a href="oltorf.html"${cur('oltorf')}>Oltorf · The Original</a></div></li>
      <li><a href="happy-hour.html"${cur('happy-hour')}>Happy Hour</a></li>
      <li><a href="catering.html"${cur('catering')}>Catering</a></li>
      <li><a href="events.html"${cur('events')}>Events &amp; Rooms</a></li>
      <li><a href="careers.html"${cur('careers')}>Careers</a></li>
      <li><a href="contact.html"${cur('contact')}>Contact</a></li>
    </ul></nav>
    <a class="btn" href="contact.html#order">Order online</a>
    <button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  </div>`;
  document.body.prepend(header);
  const skip = document.createElement('a');
  skip.className = 'skip'; skip.href = '#main'; skip.textContent = 'Skip to content';
  document.body.prepend(skip);

  const burger = header.querySelector('.burger');
  burger.addEventListener('click', () => {
    const open = header.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  const onScroll = () => header.classList.toggle('solid', !solid && scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const ig = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`;
  const fb = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.5c0-.8.2-1.3 1.4-1.3H17V2.2c-.3 0-1.3-.2-2.5-.2C12 2 10.5 3.5 10.5 6.2V8H8v3.2h2.5V22H14V11.2h2.6L17 8z"/></svg>`;
  const mail = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>`;
  const footer = document.createElement('footer');
  footer.className = 'ftr';
  footer.innerHTML = `<div class="wrap"><div class="top">
    <div><a class="brand" href="index.html">${logo}<span>Café Crème</span></a>
      <p>Austin's French-inspired café experience, serving exceptional coffee, artisanal crêpes, and creating memorable moments in our welcoming spaces.</p>
      <div class="social"><a href="https://www.instagram.com/cafecremeaustin/" aria-label="Instagram" target="_blank" rel="noopener">${ig}</a><a href="https://www.facebook.com/cafecremeaustin/" aria-label="Facebook" target="_blank" rel="noopener">${fb}</a><a href="mailto:info@cafecremeaustin.com" aria-label="Email">${mail}</a></div></div>
    <div><h4>Visit</h4><div class="addr">
      <div><b>Downtown</b>710 W Cesar Chavez St<br>Austin, TX 78701<br><a href="tel:+15127300377">(512) 730-0377</a><br>Daily 7AM–9PM</div>
      <div><b>Oltorf</b>1834 E Oltorf St<br>Austin, TX 78741<br><a href="tel:+15127109473">(512) 710-9473</a><br>Daily 7AM–5PM</div></div></div>
    <div><h4>Explore</h4><ul>
      <li><a href="menu.html">Menu</a></li><li><a href="happy-hour.html">Happy Hour</a></li><li><a href="menu.html#crepes">Crêpes</a></li>
      <li><a href="catering.html">Catering</a></li><li><a href="catering.html#office">Office Breakfast</a></li><li><a href="catering.html#wedding">Wedding Brunch</a></li></ul></div>
    <div><h4>Café Crème</h4><ul>
      <li><a href="events.html">Private Events</a></li><li><a href="events.html#buyouts">Venue Buyouts</a></li><li><a href="events.html#rooms">Conference Rooms</a></li>
      <li><a href="careers.html">Careers</a></li><li><a href="https://squareup.com/gift/5A7H2SWGPPETT/order" target="_blank" rel="noopener">Gift Cards</a></li><li><a href="contact.html">Contact</a></li></ul></div>
  </div><div class="bottom"><span>© ${new Date().getFullYear()} Café Crème Austin. Family-owned since 2014.</span><span>info@cafecremeaustin.com</span></div></div>`;
  document.body.append(footer);

  // Unofficial concept: persistent notice so this is never mistaken for the café's own site
  const bar = document.createElement('div');
  bar.className = 'concept-bar'; bar.setAttribute('role', 'note');
  bar.innerHTML = 'Design concept · not the official Café Crème website. Official site: <a href="https://cafecremeaustin.com" target="_blank" rel="noopener">cafecremeaustin.com</a>';
  document.body.append(bar);

  // Order links
  document.querySelectorAll('[data-order="downtown"]').forEach(a => (a.href = ORDER_DT));
  document.querySelectorAll('[data-order="oltorf"]').forEach(a => (a.href = ORDER_OL));

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

  // 3D tilt cards (pointer devices only)
  if (!reduce && matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('[data-tilt]').forEach(el => {
      const max = +el.dataset.tilt || 8;
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.classList.add('tilting');
        el.style.transform = `perspective(1000px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateZ(0)`;
      });
      el.addEventListener('pointerleave', () => { el.classList.remove('tilting'); el.style.transform = ''; });
    });
    // Photo stacks follow the pointer
    document.querySelectorAll('.stack3d').forEach(s => {
      const L = s.querySelector('.layers');
      s.addEventListener('pointermove', e => {
        const r = s.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        L.style.transform = `rotateX(${-y * 14}deg) rotateY(${x * 18}deg)`;
      });
      s.addEventListener('pointerleave', () => (L.style.transform = ''));
    });
  }

  // 3D ring carousel: drag to spin, auto-rotates
  document.querySelectorAll('.ring3d').forEach(box => {
    const ring = box.querySelector('.ring'), items = [...ring.children], n = items.length;
    const size = () => {
      const pw = Math.min(300, box.clientWidth * .55);
      box.style.setProperty('--pw', pw + 'px');
      const radius = Math.round(pw / 2 / Math.tan(Math.PI / n)) + 30;
      items.forEach((f, i) => (f.style.transform = `rotateY(${i * 360 / n}deg) translateZ(${radius}px)`));
      ring.dataset.r = radius;
    };
    size(); addEventListener('resize', size);
    let angle = 0, vel = reduce ? 0 : -.12, drag = null, visible = false;
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(box);
    box.addEventListener('pointerdown', e => { drag = e.clientX; box.setPointerCapture(e.pointerId); });
    box.addEventListener('pointermove', e => { if (drag === null) return; const d = e.clientX - drag; drag = e.clientX; angle += d * .3; vel = d * .05; });
    box.addEventListener('pointerup', () => (drag = null));
    box.addEventListener('pointercancel', () => (drag = null));
    box.tabIndex = 0;
    box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') angle += 360 / n; if (e.key === 'ArrowRight') angle -= 360 / n; });
    const tick = () => {
      if (visible) {
        if (drag === null) { angle += vel; vel += ((reduce ? 0 : -.12) - vel) * .02; }
        ring.style.transform = `translateZ(${-ring.dataset.r}px) rotateX(-6deg) rotateY(${angle}deg)`;
      }
      requestAnimationFrame(tick);
    };
    tick();
  });

  // Open-now badges, computed in Austin time
  const austin = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
  const h = +austin.find(p => p.type === 'hour').value + austin.find(p => p.type === 'minute').value / 60;
  document.querySelectorAll('[data-hours]').forEach(el => {
    const [o, c] = el.dataset.hours.split('-').map(Number);
    const open = h >= o && h < c;
    el.classList.add('open-now'); el.classList.toggle('closed', !open);
    el.textContent = open ? `Open now · until ${c > 12 ? c - 12 : c}PM` : `Closed · opens ${o}AM`;
  });

  // Menu tabs: highlight the section in view
  const tabs = document.querySelectorAll('.tabs a');
  if (tabs.length) {
    const map = new Map([...tabs].map(a => [a.getAttribute('href').slice(1), a]));
    const tio = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { tabs.forEach(t => t.classList.remove('active')); const t = map.get(e.target.id); if (t) { t.classList.add('active'); t.parentElement.scrollTo({ left: t.offsetLeft - 20, behavior: 'smooth' }); } }
    }), { rootMargin: '-40% 0px -55% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) tio.observe(s); });
  }

  // Forms on this static site open an email draft instead of posting
  document.querySelectorAll('form[data-mailto]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(f), lines = [...d.entries()].map(([k, v]) => `${k}: ${v}`).join('\n');
    location.href = `mailto:info@cafecremeaustin.com?subject=${encodeURIComponent(f.dataset.mailto)}&body=${encodeURIComponent(lines)}`;
  }));
})();
