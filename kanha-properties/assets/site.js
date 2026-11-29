/* Kanha Properties — shared behaviour for every page.
   Contact details live here once; every Call / WhatsApp / email link reads them. */
(function () {
  "use strict";
  const PHONE = "919414015140", PHONE_TXT = "+91 94140 15140", EMAIL = "daadeepak3@gmail.com";
  const FB = "https://www.facebook.com/752945908169133/posts/2400366566760384/";
  const MAPS = "https://maps.app.goo.gl/hk3vCFJWgRSwP8T1A";
  const ADDRESS = "RT 4, Ridhi Sidhi Enclave, Opp. Ridhi Sidhi Mall, Sri Ganganagar, Rajasthan 335001";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.body.dataset.page || "home";
  const waLink = (msg) => "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(msg || "Namaste Kanha Properties, mujhe property ke baare me jaankari chahiye.");
  const openLink = (url) => { const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); };
  window.KP = { PHONE, PHONE_TXT, EMAIL, waLink, openLink };

  const I = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.1Z"/></svg>',
    call: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z"/></svg>'
  };
  window.KP.icons = I;

  const PAGES = [
    ["home", "index.html", "Home"], ["about", "about.html", "About"], ["properties", "properties.html", "Properties"],
    ["residential", "residential.html", "Residential"], ["commercial", "commercial.html", "Commercial"],
    ["services", "services.html", "Services"], ["gallery", "gallery.html", "Gallery"], ["contact", "contact.html", "Contact"]
  ];
  const cur = (k) => (k === page ? ' aria-current="page"' : "");

  /* ---------- header, menu, footer, action bar ---------- */
  const header = document.createElement("header");
  header.className = "nav lg lg-dark"; header.id = "nav";
  header.innerHTML =
    '<a href="index.html" class="logo" aria-label="Kanha Properties home"><b>Kanha Properties</b><small>Sri Ganganagar · Since 2012</small></a>' +
    '<nav class="nav-links" aria-label="Primary">' + PAGES.slice(1).map(p => '<a href="' + p[1] + '"' + cur(p[0]) + ">" + p[2] + "</a>").join("") + "</nav>" +
    '<a href="contact.html#enquire" class="btn lg lg-tint nav-cta">Enquire Now</a>' +
    '<button class="burger lg" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span></button>';
  const menu = document.createElement("div");
  menu.className = "menu"; menu.id = "menu"; menu.setAttribute("aria-hidden", "true");
  menu.innerHTML = PAGES.map(p => '<a href="' + p[1] + '"' + cur(p[0]) + ">" + p[2] + "</a>").join("") + "<p>" + PHONE_TXT + " · " + ADDRESS + "</p>";
  document.body.prepend(menu); document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.innerHTML =
    '<div class="wrap"><div class="foot-top"><div class="foot-brand"><div class="logo"><b>Kanha Properties</b><small>Real Estate Consultant</small></div>' +
    "<p>Buy, sell and rent residential and commercial property in Sri Ganganagar. Serving the city since 2012.</p>" +
    '<div class="socials"><a class="lg" href="' + FB + '" target="_blank" rel="noopener" aria-label="Facebook">' + I.fb + '</a><a class="lg" href="' + waLink() + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + I.wa + '</a><a class="lg" href="mailto:' + EMAIL + '" aria-label="Email">' + I.mail + "</a></div></div>" +
    '<div class="foot-grid"><div><h4>Pages</h4>' + PAGES.slice(0, 5).map(p => '<a href="' + p[1] + '">' + p[2] + "</a>").join("") + "</div>" +
    "<div><h4>More</h4>" + PAGES.slice(5).map(p => '<a href="' + p[1] + '">' + p[2] + "</a>").join("") + '<a href="' + MAPS + '" target="_blank" rel="noopener">Directions</a></div>' +
    '<div><h4>Contact</h4><a href="tel:+' + PHONE + '">' + PHONE_TXT + '</a><a href="mailto:' + EMAIL + '">' + EMAIL + "</a><span>Ridhi Sidhi Enclave, Sri Ganganagar 335001</span></div></div></div>" +
    '<div class="foot-bottom"><span>© ' + new Date().getFullYear() + ' Kanha Properties. All rights reserved.</span><span>Sri Ganganagar, Rajasthan</span></div></div>';
  document.body.appendChild(footer);

  const bar = document.createElement("div");
  bar.className = "actionbar lg lg-dark"; bar.id = "actionbar";
  bar.innerHTML = '<a href="tel:+' + PHONE + '" class="lg">' + I.call + 'Call</a><a href="' + waLink() + '" target="_blank" rel="noopener" class="lg lg-wa">' + I.wa + "WhatsApp</a>";
  document.body.appendChild(bar);

  /* fill any contact placeholders inside the page */
  document.querySelectorAll("[data-tel]").forEach(a => { a.href = "tel:+" + PHONE; if (!a.textContent.trim()) a.textContent = PHONE_TXT; });
  document.querySelectorAll("[data-wa]").forEach(a => { a.href = waLink(a.dataset.wa || ""); a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll("[data-mail]").forEach(a => { a.href = "mailto:" + EMAIL; if (!a.textContent.trim()) a.textContent = EMAIL; });
  document.querySelectorAll("[data-fb]").forEach(a => { a.href = FB; a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll("[data-maps]").forEach(a => { a.href = MAPS; a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll("[data-icon]").forEach(el => el.insertAdjacentHTML("afterbegin", I[el.dataset.icon] || ""));

  /* ---------- menu ---------- */
  const burger = document.getElementById("burger");
  const setMenu = (open) => { document.body.classList.toggle("menu-open", open); burger.setAttribute("aria-expanded", open); menu.setAttribute("aria-hidden", !open); document.body.style.overflow = open ? "hidden" : ""; };
  burger.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") { setMenu(false); closeLb(); } });

  /* ---------- liquid glass highlight follows the finger / pointer ---------- */
  const spec = (e) => { const el = e.target.closest && e.target.closest(".lg"); if (!el) return; const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%"); el.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%"); };
  document.addEventListener("pointermove", spec, { passive: true });
  document.addEventListener("pointerdown", spec, { passive: true });

  /* ---------- action bar: show after the first screen (home shows it after the 3D tour) ---------- */
  const story = document.getElementById("story");
  const onScroll = () => {
    const limit = story ? story.offsetTop + story.offsetHeight - innerHeight * .6 : innerHeight * .5;
    bar.classList.toggle("show", scrollY > limit || (!story && scrollY > innerHeight * .4));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- reveal + count-up (only below the first screen, so pages are complete at rest) ---------- */
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.remove("pending"); io.unobserve(en.target); } }), { threshold: .1, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("pending"); io.observe(el); } });
    const co = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return; const el = en.target, end = +el.dataset.count, start = end > 1000 ? end - 40 : 0, t0 = performance.now();
      const step = t => { const k = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(start + (end - start) * e); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); co.unobserve(el);
    }), { threshold: .6 });
    document.querySelectorAll("[data-count]").forEach(el => co.observe(el));
  }

  /* ---------- videos play only while on screen (saves battery and keeps scrolling smooth) ---------- */
  const vids = document.querySelectorAll("video[data-auto]");
  if (vids.length && "IntersectionObserver" in window) {
    const vo = new IntersectionObserver(es => es.forEach(en => { const v = en.target; if (en.isIntersecting && !reduce) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause(); }), { threshold: .15 });
    vids.forEach(v => { v.muted = true; v.playsInline = true; vo.observe(v); });
  }

  /* ---------- property cards: coverflow on phones, tilt with the mouse ---------- */
  document.querySelectorAll(".cards").forEach(row => {
    const cards = () => [...row.querySelectorAll(".card:not(.hide)")];
    const flow = () => {
      if (innerWidth >= 1024 || reduce) { cards().forEach(c => { if (!c.matches(":hover")) c.style.transform = ""; }); return; }
      const mid = row.getBoundingClientRect().left + row.clientWidth / 2;
      cards().forEach(c => { const r = c.getBoundingClientRect(); const d = Math.max(-1.5, Math.min(1.5, (r.left + r.width / 2 - mid) / r.width));
        c.style.transform = "rotateY(" + (-d * 28) + "deg) translateZ(" + (-Math.abs(d) * 90) + "px) scale(" + (1 - Math.abs(d) * .06) + ")"; c.style.setProperty("--sx", (50 - d * 40) + "%"); });
    };
    row.addEventListener("scroll", () => requestAnimationFrame(flow), { passive: true });
    addEventListener("resize", flow); flow(); row._flow = flow;
    row.querySelectorAll(".card").forEach(c => {
      c.addEventListener("pointermove", e => { if (innerWidth < 1024 || reduce || e.pointerType !== "mouse") return;
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = "rotateY(" + (x * 14) + "deg) rotateX(" + (-y * 14) + "deg) translateZ(10px)";
        c.style.setProperty("--sx", (x + .5) * 100 + "%"); c.style.setProperty("--sy", (y + .5) * 100 + "%"); });
      c.addEventListener("pointerleave", () => { if (innerWidth >= 1024) c.style.transform = ""; });
    });
  });

  /* ---------- filter chips ---------- */
  document.querySelectorAll(".filters").forEach(f => {
    const target = document.getElementById(f.dataset.target);
    f.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      f.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      const k = b.dataset.f;
      target.querySelectorAll(".card").forEach(c => c.classList.toggle("hide", k !== "all" && !(" " + c.dataset.f + " ").includes(" " + k + " ")));
      target.scrollTo({ left: 0 }); if (target._flow) target._flow();
    }));
  });

  /* ---------- gallery lightbox ---------- */
  let lb;
  function closeLb() { if (lb) lb.classList.remove("on"); }
  document.querySelectorAll(".gallery-grid figure img").forEach(img => img.parentElement.addEventListener("click", () => {
    if (!lb) { lb = document.createElement("div"); lb.className = "lightbox"; lb.innerHTML = '<img alt=""><button class="lg" aria-label="Close">×</button>';
      lb.addEventListener("click", closeLb); document.body.appendChild(lb); }
    lb.querySelector("img").src = img.currentSrc || img.src; lb.querySelector("img").alt = img.alt; lb.classList.add("on");
  }));

  /* ---------- segmented control + enquiry form -> WhatsApp ---------- */
  document.querySelectorAll(".seg").forEach(seg => {
    const thumb = seg.querySelector(".thumb"), radios = [...seg.querySelectorAll("input")];
    const move = () => { const i = radios.findIndex(r => r.checked); thumb.style.transform = "translateX(calc(" + i * 100 + "% + " + i * 4 + "px))"; };
    radios.forEach(r => r.addEventListener("change", move)); move();
  });
  const params = new URLSearchParams(location.search);
  document.querySelectorAll("form.enquiry").forEach(f => {
    const g = n => f.elements.namedItem(n);
    if (params.get("type") && g("type")) g("type").value = params.get("type");
    f.addEventListener("submit", e => {
      e.preventDefault(); const nm = g("name");
      if (!nm.value.trim()) { nm.focus(); nm.style.borderColor = "#e5675a"; nm.placeholder = "Please enter your name"; return; }
      const deal = f.querySelector("input[name=deal]:checked");
      const lines = ["Namaste Kanha Properties,", "Name: " + nm.value.trim(),
        g("phone") && g("phone").value.trim() ? "Mobile: " + g("phone").value.trim() : "",
        deal ? "I want to: " + deal.value : "", g("type") ? "Property: " + g("type").value : "",
        g("budget") ? "Budget: " + g("budget").value : "", g("msg") && g("msg").value.trim() ? "Message: " + g("msg").value.trim() : ""].filter(Boolean);
      openLink(waLink(lines.join("\n")));
    });
  });
  document.querySelectorAll("[data-type-link]").forEach(a => a.addEventListener("click", () => {
    const sel = document.querySelector("form.enquiry select[name=type]"); if (sel) sel.value = a.dataset.typeLink;
  }));
})();
