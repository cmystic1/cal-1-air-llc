import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Phone, MapPin, Menu, X, ChevronDown, Mail, Snowflake, Wrench, HardHat, Wind } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { scrollToSection } from "@/lib/scroll-to-section";
import { getLenis } from "./SmoothScroll";
import { useLockScroll } from "@/hooks/use-lock-scroll";

const spring = { type: "spring" as const, stiffness: 200, damping: 28 };

const navLinks = [
  { label: "HOME", to: "/" },
  { label: "SERVICES", to: "/services", hasDropdown: true },
  { label: "ABOUT", to: "/about" },

  { label: "BLOG", to: "/blog" },
  { label: "CONTACT", to: "/contact" },
];

/* Mirrors the 5 generic HVAC services on the homepage. */
const serviceDropdownItems = [
  { icon: Snowflake, label: "Air Conditioning Service", id: "cooling" },
  { icon: Wrench, label: "HVAC Repair", id: "repair" },
  { icon: Wind, label: "Preventive Maintenance", id: "maintenance" },
  { icon: HardHat, label: "Installation Support", id: "installation" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loc = useLocation();
  const navigate = useNavigate();

  /* Active-link underline position. Uses a single element that slides
     horizontally between nav items instead of per-link motion.span with
     layoutId — the previous approach had to unmount/remount across route
     changes which produced a "jumps from below" effect. A single persistent
     element + measured position gives a fluid horizontal slide. */
  const navRef = useRef<HTMLElement>(null);
  const [indicator, setIndicator] = useState<{ x: number; w: number; visible: boolean }>(
    { x: 0, w: 0, visible: false }
  );

  /* Lock page scroll while the mobile drawer is open. Hook handles Lenis
     stop/start + body overflow; pairs with data-lenis-prevent on the
     drawer's scroll container below. */
  useLockScroll(drawerOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setDropdownOpen(false);
    setMobileServicesOpen(false);
  }, [loc.pathname]);

  /* Measure the active nav link and position the underline. Uses
     useLayoutEffect so positions are computed before paint (no flash in a
     stale spot), and re-runs on pathname change + resize + after fonts
     load so widths settle correctly even on first render. */
  useLayoutEffect(() => {
    const measure = () => {
      const nav = navRef.current;
      if (!nav) return;
      const active = nav.querySelector<HTMLElement>('[data-nav-active="true"]');
      if (!active) {
        setIndicator((prev) => ({ ...prev, visible: false }));
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const linkRect = active.getBoundingClientRect();
      /* The Link uses px-4 (16px side padding) so the visual underline
         should hug the label, not the full hit target. Inset by 16px each
         side to match the previous `left-4 right-4` behaviour. */
      const INSET = 16;
      setIndicator({
        x: linkRect.left - navRect.left + INSET,
        w: Math.max(0, linkRect.width - INSET * 2),
        visible: true,
      });
    };

    measure();
    /* Re-measure once layout has settled (fonts, reflow). */
    const raf = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    const doc = document as Document;
    if (doc.fonts?.ready) doc.fonts.ready.then(measure);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [loc.pathname]);

  // Force dark navbar on blog post pages (light hero images)
  const isBlogPost = loc.pathname.startsWith("/blog/");
  const isDark = scrolled || isBlogPost;

  const isActive = (to: string) => loc.pathname === to;

  /* Any nav link click:
     - Always close the mobile drawer (no-op on desktop).
     - If already on the target route, preventDefault and scroll to top so
       re-clicking a link on the same page returns the user to the top
       instead of being a silent no-op. */
  const handleNavLinkClick = (e: React.MouseEvent, to: string) => {
    setDrawerOpen(false);
    if (loc.pathname === to) {
      e.preventDefault();
      const lenis = getLenis();
      if (lenis) {
        lenis.start(); // in case useLockScroll still has it stopped
        lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  /* Close the mobile drawer synchronously on any drawer nav-link click.
     Calling setDrawerOpen(false) inside the same event batch as the Link's
     navigate() ensures useLockScroll's cleanup (lenis.start + body overflow
     restore) runs BEFORE SmoothScroll's route-change scroll-to-top effect —
     otherwise the page stays wherever the drawer was because Lenis is
     still paused when scrollTo fires. */
  const handleMobileNavClick = () => {
    setDrawerOpen(false);
  };

  const handleDropdownEnter = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setDropdownOpen(true);
  };

  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setDropdownOpen(false), 150);
  };

  /* Service dropdown item click:
     - same page → scroll directly via the shared helper
     - cross page → navigate with a hash; SmoothScroll provider handles
       the jump-to-top, paint-wait, ScrollTrigger.refresh, then scroll. */
  const handleServiceClick = (id: string) => {
    setDropdownOpen(false);
    setDrawerOpen(false);
    if (loc.pathname === "/services") {
      scrollToSection(id, getLenis());
    } else {
      navigate(`/services#${id}`);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isDark
            ? "bg-[#F7F5F0]/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(27,42,65,0.06)]"
            : "bg-transparent shadow-[0_1px_0_0_rgba(27,42,65,0)]"
        }`}
      >
        {/* Topbar */}
        <div className={`hidden lg:block transition-colors duration-500 ${
          isDark ? "bg-[#0F1A2E]" : ""
        }`}>
          <div className="container flex items-center justify-between py-2 text-base font-body tracking-wide">
            <div className="flex items-center gap-8">
              <a href="tel:+16268880621" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                <Phone className="w-3 h-3" /> +1 (626) 888-0621
              </a>
              <a href="mailto:cal1air@gmail.com" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                <Mail className="w-3 h-3" /> cal1air@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2 text-white/80">
                <MapPin className="w-3 h-3" /> El Monte, CA
              </span>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div className="container flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="h-10 w-10 group-hover:opacity-80 transition-all duration-300 shrink-0">
              <img src="/logo.png" alt="Cal 1 Air LLC" className="w-full h-full object-contain" />
            </div>
            <div className={`hidden sm:block leading-none transition-colors duration-300 ${
              isDark ? "text-slate" : "text-white"
            }`}>
              <span className="font-display text-sm font-bold tracking-wide block">Cal 1 Air <span className="text-terracotta">LLC</span></span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav ref={navRef} className="hidden lg:flex items-center gap-0 relative">
            {/* Active-link indicator — one persistent element that slides
                horizontally between items. initial={false} prevents the
                first-mount animation from an offscreen position. */}
            <motion.span
              className="absolute bottom-0 h-[2px] bg-terracotta pointer-events-none"
              initial={false}
              animate={{
                x: indicator.x,
                width: indicator.w,
                opacity: indicator.visible ? 1 : 0,
              }}
              transition={{
                x: { type: "spring", stiffness: 380, damping: 34, mass: 0.7 },
                width: { type: "spring", stiffness: 380, damping: 34, mass: 0.7 },
                opacity: { duration: 0.22, ease: "easeOut" },
              }}
              style={{ left: 0 }}
            />
            {navLinks.map((link) => (
              <div
                key={link.to}
                className="relative"
                onMouseEnter={link.hasDropdown ? handleDropdownEnter : undefined}
                onMouseLeave={link.hasDropdown ? handleDropdownLeave : undefined}
              >
                <Link
                  to={link.to}
                  onClick={(e) => handleNavLinkClick(e, link.to)}
                  data-nav-active={isActive(link.to) ? "true" : "false"}
                  className={`relative flex items-center gap-1 px-4 py-2 text-base font-body font-medium tracking-wide transition-colors duration-300 ${
                    isDark
                      ? isActive(link.to) ? "text-terracotta" : "text-charcoal/70 hover:text-charcoal"
                      : isActive(link.to) ? "text-white" : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  {link.hasDropdown && (
                    <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`} />
                  )}
                </Link>

                {/* Services Dropdown */}
                {link.hasDropdown && (
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        className="absolute top-full left-0 pt-2 z-50"
                      >
                        <div className="bg-white border border-charcoal/[0.08] min-w-[280px] py-2 shadow-[0_20px_60px_-15px_rgba(15,26,46,0.18)]">
                          {serviceDropdownItems.map((item) => {
                            const Icon = item.icon;
                            return (
                              <button
                                key={item.id}
                                onClick={() => handleServiceClick(item.id)}
                                className="w-full text-left px-5 py-3 flex items-center gap-3.5 text-slate hover:text-terracotta hover:bg-terracotta/[0.06] hover:pl-6 transition-all duration-200 group"
                              >
                                <span className="w-8 h-8 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0 group-hover:bg-terracotta group-hover:text-white transition-colors duration-300">
                                  <Icon className="w-4 h-4" strokeWidth={2} />
                                </span>
                                <span className="font-body text-base font-semibold">{item.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center gap-2 px-5 py-2 text-base font-body font-bold tracking-wide transition-all duration-300 active:scale-[0.97] bg-terracotta text-white hover:bg-terracotta-dark"
          >
            Get a Quote
          </Link>

          <button
            onClick={() => setDrawerOpen(true)}
            className={`lg:hidden p-2 transition-colors ${isDark ? "text-slate" : "text-white"}`}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-slate/50 backdrop-blur-sm z-[90]"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={spring}
              className="fixed top-0 right-0 bottom-0 w-[85vw] max-w-sm bg-[#F7F5F0] z-[100] flex flex-col"
              data-lenis-prevent
            >
              {/* ===== HEADER ===== */}
              <div className="flex items-center justify-between px-5 py-5 border-b border-charcoal/[0.08]">
                <Link to="/" className="flex items-center gap-3" onClick={() => setDrawerOpen(false)}>
                  <div className="h-10 w-10 shrink-0">
                    <img src="/logo.png" alt="Cal 1 Air LLC" className="w-full h-full object-contain" />
                  </div>
                  <div className="leading-none">
                    <span className="text-slate font-display font-bold text-sm tracking-wide block">
                      Cal 1 Air <span className="text-terracotta">LLC</span>
                    </span>
                  </div>
                </Link>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="w-10 h-10 -mr-2 flex items-center justify-center text-charcoal/45 hover:text-charcoal active:scale-90 transition-all rounded-full hover:bg-charcoal/[0.04]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* ===== NAV LINKS ===== */}
              <nav className="flex-1 px-5 py-6 overflow-y-auto">
                <div className="border-t border-charcoal/[0.08]">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.to}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ ...spring, delay: 0.04 * i }}
                    >
                      {link.hasDropdown ? (
                        <>
                          <div className="flex items-center justify-between border-b border-charcoal/[0.08]">
                            <Link
                              to={link.to}
                              onClick={(e) => handleNavLinkClick(e, link.to)}
                              className={`flex-1 flex items-center gap-2.5 py-4 text-base font-display font-semibold transition-colors duration-200 ${
                                isActive(link.to)
                                  ? "text-terracotta"
                                  : "text-slate hover:text-terracotta"
                              }`}
                            >
                              {isActive(link.to) && (
                                <span className="w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
                              )}
                              {link.label}
                            </Link>
                            <button
                              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                              aria-label={mobileServicesOpen ? "Collapse services" : "Expand services"}
                              className="w-10 h-10 flex items-center justify-center text-charcoal/45 hover:text-terracotta transition-colors"
                            >
                              <ChevronDown
                                className={`w-4 h-4 transition-transform duration-300 ${
                                  mobileServicesOpen ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          </div>
                          <AnimatePresence>
                            {mobileServicesOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                className="overflow-hidden bg-charcoal/[0.025]"
                              >
                                <div className="px-2 py-2 space-y-0.5">
                                  {serviceDropdownItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                      <button
                                        key={item.id}
                                        onClick={() => handleServiceClick(item.id)}
                                        className="group w-full text-left flex items-center gap-3 py-2.5 px-3 text-sm font-body font-semibold text-slate hover:text-terracotta hover:bg-white transition-colors duration-200"
                                      >
                                        <span className="w-7 h-7 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0 group-hover:bg-terracotta group-hover:text-white transition-colors">
                                          <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                                        </span>
                                        {item.label}
                                      </button>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          to={link.to}
                          onClick={(e) => handleNavLinkClick(e, link.to)}
                          className={`flex items-center gap-2.5 py-4 text-base font-display font-semibold border-b border-charcoal/[0.08] transition-colors duration-200 ${
                            isActive(link.to)
                              ? "text-terracotta"
                              : "text-slate hover:text-terracotta"
                          }`}
                        >
                          {isActive(link.to) && (
                            <span className="w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
                          )}
                          {link.label}
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* Inline CTA — matches the site's FREE ESTIMATE voice */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.3 }}
                  className="mt-7"
                >
                  <p className="font-body text-[10px] font-bold text-charcoal/55 uppercase tracking-[0.18em] mb-2.5 text-center">
                    No Cost · No Obligation
                  </p>
                  <Link
                    to="/contact"
                    onClick={handleMobileNavClick}
                    className="group flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-dark text-white px-6 py-4 text-base font-body font-bold tracking-wide active:scale-[0.98] transition-all duration-300"
                  >
                    Get a Free Estimate
                  </Link>
                </motion.div>
              </nav>

              {/* ===== CONTACT SECTION ===== */}
              <div className="px-5 py-5 border-t border-charcoal/[0.08] bg-white/50">
                {/* Section kicker */}
                <div className="inline-flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                  <span className="font-body text-[10px] font-bold text-terracotta uppercase tracking-[0.18em]">
                    Get in Touch
                  </span>
                </div>

                <div className="space-y-2">
                  <a
                    href="tel:+16268880621"
                    className="group flex items-center gap-3 -mx-2 px-2 py-2 hover:bg-charcoal/[0.04] transition-colors"
                  >
                    <span className="w-9 h-9 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0 group-hover:bg-terracotta group-hover:text-white transition-colors">
                      <Phone className="w-4 h-4" strokeWidth={2} />
                    </span>
                    <span className="font-body text-sm font-semibold text-slate group-hover:text-terracotta transition-colors">
                      +1 (626) 888-0621
                    </span>
                  </a>
                  <a
                    href="mailto:cal1air@gmail.com"
                    className="group flex items-center gap-3 -mx-2 px-2 py-2 hover:bg-charcoal/[0.04] transition-colors"
                  >
                    <span className="w-9 h-9 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0 group-hover:bg-terracotta group-hover:text-white transition-colors">
                      <Mail className="w-4 h-4" strokeWidth={2} />
                    </span>
                    <span className="font-body text-sm font-semibold text-slate group-hover:text-terracotta transition-colors break-all">
                      cal1air@gmail.com
                    </span>
                  </a>
                  <div className="flex items-center gap-3 px-0 py-2">
                    <span className="w-9 h-9 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" strokeWidth={2} />
                    </span>
                    <span className="font-body text-sm font-semibold text-slate">
                      El Monte, CA
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
