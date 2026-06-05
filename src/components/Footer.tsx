import { Link, useLocation, useNavigate } from "react-router-dom";
import { Phone, MapPin, Mail, ArrowUpRight, Facebook, Instagram, Linkedin, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

import { scrollToSection } from "@/lib/scroll-to-section";
import { getLenis } from "./SmoothScroll";

const spring = { type: "spring" as const, stiffness: 120, damping: 20 };

const quickLinks = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },

  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

/* Mirrors the 5 HVAC services on the homepage / navbar dropdown. */
const serviceLinks = [
  { label: "Air Conditioning Service", id: "cooling" },
  { label: "HVAC Repair", id: "repair" },
  { label: "Preventive Maintenance", id: "maintenance" },
  { label: "Installation Support", id: "installation" },
];

const marqueeItems = [
  "Contact Us for a Quote",
  "Local HVAC Service in El Monte",
  "Air Conditioning & Repair",
  "Honest, Upfront Pricing",
  "Contact Us for a Quote",
  "Local HVAC Service in El Monte",
  "Air Conditioning & Repair",
  "Honest, Upfront Pricing",
];

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleServiceClick = (id: string) => {
    if (location.pathname === "/services") {
      scrollToSection(id, getLenis());
    } else {
      navigate(`/services#${id}`);
    }
  };

  const isHome = location.pathname === "/";
  const isContact = location.pathname === "/contact";
  const isServices = location.pathname === "/services";
  const isAbout = location.pathname === "/about";

  // Catch both /blog and /blog/<slug> — blog posts have their own inline CTA
  const isBlogPath = location.pathname.startsWith("/blog");
  // Hide the footer CTA on pages that already render their own page-level CTA
  const showCta = !isHome && !isContact && !isServices && !isAbout && !isBlogPath;

  return (
    <footer className="bg-[#0F1A2E] text-white/80 overflow-hidden pb-16 lg:pb-0 relative">
      {/* Atmospheric glow — subtle depth, anchored to brand block */}
      <div className="absolute top-20 left-0 w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] bg-terracotta/[0.06] rounded-full blur-3xl pointer-events-none" />

      {/* ===== Oversized CTA — hidden on home / contact / services ===== */}
      {showCta && (
        <div className="bg-terracotta">
          <div className="container py-8 sm:py-10 lg:py-14">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={spring}
            >
              <p className="text-white/90 font-body text-sm sm:text-base font-semibold tracking-wide mb-3 sm:mb-4">
                No cost · No obligation
              </p>
              <Link to="/contact" className="group inline-block">
                <h2 className="font-display text-[clamp(1.75rem,6vw,4.5rem)] font-bold text-white leading-[0.95] tracking-tighter transition-colors duration-500 group-hover:text-slate">
                  Get a Free Estimate
                  <span className="inline-block ml-2 sm:ml-3 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 align-baseline">
                    <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-white" />
                  </span>
                </h2>
              </Link>
              <a
                href="tel:+16268880621"
                className="inline-flex items-center gap-2 mt-4 sm:mt-5 text-white/90 hover:text-slate transition-colors font-body text-sm sm:text-base font-medium tracking-wide"
              >
                <Phone className="w-3.5 h-3.5" />
                +1 (626) 888-0621
              </a>
            </motion.div>
          </div>
        </div>
      )}

      {/* ===== Kinetic marquee strip ===== */}
      {showCta && (
        <div className="bg-terracotta-dark py-2.5 sm:py-3 overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {marqueeItems.map((item, i) => (
              <span
                key={i}
                className="mx-5 sm:mx-8 text-white font-display text-base sm:text-lg lg:text-xl italic tracking-tight shrink-0"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ===== Footer grid — mobile: 1-col, tablet: 2-col, desktop: 12-col ===== */}
      <div className="container py-10 sm:py-14 lg:py-16 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 lg:gap-6">
          {/* Brand — full width on mobile, full width on tablet, 4-col on desktop */}
          <div className="sm:col-span-2 md:col-span-4 space-y-5">
            <Link to="/" className="flex items-center gap-3">
              <div className="h-10 w-10 shrink-0">
                <img src="/logo.png" alt="Cal 1 Air LLC" className="w-full h-full object-contain" />
              </div>
              <div className="leading-none">
                <span className="font-display text-white font-bold text-sm tracking-wide block">
                  Cal 1 Air
                </span>
                <span className="font-display text-sm font-bold tracking-wide block mt-0.5 text-terracotta">
                  LLC
                </span>
              </div>
            </Link>
            <p className="text-sm sm:text-base font-medium leading-relaxed text-white/75 max-w-[42ch] font-body text-pretty">
              Air conditioning and HVAC services for homeowners and small businesses
              in El Monte and nearby areas.
            </p>

            {/* Trust microcopy */}
            <div className="flex items-center gap-2.5 pt-1">
              <ShieldCheck className="w-4 h-4 text-terracotta shrink-0" strokeWidth={2} />
              <span className="text-xs sm:text-sm font-semibold text-white/65">
                Licensed · Insured · EPA Certified
              </span>
            </div>

            {/* Social row — 40px tap targets */}
            <div className="flex items-center gap-2 pt-2">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Linkedin, label: "LinkedIn" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/[0.04] hover:bg-terracotta border border-white/[0.08] hover:border-terracotta flex items-center justify-center text-white/65 hover:text-white transition-all duration-300"
                >
                  <Icon className="w-4 h-4" strokeWidth={2} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <div className="inline-flex items-center gap-2.5 mb-4 sm:mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
              <h4 className="font-body text-base font-bold text-white">Navigation</h4>
            </div>
            <nav className="space-y-2 sm:space-y-2.5">
              {quickLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-sm sm:text-base font-medium font-body text-white/70 hover:text-terracotta hover:pl-1 transition-all duration-200 py-1"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services Links */}
          <div className="md:col-span-3">
            <div className="inline-flex items-center gap-2.5 mb-4 sm:mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
              <h4 className="font-body text-base font-bold text-white">Services</h4>
            </div>
            <nav className="space-y-2 sm:space-y-2.5">
              {serviceLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleServiceClick(link.id)}
                  className="block text-sm sm:text-base font-medium font-body text-white/70 hover:text-terracotta hover:pl-1 transition-all duration-200 text-left py-1"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact — full width on mobile so phone CTA gets full tap area */}
          <div className="sm:col-span-2 md:col-span-3">
            <div className="inline-flex items-center gap-2.5 mb-4 sm:mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
              <h4 className="font-body text-base font-bold text-white">Contact</h4>
            </div>

            {/* Phone — primary contact action */}
            <a href="tel:+16268880621" className="group block mb-5">
              <span className="block font-body text-xs font-bold text-white/45 mb-1">
                Call us
              </span>
              <span className="flex items-center gap-2 font-display text-lg sm:text-xl font-bold text-white group-hover:text-terracotta transition-colors duration-200 tracking-tight">
                <Phone className="w-4 h-4 text-terracotta shrink-0" strokeWidth={2.25} />
                +1 (626) 888-0621
              </span>
            </a>

            {/* Email + location */}
            <div className="space-y-3 text-sm sm:text-base font-medium font-body text-white/70">
              <a
                href="mailto:cal1air@gmail.com"
                className="flex items-center gap-2.5 hover:text-terracotta transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-terracotta/60 shrink-0" />
                <span className="truncate">cal1air@gmail.com</span>
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-terracotta/60 shrink-0" /> El Monte, CA
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Bottom bar — stacks on mobile, splits on tablet+ ===== */}
      <div className="border-t border-white/[0.06] relative">
        <div className="container py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm font-medium text-white/55 font-body text-center sm:text-left">
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-white/80 font-semibold">Cal 1 Air LLC</span>
            {" "}· Reg. No. 202024510435 · All Rights Reserved
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs sm:text-sm font-medium text-white/55 font-body">
            <a href="#" className="hover:text-terracotta transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-terracotta transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-terracotta transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
