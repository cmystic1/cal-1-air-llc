import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Phone,
  Snowflake,
  Wrench,
  HardHat,
  Wind,
} from "lucide-react";
import { Link } from "react-router-dom";
import { usePageTitle } from "@/hooks/use-page-title";

const spring = { type: "spring" as const, stiffness: 120, damping: 20 };

/* 5 generic HVAC services — broad enough for any HVAC company.
   IDs match the homepage services + navbar dropdown for #anchor links. */
const services = [
  {
    id: "cooling",
    icon: Snowflake,
    title: "Air Conditioning Service",
    headlineLead: "Air Conditioning",
    headlineHighlight: "SERVICE.",
    image: "/images/service-ac.jpg",
    imageHint:
      "Outdoor AC condenser unit being serviced — technician with gauges, clean install",
    desc: "Support for cooling systems, including common service calls, inspection, and troubleshooting for day-to-day performance issues.",
    items: [
      "Cooling System Checks",
      "Basic Troubleshooting",
      "Service Appointments",
      "Inspection & Diagnostics",
      "Performance Optimization",
      "Seasonal Tune-Ups",
    ],
  },
  {
    id: "repair",
    icon: Wrench,
    title: "HVAC Repair",
    headlineLead: "HVAC",
    headlineHighlight: "REPAIR.",
    image: "/images/service-repair.jpg",
    imageHint:
      "Technician with diagnostic tools — repairing residential HVAC equipment",
    desc: "Repair help for heating and cooling equipment when systems are not working as expected or need attention.",
    items: [
      "System Diagnostics",
      "Repair Visits",
      "Performance Checks",
      "All Major Brands",
      "Heating & Cooling Systems",
      "Honest Assessments",
    ],
  },
  {
    id: "maintenance",
    icon: Wind,
    title: "Preventive Maintenance",
    headlineLead: "Preventive",
    headlineHighlight: "MAINTENANCE.",
    image: "/images/service-maintenance.jpg",
    imageHint:
      "Technician performing routine HVAC maintenance — filter inspection, clean equipment",
    desc: "Routine maintenance to help keep equipment running more reliably and to catch small issues early.",
    items: [
      "Seasonal Tune-Ups",
      "Filter & Component Checks",
      "Ongoing Maintenance Visits",
      "System Inspections",
      "Efficiency Optimization",
      "Preventive Care Plans",
    ],
  },
  {
    id: "installation",
    icon: HardHat,
    title: "Installation Support",
    headlineLead: "Installation",
    headlineHighlight: "SUPPORT.",
    image: "/images/service-install.jpg",
    imageHint:
      "New HVAC unit being installed — clean equipment, professional install in progress",
    desc: "Help with replacing or installing equipment, including equipment replacement, new system setup, and installation consultation.",
    items: [
      "Equipment Replacement",
      "New System Setup",
      "Installation Consultation",
      "System Sizing",
      "Professional Installation",
      "Post-Install Support",
    ],
  },
];

