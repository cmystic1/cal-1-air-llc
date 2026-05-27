import { motion } from "framer-motion";
import {
  ArrowRight,
  Phone,
  Quote,
  Users,
  Award,
  Zap,
  ShieldCheck,
  Clock,
  Handshake,
} from "lucide-react";
import { Link } from "react-router-dom";
import { usePageTitle } from "@/hooks/use-page-title";


const spring = { type: "spring" as const, stiffness: 120, damping: 20 };

/* Generic milestones for the company timeline.
   Edit the year + label freely — works for any HVAC company's story. */
const milestones = [
  {
    year: "2020",
    label: "Founded",
    desc: "Cal 1 Air LLC was registered as a California LLC in El Monte, ready to serve the local community.",
  },
  {
    year: "2022",
    label: "Growing roots",
    desc: "Built a steady client base of homeowners and small businesses across El Monte and nearby areas.",
  },
  {
    year: "2024",
    label: "Local reputation",
    desc: "Known locally for reliable air conditioning service, honest assessments, and straightforward pricing.",
  },
  {
    year: "Today",
    label: "Serving El Monte",
    desc: "Providing HVAC support to homes and businesses in El Monte and nearby communities.",
  },
];

/* Generic HVAC promises — works for any HVAC company. */
const promises = [
  {
    icon: Users,
    label: "Locally Owned",
    desc: "Local crew, not a national franchise.",
  },
  {
    icon: Award,
    label: "EPA-Certified",
    desc: "Factory-trained on every major brand.",
  },
  {
    icon: Zap,
    label: "Same-Day Service",
    desc: "Most repairs handled the day you call.",
  },
  {
    icon: ShieldCheck,
    label: "Satisfaction Guaranteed",
    desc: "We stand behind every job we do.",
  },
  {
    icon: Clock,
    label: "24/7 Emergency",
    desc: "Real techs on call when you need us.",
  },
  {
    icon: Handshake,
    label: "Honest Pricing",
    desc: "Quote in writing before we touch a thing.",
  },
];

