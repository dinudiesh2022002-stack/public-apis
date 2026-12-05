"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { business, fullAddress, hoursSummary, navigation, type NavItem } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, YouTubeIcon } from "@/components/icons/SocialIcons";

function TopBar() {
  return (
    <div className="hidden bg-mist/80 text-[0.82rem] text-navy/85 md:block">
      <div className="mx-auto flex h-10 w-full max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <ul className="flex items-center divide-x divide-navy/15">
          <li className="pr-5">
            <a href={business.directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-powder-deep">
              <MapPin className="h-3.5 w-3.5 text-powder-deep" aria-hidden />
              {fullAddress}
            </a>
          </li>
          <li className="px-5">
            <a href={business.phone.href} className="inline-flex items-center gap-2 transition-colors hover:text-powder-deep">
              <Phone className="h-3.5 w-3.5 text-powder-deep" aria-hidden />
              {business.phone.display}
            </a>
          </li>
          <li className="hidden pl-5 lg:block">
            <a href="#location" className="inline-flex items-center gap-2 transition-colors hover:text-powder-deep">
              <Clock className="h-3.5 w-3.5 text-powder-deep" aria-hidden />
              {hoursSummary} · Walk-ins welcome
            </a>
          </li>
        </ul>
        <ul className="flex items-center gap-1" aria-label="Brident on social media">
          {[
            { href: business.social.instagram, label: "Instagram", Icon: InstagramIcon },
            { href: business.social.facebook, label: "Facebook", Icon: FacebookIcon },
            { href: business.social.youtube, label: "YouTube", Icon: YouTubeIcon },
          ].map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Brident on ${label} (opens in a new tab)`}
                className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-white hover:text-powder-deep"
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function DesktopItem({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const id = `menu-${item.label.toLowerCase().replace(/\s+/g, "-")}`;

  const show = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  const base =
    "relative inline-flex items-center gap-1 py-2 text-[0.92rem] text-navy/85 transition-colors hover:text-navy after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:rounded-full after:bg-peach after:transition-all after:duration-300";
  const underline = active ? "after:w-full text-navy" : "after:w-0 hover:after:w-full";

  if (!item.children) {
    return (
      <li>
        <a href={item.href} className={`${base} ${underline}`} aria-current={active ? "page" : undefined}>
          {item.label}
        </a>
      </li>
    );
  }

  return (
    <li
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        className={`${base} ${underline}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        {item.label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-full z-50 w-[19rem] -translate-x-1/2 pt-4"
          >
            <ul className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-[var(--shadow-lift)]">
              {item.children.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    onClick={() => setOpen(false)}
                    className="group flex items-start justify-between gap-4 rounded-xl px-4 py-3 transition-colors hover:bg-mist focus-visible:bg-mist"
                  >
                    <span>
                      <span className="block text-[0.93rem] font-medium text-navy">{c.label}</span>
                      {c.description && <span className="mt-0.5 block text-[0.8rem] text-muted">{c.description}</span>}
                    </span>
                    {c.external ? (
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition group-hover:text-powder-deep" aria-hidden />
                    ) : (
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 -translate-x-1 text-powder-deep opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion();
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] xl:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button aria-label="Close menu" className="absolute inset-0 bg-navy/30 backdrop-blur-[2px]" onClick={onClose} />
          <motion.nav
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-[min(26rem,100%)] flex-col bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <Logo />
              <button onClick={onClose} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full bg-mist text-navy">
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <ul className="flex-1 overflow-y-auto px-5 py-3">
              {navigation.map((item) => (
                <li key={item.label} className="border-b border-line/70">
                  {item.children ? (
                    <>
                      <button
                        className="flex w-full items-center justify-between py-4 text-left font-serif text-[1.35rem] text-navy"
                        aria-expanded={expanded === item.label}
                        onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                      >
                        {item.label}
                        <ChevronDown className={`h-5 w-5 text-muted transition-transform duration-300 ${expanded === item.label ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded === item.label && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            {item.children.map((c) => (
                              <li key={c.label}>
                                <a
                                  href={c.href}
                                  onClick={onClose}
                                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                  className="flex items-center justify-between py-2.5 pl-1 text-[0.98rem] text-navy/80"
                                >
                                  {c.label}
                                  {c.external && <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden />}
                                </a>
                              </li>
                            ))}
                            <li className="h-3" aria-hidden />
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <a href={item.href} onClick={onClose} className="block py-4 font-serif text-[1.35rem] text-navy">
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <div className="space-y-3 border-t border-line bg-mist/60 px-5 py-5">
              <a href="#appointment" onClick={onClose} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-peach font-medium text-navy">
                Book an Appointment <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a href={business.phone.href} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-white font-medium text-navy ring-1 ring-navy/10">
                <Phone className="h-4 w-4 text-powder-deep" aria-hidden /> Call {business.phone.display}
              </a>
              <p className="pt-1 text-center text-[0.8rem] text-muted">{fullAddress}</p>
            </div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item for the section currently in view
  useEffect(() => {
    const ids = ["top", "about", "why-brident", "services", "orthodontics", "experience", "reviews", "appointment", "location"];
    const map: Record<string, string> = {
      top: "#top",
      about: "#about",
      services: "#services",
      orthodontics: "#orthodontics",
      experience: "#about",
      reviews: "#reviews",
      "why-brident": "#about",
      appointment: "#appointment",
      location: "#location",
    };
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(map[e.target.id]);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <TopBar />
      <header
        className={`sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled
            ? "border-line bg-cream/90 shadow-[0_10px_30px_-24px_rgba(23,39,71,0.5)] backdrop-blur-md"
            : "border-line/60 bg-cream"
        }`}
      >
        <div className={`mx-auto flex w-full max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10 transition-[height] duration-300 ${scrolled ? "h-[4.5rem]" : "h-[5.25rem]"}`}>
          <Link href="#top" aria-label={`${business.name} — home`} className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-5 2xl:gap-8">
              {navigation.map((item) => (
                <DesktopItem key={item.label} item={item} active={active === item.href} />
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#appointment"
              className="group hidden min-h-12 items-center gap-2 rounded-full bg-peach px-6 text-[0.92rem] font-medium text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f2a689] sm:inline-flex"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <a
              href={business.phone.href}
              aria-label={`Call ${business.phone.display}`}
              className="grid h-11 w-11 place-items-center rounded-full bg-mist text-navy sm:hidden"
            >
              <Phone className="h-[1.1rem] w-[1.1rem]" aria-hidden />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white xl:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