export default function Services() {
  usePageTitle("Our Services");

  return (
    <div className="grain-overlay">
      {/* ===== HERO BANNER — mobile-first sizing, scales up at breakpoints ===== */}
      <section className="relative min-h-[520px] sm:min-h-[620px] lg:min-h-[760px] flex flex-col justify-end overflow-hidden pt-24 sm:pt-28 lg:pt-32">
        {/* Background image fills the entire hero */}
        <div className="absolute inset-0" data-animate="hero-bg">
          <img src="/images/services-banner.jpg" alt="HVAC service equipment" className="absolute inset-0 w-full h-full object-cover" />
        </div>

        {/* Gradient — bottom 70%, top of image stays visible */}
        <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-[#0F1A2E] via-[#0F1A2E]/70 to-transparent" />

        {/* Content anchored to bottom-left */}
        <div className="container relative pb-10 sm:pb-14 lg:pb-20">
          <div className="max-w-2xl">
            {/* Kicker */}
            <div
              className="inline-flex items-center gap-2.5 sm:gap-3 mb-5 sm:mb-6"
              data-animate="hero-sub"
            >
              <span className="w-7 h-7 rounded-full bg-terracotta/25 flex items-center justify-center shrink-0">
                <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
              </span>
              <span className="text-white font-body text-sm sm:text-base font-bold">
                Our Services
              </span>
            </div>

            {/* Headline — mobile-first scaling */}
            <h1
              className="font-display font-bold text-white leading-[1.05] tracking-tight text-[2.25rem] sm:text-5xl md:text-6xl lg:text-7xl"
              data-animate="hero-headline"
            >
              <span className="block">Heating &amp; Air Conditioning</span>
              <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 mt-2 italic">
                SERVICES.
              </span>
            </h1>

            {/* Tagline */}
            <p
              className="text-white/85 font-body text-base sm:text-lg lg:text-xl leading-relaxed mt-5 sm:mt-6 max-w-[45ch]"
              data-animate="hero-sub"
            >
              Same-day repair. Expert installation. Honest pricing.
            </p>
          </div>
        </div>
      </section>

      {/* ===== SERVICE ROWS — alternating image / content ===== */}
      <section className="py-14 sm:py-20 lg:py-28 bg-[#F7F5F0]">
        <div className="container space-y-5 sm:space-y-7 lg:space-y-8">
          {services.map((s, i) => {
            const isReversed = i % 2 === 1;
            const num = String(i + 1).padStart(2, "0");
            const Icon = s.icon;

            return (
              <article
                key={s.id}
                id={s.id}
                className="bg-white border border-charcoal/[0.06] hover:border-terracotta/20 transition-colors duration-500 scroll-mt-24 sm:scroll-mt-28 overflow-hidden"
                data-animate="reveal-scale"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Image — scale-clip reveal + inner parallax */}
                  <div
                    className={`lg:col-span-5 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <div
                      className="relative overflow-hidden h-full min-h-[200px] sm:min-h-[280px] lg:min-h-[400px] aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto group"
                      data-animate="image-scale"
                    >
                      <div
                        className="absolute inset-0 w-full h-full group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                        data-animate="parallax"
                      >
                        <img src={s.image} alt={s.title} className="absolute inset-0 w-full h-full object-cover" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`lg:col-span-7 p-6 sm:p-8 lg:p-12 flex flex-col justify-center ${isReversed ? "lg:order-1" : "lg:order-2"}`}
                  >
                    {/* Kicker with counter on service number */}
                    <div className="flex items-center gap-3 mb-4 sm:mb-5">
                      <span className="w-9 h-9 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" strokeWidth={2} />
                      </span>
                      <span className="text-terracotta font-body text-sm sm:text-base font-bold">
                        Service {num}
                      </span>
                    </div>

                    {/* Headline — line-mask reveal on scroll */}
                    <h2
                      className="font-display font-bold text-slate leading-[1.1] tracking-tight text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] mb-4 sm:mb-5"
                      data-animate="section-heading"
                    >
                      {s.headlineLead}{" "}
                      <span className="inline-block bg-terracotta text-white px-2 sm:px-2.5 py-0.5 italic align-baseline">
                        {s.headlineHighlight}
                      </span>
                    </h2>

                    {/* Description */}
                    <p className="text-charcoal/70 font-body text-base lg:text-lg leading-relaxed mb-6 sm:mb-7 max-w-[55ch]">
                      {s.desc}
                    </p>

                    {/* Items — staggered bullet entrance */}
                    <ul
                      className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-7 sm:mb-8"
                      data-animate="stagger"
                    >
                      {s.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-charcoal/80 font-body text-sm sm:text-[0.95rem] font-medium"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* CTAs — stack on mobile, inline on tablet+ */}
                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
                      <Link
                        to={`/contact?service=${encodeURIComponent(s.title)}`}
                        className="group inline-flex items-center justify-center sm:justify-start gap-2 bg-terracotta text-white px-6 py-3.5 font-body text-base font-bold tracking-wide hover:bg-terracotta-dark active:scale-[0.98] transition-all duration-300 w-full sm:w-auto"
                      >
                        Get a Free Quote
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                      <a
                        href="tel:+16268880621"
                        className="group inline-flex items-center justify-center sm:justify-start gap-2 text-slate font-body text-base font-bold hover:text-terracotta transition-colors duration-300 px-3 py-3 w-full sm:w-auto"
                      >
                        <Phone className="w-4 h-4" />
                        <span className="relative">
                          or call now
                          <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-slate/30 group-hover:bg-terracotta transition-colors duration-300" />
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ===== FINAL CTA — matches homepage rhythm, mobile-first ===== */}
      <section className="bg-slate relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] sm:w-[600px] h-[500px] sm:h-[600px] bg-terracotta/10 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3" />

        <div className="container py-14 sm:py-20 lg:py-28 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start lg:items-center"
          >
            {/* LEFT — copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 mb-5 sm:mb-7">
                <span className="w-7 h-7 rounded-full bg-terracotta/15 flex items-center justify-center shrink-0">
                  <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
                </span>
                <span className="text-terracotta font-body text-sm sm:text-base font-bold">
                  No Cost · No Obligation
                </span>
              </div>

              <h2 className="font-display font-bold text-white leading-[1.1] tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                Schedule your{" "}
                <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 italic align-baseline">
                  FREE ESTIMATE
                </span>{" "}
                today.
              </h2>

              <p className="text-white/75 font-body text-base sm:text-lg lg:text-xl leading-relaxed mt-5 sm:mt-7 max-w-[50ch]">
                Same-day service. Honest pricing. No high-pressure sales — ever.
              </p>
            </div>

            {/* RIGHT — action module */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: 0.15 }}
              className="lg:col-span-5 w-full"
            >
              <div className="bg-white/[0.03] border border-white/[0.1] p-6 sm:p-8 lg:p-9 backdrop-blur-sm">
                <p className="text-white/55 font-body text-xs font-bold uppercase tracking-[0.18em] mb-3 text-center">
                  Talk to a real tech
                </p>
                <a
                  href="tel:+16268880621"
                  className="group flex items-center justify-center gap-3 font-display text-xl sm:text-2xl md:text-[1.75rem] font-bold text-white hover:text-terracotta transition-colors duration-300 tracking-tight leading-none"
                >
                  <Phone
                    className="w-5 h-5 sm:w-6 sm:h-6 text-terracotta shrink-0"
                    strokeWidth={2.25}
                  />
                  +1 (626) 888-0621
                </a>

                <div className="flex items-center gap-4 my-6 sm:my-7">
                  <span className="flex-1 h-px bg-white/10" />
                  <span className="text-white/40 font-body text-xs font-bold tracking-widest">
                    OR
                  </span>
                  <span className="flex-1 h-px bg-white/10" />
                </div>

                <Link
                  to="/contact"
                  className="group flex items-center justify-center gap-2 bg-terracotta text-white px-6 sm:px-7 py-4 font-body text-base font-bold tracking-wide hover:bg-terracotta-dark active:scale-[0.98] transition-all duration-300 w-full"
                >
                  Get My Free Estimate
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
