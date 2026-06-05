import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Mail, Send, CheckCircle2 } from "lucide-react";
import { useState, useEffect, useRef, FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { usePageTitle } from "@/hooks/use-page-title";

import { getLenis } from "@/components/SmoothScroll";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const spring = { type: "spring" as const, stiffness: 120, damping: 20 };

/* Mirrors the 5 HVAC services on the homepage / navbar dropdown. */
const serviceOptions = [
  "Air Conditioning Service",
  "HVAC Repair",
  "Preventive Maintenance",
  "Installation Support",
  "Other",
];

/* Generic contact details — matches Navbar / Footer placeholders. */
const contactMethods = [
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (626) 888-0621",
    href: "tel:+16268880621",
  },
  {
    icon: Mail,
    label: "Email",
    value: "cal1air@gmail.com",
    href: "mailto:cal1air@gmail.com",
  },
  {
    icon: MapPin,
    label: "Service Area",
    value: "El Monte, CA & Nearby Areas",
    href: null,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon – Fri · 8am – 6pm",
    href: null,
  },
];

export default function Contact() {
  usePageTitle("Contact Us");
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service") || "";
  const [submitted, setSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState(preselectedService);
  const formRef = useRef<HTMLElement>(null);

  // Auto-scroll to form when service is pre-selected from /services link.
  // Prefer Lenis when active so the scroll matches the rest of the site's
  // smoothing; fall back to native when Lenis is off (reduced motion).
  useEffect(() => {
    if (!preselectedService || !formRef.current) return;
    const timer = setTimeout(() => {
      const target = formRef.current;
      if (!target) return;
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(target, { offset: -80, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="grain-overlay">
      {/* ===== HERO BANNER — bottom-anchored, mobile-first ===== */}
      <section className="relative min-h-[480px] sm:min-h-[620px] lg:min-h-[760px] flex flex-col justify-end overflow-hidden pt-20 sm:pt-28 lg:pt-32">
        <div className="absolute inset-0" data-animate="hero-bg">
          <img src="/images/contact-banner.jpg" alt="HVAC technician inspecting outdoor unit" className="absolute inset-0 w-full h-full object-cover" />
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-[#0F1A2E] via-[#0F1A2E]/70 to-transparent" />

        <div className="container relative pb-9 sm:pb-14 lg:pb-20">
          <div className="max-w-2xl">
            {/* Kicker */}
            <div
              className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6"
              data-animate="hero-sub"
            >
              <span className="w-7 h-7 rounded-full bg-terracotta/25 flex items-center justify-center shrink-0">
                <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
              </span>
              <span className="text-white font-body text-sm sm:text-base font-bold">
                Get in Touch
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-display font-bold text-white leading-[1.05] tracking-tight text-[2rem] sm:text-5xl md:text-6xl lg:text-7xl"
              data-animate="hero-headline"
            >
              <span className="block">Let's get you</span>
              <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 mt-2 italic">
                COMFORTABLE.
              </span>
            </h1>

            {/* Tagline */}
            <p
              className="text-white/85 font-body text-sm sm:text-lg lg:text-xl leading-relaxed mt-4 sm:mt-6 max-w-[50ch]"
              data-animate="hero-sub"
            >
              Tell us what you need. We'll get back to you with honest answers and
              a free, no-obligation quote.
            </p>
          </div>
        </div>
      </section>

      {/* ===== CONTACT — 5/7 split: info left, form right ===== */}
      <section
        ref={formRef}
        className="py-12 sm:py-20 lg:py-28 bg-[#F7F5F0] scroll-mt-24"
      >
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16">
            {/* LEFT — contact info, slides in from left */}
            <div className="lg:col-span-5" data-animate="slide-left">
              {/* Kicker */}
              <div className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6">
                <span className="w-7 h-7 rounded-full bg-terracotta/15 flex items-center justify-center shrink-0">
                  <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
                </span>
                <span className="text-terracotta font-body text-sm sm:text-base font-bold">
                  Reach Us
                </span>
              </div>

              {/* Headline — line-mask split reveal */}
              <h2
                className="font-display font-bold text-slate leading-[1.05] tracking-tight text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl mb-7 sm:mb-9"
                data-animate="section-heading"
              >
                <span className="block">We'd love to</span>
                <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 mt-2 italic">
                  HEAR FROM YOU.
                </span>
              </h2>

              {/* Contact methods list — staggered row-by-row reveal */}
              <div
                className="border-t border-charcoal/[0.08]"
                data-animate="stagger"
              >
                {contactMethods.map((m) => {
                  const Icon = m.icon;
                  const inner = (
                    <>
                      <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0 group-hover:bg-terracotta group-hover:text-white transition-colors duration-300">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-body text-xs font-bold text-charcoal/55 uppercase tracking-[0.18em] mb-1">
                          {m.label}
                        </p>
                        <p className="font-display text-base sm:text-lg lg:text-xl font-bold text-slate group-hover:text-terracotta tracking-tight leading-snug transition-colors duration-300 break-all sm:break-normal">
                          {m.value}
                        </p>
                        {m.sub && (
                          <p className="font-body text-xs sm:text-sm text-charcoal/55 mt-1">
                            {m.sub}
                          </p>
                        )}
                      </div>
                    </>
                  );

                  return m.href ? (
                    <a
                      key={m.label}
                      href={m.href}
                      className="group flex items-center gap-4 sm:gap-5 py-4 sm:py-5 lg:py-6 border-b border-charcoal/[0.08] hover:pl-2 transition-all duration-300"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div
                      key={m.label}
                      className="group flex items-center gap-4 sm:gap-5 py-4 sm:py-5 lg:py-6 border-b border-charcoal/[0.08]"
                    >
                      {inner}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT — contact form, slides in from right */}
            <div className="lg:col-span-7" data-animate="slide-right">
              <div className="bg-white border border-charcoal/[0.08] p-6 sm:p-8 lg:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={spring}
                    className="flex flex-col items-center justify-center text-center py-12 sm:py-16"
                  >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-terracotta/15 text-terracotta flex items-center justify-center mb-5">
                      <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={2} />
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate tracking-tight mb-2">
                      Message sent.
                    </h3>
                    <p className="text-charcoal/65 font-body text-sm sm:text-base text-pretty max-w-[40ch]">
                      Thanks — we'll get back to you with a free estimate within
                      one business day.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-7">
                    {/* Name */}
                    <div>
                      <label className="block font-body text-xs font-bold tracking-[0.18em] uppercase text-charcoal/60 mb-2 sm:mb-3">
                        Name *
                      </label>
                      <input
                        required
                        type="text"
                        className="w-full bg-transparent border-0 border-b border-charcoal/15 pb-2.5 sm:pb-3 font-body text-base sm:text-lg text-slate placeholder:text-charcoal/30 focus:outline-none focus:border-terracotta transition-colors"
                        placeholder="Your name"
                      />
                    </div>

                    {/* Email + Phone — 2 col on tablet+ */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7">
                      <div>
                        <label className="block font-body text-xs font-bold tracking-[0.18em] uppercase text-charcoal/60 mb-2 sm:mb-3">
                          Email *
                        </label>
                        <input
                          required
                          type="email"
                          className="w-full bg-transparent border-0 border-b border-charcoal/15 pb-2.5 sm:pb-3 font-body text-base sm:text-lg text-slate placeholder:text-charcoal/30 focus:outline-none focus:border-terracotta transition-colors"
                          placeholder="you@example.com"
                        />
                      </div>
                      <div>
                        <label className="block font-body text-xs font-bold tracking-[0.18em] uppercase text-charcoal/60 mb-2 sm:mb-3">
                          Phone (optional)
                        </label>
                        <input
                          type="tel"
                          className="w-full bg-transparent border-0 border-b border-charcoal/15 pb-2.5 sm:pb-3 font-body text-base sm:text-lg text-slate placeholder:text-charcoal/30 focus:outline-none focus:border-terracotta transition-colors"
                          placeholder="(626) 888-0621"
                        />
                      </div>
                    </div>

                    {/* Service */}
                    <div>
                      <label className="block font-body text-xs font-bold tracking-[0.18em] uppercase text-charcoal/60 mb-2 sm:mb-3">
                        Service Needed *
                      </label>
                      <Select
                        required
                        value={selectedService}
                        onValueChange={setSelectedService}
                      >
                        <SelectTrigger className="w-full h-auto rounded-none border-0 border-b border-charcoal/15 bg-transparent px-0 pb-2.5 sm:pb-3 pt-0 font-body text-base sm:text-lg text-slate shadow-none ring-0 ring-offset-0 focus:ring-0 focus:ring-offset-0 focus:border-terracotta data-[placeholder]:text-charcoal/30 transition-colors [&>svg]:text-charcoal/40">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent className="rounded-none border-charcoal/10 bg-white shadow-lg">
                          {serviceOptions.map((service) => (
                            <SelectItem
                              key={service}
                              value={service}
                              className="font-body text-base text-slate cursor-pointer rounded-none py-2.5 pl-8 pr-4 focus:bg-terracotta/10 focus:text-slate"
                            >
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block font-body text-xs font-bold tracking-[0.18em] uppercase text-charcoal/60 mb-2 sm:mb-3">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={4}
                        className="w-full bg-transparent border-0 border-b border-charcoal/15 pb-2.5 sm:pb-3 font-body text-base sm:text-lg text-slate placeholder:text-charcoal/30 focus:outline-none focus:border-terracotta transition-colors resize-none"
                        placeholder="Tell us what's going on…"
                      />
                    </div>

                    {/* Consent */}
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        className="mt-1 w-4 h-4 accent-terracotta shrink-0"
                      />
                      <span className="text-xs sm:text-sm font-medium text-charcoal/70 font-body leading-relaxed">
                        I consent to Cal 1 Air LLC contacting me about my request.
                      </span>
                    </label>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="group w-full inline-flex items-center justify-center gap-2 bg-terracotta hover:bg-terracotta-dark text-white py-4 sm:py-5 font-body text-base sm:text-lg font-bold tracking-wide active:scale-[0.98] transition-all duration-300"
                    >
                      Send Message
                      <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MAP ===== */}
      <section className="relative">
        <div className="relative" data-animate="image-reveal">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52975.99180687562!2d-118.0632!3d34.0686!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2ce3258e10275%3A0x23043113b8ea7867!2sEl%20Monte%2C%20CA!5e0!3m2!1sen!2sus!4v1776537190057!5m2!1sen!2sus"
            className="w-full border-0 block h-[360px] sm:h-[440px] lg:h-[500px]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Service Area Map"
          />

        </div>
      </section>
    </div>
  );
}