export default function About() {
  usePageTitle("About Us");

  return (
    <div className="grain-overlay">
      {/* ===== HERO BANNER — bottom-anchored, mobile-first ===== */}
      <section className="relative min-h-[480px] sm:min-h-[620px] lg:min-h-[760px] flex flex-col justify-end overflow-hidden pt-20 sm:pt-28 lg:pt-32">
        <div className="absolute inset-0" data-animate="hero-bg">
          <img src="/images/about-team.jpg" alt="HVAC technician at work" className="absolute inset-0 w-full h-full object-cover" />
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-[#0F1A2E] via-[#0F1A2E]/70 to-transparent" />

        <div className="container relative pb-9 sm:pb-14 lg:pb-20">
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6"
              data-animate="hero-sub"
            >
              <span className="w-7 h-7 rounded-full bg-terracotta/25 flex items-center justify-center shrink-0">
                <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
              </span>
              <span className="text-white font-body text-sm sm:text-base font-bold">
                About Us
              </span>
            </div>

            <h1
              className="font-display font-bold text-white leading-[1.05] tracking-tight text-[2rem] sm:text-5xl md:text-6xl lg:text-7xl"
              data-animate="hero-headline"
            >
              <span className="block">Your local HVAC</span>
              <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 mt-2 italic">
                PROFESSIONALS.
              </span>
            </h1>

            <p
              className="text-white/85 font-body text-sm sm:text-lg lg:text-xl leading-relaxed mt-4 sm:mt-6 max-w-[45ch]"
              data-animate="hero-sub"
            >
              Local HVAC service in El Monte since 2020.
            </p>
          </div>
        </div>
      </section>

      {/* ===== STORY — centered editorial spread with pull quote ===== */}
      <section className="py-12 sm:py-20 lg:py-28 bg-[#F7F5F0]">
        <div className="container">
          {/* Centered header */}
          <div className="max-w-3xl mx-auto text-center">
            <div
              className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6 justify-center"
              data-animate="reveal"
            >
              <span className="w-7 h-7 rounded-full bg-terracotta/15 flex items-center justify-center shrink-0">
                <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
              </span>
              <span className="text-terracotta font-body text-sm sm:text-base font-bold">
                Our Story
              </span>
            </div>

            <h2
              className="font-display font-bold text-slate leading-[1.05] tracking-tight text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl"
              data-animate="section-heading"
            >
              <span className="block">Built on craft.</span>
              <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 mt-2 italic">
                RUN BY LOCALS.
              </span>
            </h2>
          </div>

          {/* Editorial body — narrow column with pull quote */}
          <div className="max-w-2xl mx-auto mt-8 sm:mt-14 lg:mt-16">
            <p
              className="text-charcoal/85 font-body text-base sm:text-lg lg:text-xl leading-relaxed text-pretty"
              data-animate="reveal"
            >
              Cal 1 Air LLC is a local California LLC based in El Monte. We
              started with a simple approach: show up on time, do the work
              right, and charge what you said you'd charge. That's still how
              we run every job today.
            </p>

            {/* Pull quote — dramatic pop-in on scroll */}
            <figure
              className="my-8 sm:my-12 relative pl-5 sm:pl-8 border-l-[3px] border-terracotta"
              data-animate="quote-pop"
            >
              <Quote
                className="absolute -top-1 -left-3 sm:-left-4 w-6 h-6 sm:w-8 sm:h-8 text-terracotta bg-[#F7F5F0] p-1"
                strokeWidth={2.25}
              />
              <blockquote className="font-display text-lg sm:text-2xl lg:text-3xl font-bold italic text-slate tracking-tight leading-snug">
                "Show up on time. Do the work right. Charge what you said
                you'd charge."
              </blockquote>
              <figcaption className="font-body text-xs sm:text-sm font-semibold text-charcoal/55 mt-3 sm:mt-4">
                — Our founding promise
              </figcaption>
            </figure>

            <p
              className="text-charcoal/75 font-body text-sm sm:text-base lg:text-[1.05rem] leading-relaxed text-pretty"
              data-animate="reveal"
            >
              We're a small, local team — not a national franchise. The
              technician at your door is the same person who answered the
              phone, trained on your system, and stands behind the work.
              Registered in California since 2020 and focused on serving
              El Monte and surrounding communities.
            </p>
          </div>

          {/* Editorial image — dramatic scale-clip reveal + inner parallax */}
          <div className="max-w-5xl mx-auto mt-10 sm:mt-16 lg:mt-20">
            <div
              className="aspect-[4/3] sm:aspect-[21/9] overflow-hidden"
              data-animate="image-scale"
            >
              <div className="w-full h-full" data-animate="parallax-strong">
                <img src="/images/about-banner.jpg" alt="HVAC service equipment on rooftop" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TIMELINE — milestone cards (mobile vertical / desktop horizontal rail) ===== */}
      <section className="py-12 sm:py-20 lg:py-28 bg-white">
        <div className="container">
          {/* Header */}
          <div className="max-w-2xl mb-8 sm:mb-14 lg:mb-16">
            <div
              className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6"
              data-animate="reveal"
            >
              <span className="w-7 h-7 rounded-full bg-terracotta/15 flex items-center justify-center shrink-0">
                <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
              </span>
              <span className="text-terracotta font-body text-sm sm:text-base font-bold">
                Our Journey
              </span>
            </div>

            <h2
              className="font-display font-bold text-slate leading-[1.05] tracking-tight text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl"
              data-animate="section-heading"
            >
              <span className="block">The story so far,</span>
              <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 mt-2 italic">
                BY THE YEAR.
              </span>
            </h2>
          </div>

          {/* Milestone cards — staggered card entrance, random order */}
          <div className="relative">
            {/* Continuous top rail (desktop only) */}
            <div className="hidden lg:block absolute top-3 left-0 right-0 h-px bg-charcoal/[0.12]" />

            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-charcoal/[0.08] lg:bg-transparent lg:gap-8"
              data-animate="stagger-cards"
            >
              {milestones.map((m) => (
                <div
                  key={m.year}
                  className="relative bg-white lg:bg-transparent p-5 sm:p-7 lg:p-0 lg:pt-8 group"
                >
                  {/* Marker dot — sits on the rail on desktop */}
                  <span className="hidden lg:flex absolute top-0 left-0 w-6 h-6 -translate-y-1/2 items-center justify-center rounded-full bg-white border-[3px] border-terracotta group-hover:scale-110 transition-transform duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                  </span>

                  {/* Year — display, big */}
                  <span className="block font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-terracotta tracking-tight leading-none mb-2.5 sm:mb-4">
                    {m.year}
                  </span>

                  {/* Milestone label */}
                  <h3 className="font-display text-base sm:text-xl lg:text-2xl font-bold text-slate tracking-tight leading-snug mb-1.5 sm:mb-3">
                    {m.label}
                  </h3>

                  {/* Description */}
                  <p className="text-charcoal/65 font-body text-sm sm:text-base leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROMISES — asymmetric editorial: header left, vertical list right ===== */}
      <section className="py-12 sm:py-20 lg:py-28 bg-[#F7F5F0]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16">
            {/* LEFT — sticky section header on desktop, slides in from left */}
            <div
              className="lg:col-span-4 lg:sticky lg:top-36 lg:self-start"
              data-animate="slide-left"
            >
              <div className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6">
                <span className="w-7 h-7 rounded-full bg-terracotta/15 flex items-center justify-center shrink-0">
                  <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
                </span>
                <span className="text-terracotta font-body text-sm sm:text-base font-bold">
                  Our Promises
                </span>
              </div>

              <h2 className="font-display font-bold text-slate leading-[1.05] tracking-tight text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl">
                <span className="block">Six things you</span>
                <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 mt-2 italic">
                  CAN COUNT ON.
                </span>
              </h2>

              <p className="text-charcoal/65 font-body text-sm sm:text-base lg:text-lg leading-relaxed mt-4 sm:mt-6 max-w-[36ch]">
                Every job. Every customer. Every time we show up.
              </p>
            </div>

            {/* RIGHT — stagger from right, one-by-one list reveal */}
            <div
              className="lg:col-span-8 border-t border-charcoal/[0.1]"
              data-animate="stagger"
            >
              {promises.map((p, i) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.label}
                    className="group flex items-start gap-3.5 sm:gap-5 lg:gap-6 py-4 sm:py-6 lg:py-7 border-b border-charcoal/[0.1] hover:pl-2 transition-all duration-300"
                  >
                    {/* Icon badge */}
                    <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0 group-hover:bg-terracotta group-hover:text-white transition-colors duration-300">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
                    </span>

                    {/* Label + description */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-base sm:text-xl lg:text-2xl font-bold text-slate group-hover:text-terracotta transition-colors duration-300 tracking-tight leading-snug mb-1">
                        {p.label}
                      </h3>
                      <p className="text-charcoal/65 font-body text-sm sm:text-base leading-relaxed">
                        {p.desc}
                      </p>
                    </div>

                    {/* Number marker on the right — quiet but anchors the row */}
                    <span className="font-mono text-xs sm:text-sm font-bold text-terracotta/40 group-hover:text-terracotta tracking-wider mt-0.5 sm:mt-1 shrink-0 transition-colors duration-300">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA — matches homepage / services rhythm ===== */}
      <section className="bg-slate relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] sm:w-[500px] lg:w-[600px] h-[400px] sm:h-[500px] lg:h-[600px] bg-terracotta/10 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3" />

        <div className="container py-12 sm:py-20 lg:py-28 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start lg:items-center"
          >
            {/* LEFT — copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-7">
                <span className="w-7 h-7 rounded-full bg-terracotta/15 flex items-center justify-center shrink-0">
                  <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
                </span>
                <span className="text-terracotta font-body text-sm sm:text-base font-bold">
                  No Cost · No Obligation
                </span>
              </div>

              <h2 className="font-display font-bold text-white leading-[1.1] tracking-tight text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl">
                Schedule your{" "}
                <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 italic align-baseline">
                  FREE ESTIMATE
                </span>{" "}
                today.
              </h2>

              <p className="text-white/75 font-body text-sm sm:text-lg lg:text-xl leading-relaxed mt-4 sm:mt-7 max-w-[50ch]">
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
              <div className="bg-white/[0.03] border border-white/[0.1] p-5 sm:p-8 lg:p-9 backdrop-blur-sm">
                <p className="text-white/55 font-body text-xs font-bold uppercase tracking-[0.18em] mb-3 text-center">
                  Talk to a real tech
                </p>
                <a
                  href="tel:+16268880621"
                  className="group flex items-center justify-center gap-2.5 sm:gap-3 font-display text-lg sm:text-2xl md:text-[1.75rem] font-bold text-white hover:text-terracotta transition-colors duration-300 tracking-tight leading-none"
                >
                  <Phone
                    className="w-5 h-5 sm:w-6 sm:h-6 text-terracotta shrink-0"
                    strokeWidth={2.25}
                  />
                  +1 (626) 888-0621
                </a>

                <div className="flex items-center gap-4 my-5 sm:my-7">
                  <span className="flex-1 h-px bg-white/10" />
                  <span className="text-white/40 font-body text-xs font-bold tracking-widest">
                    OR
                  </span>
                  <span className="flex-1 h-px bg-white/10" />
                </div>

                <Link
                  to="/contact"
                  className="group flex items-center justify-center gap-2 bg-terracotta text-white px-5 sm:px-7 py-3.5 sm:py-4 font-body text-sm sm:text-base font-bold tracking-wide hover:bg-terracotta-dark active:scale-[0.98] transition-all duration-300 w-full"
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
