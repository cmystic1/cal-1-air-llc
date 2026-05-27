import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {

  Phone,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Snowflake,
  Wrench,
  HardHat,
  Wind,
  Clock,
  CheckCircle2,
  Handshake,
  Award,
  Users,

} from "lucide-react";


import { useRef, useState, useEffect, useCallback } from "react";

import { usePageTitle } from "@/hooks/use-page-title";

/* ─────────────────────────────────────────────────────────────────────────
 * CAL 1 AIR LLC — El Monte, CA
 * Phone: +1 (626) 888-0621 | Email: cal1air@gmail.com
 * Founded: 2020 | Reg. No. 202024510435
 * ───────────────────────────────────────────────────────────────────────── */

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

/* Hero carousel — each slide describes the image that should go here. */
const heroSlides = [
  { src: "/images/hero-1.jpg", alt: "HVAC technician servicing outdoor AC condenser" },
  { src: "/images/hero-2.jpg", alt: "Modern outdoor heat pump on residential exterior" },
  { src: "/images/hero-3.jpg", alt: "Comfortable interior with air conditioning" },
];
const SLIDE_DURATION = 6000;

/* 5 generic HVAC services — broad enough to suit most companies.
   Short descriptions surface only on mobile where the tile layout benefits
   from more context. Desktop keeps the cleaner scannable list. */
const services = [
  { icon: Snowflake, title: "Air Conditioning", id: "cooling", desc: "Cooling system checks, inspection & troubleshooting." },
  { icon: Wrench, title: "HVAC Repair", id: "repair", desc: "Diagnostics, repair visits & performance checks." },
  { icon: Clock, title: "Preventive Maintenance", id: "maintenance", desc: "Seasonal tune-ups, filter & component checks." },
  { icon: HardHat, title: "Installation Support", id: "installation", desc: "Equipment replacement & new system setup." },
  { icon: Wind, title: "Indoor Air Quality", id: "air-quality", desc: "Filtration, humidity & air purification." },
];


/* Generic HVAC values — slim strip, no metrics, no descriptions */
const values = [
  { icon: Handshake, title: "Honest" },
  { icon: Award, title: "Skilled" },
  { icon: Clock, title: "Reliable" },
  { icon: Users, title: "Local" },
];

const trustItems = [
  "Licensed & Insured",
  "EPA Certified Technicians",
  "Upfront Pricing",
  "Same-Day Service",
  "Financing Available",
  "Manufacturer Warranties",
];

/* 3 placeholder HVAC blog previews — generic enough for any company to keep
   or rewrite. Slugs match entries in src/data/blogPosts.ts so links resolve. */
const articles = [
  {
    slug: "how-often-replace-hvac-filter",
    title: "How Often Should You Replace Your HVAC Filter?",
    snippet: "A simple monthly check can extend your system's life and keep your energy bills in check. Here's how to know when it's time.",
    category: "Maintenance",
    date: "Jan 12",
    readTime: "4 min read",
  },
  {
    slug: "signs-replace-furnace",
    title: "5 Signs It's Time to Replace Your Furnace",
    snippet: "Strange noises, rising bills, uneven heating — your furnace is trying to tell you something. Here's what to listen for.",
    category: "Buying Guide",
    date: "Dec 4",
    readTime: "6 min read",
  },
  {
    slug: "heat-pump-vs-furnace",
    title: "Heat Pump vs. Furnace: Which Is Right for You?",
    snippet: "Both heat your home — but they work very differently. We break down the costs, climate fit, and long-term savings.",
    category: "Comparison",
    date: "Nov 18",
    readTime: "8 min read",
  },
];

export default function Index() {
  usePageTitle("Home");
  const heroRef = useRef<HTMLElement>(null);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [textReady, setTextReady] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setTextReady(true), 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, SLIDE_DURATION);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="grain-overlay">
      {/* ===== HERO — service-first, CTA above fold ===== */}
      <section ref={heroRef} className="relative min-h-[100dvh] flex flex-col justify-end overflow-hidden" data-animate="hero-fade">
        {/* Background image */}
        <div className="absolute inset-0 will-change-transform" data-animate="hero-bg">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={heroSlides[currentSlide].src}
                alt={heroSlides[currentSlide].alt}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A2E] via-[#0F1A2E]/65 to-[#0F1A2E]/15" />

        {/* Hero content — pushed to bottom-left for that bold service-line treatment */}
        <div className="relative z-10 container pb-20 sm:pb-24 lg:pb-32 pt-24 sm:pt-28 lg:pt-32" data-animate="hero-content">
          <div className="max-w-4xl">
            {/* Kicker — matches services / about bare badge style */}
            <div
              className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6"
              data-animate="hero-sub"
            >
              <span className="w-7 h-7 rounded-full bg-terracotta/25 flex items-center justify-center shrink-0">
                <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
              </span>
              <span className="text-white font-body text-sm sm:text-base font-bold">
                Local HVAC Pros · El Monte, CA
              </span>
            </div>

            {/* Headline — GSAP SplitText reveals each line with a masked slide-up */}
            <h1
              className="font-display font-bold text-white leading-[1.05] tracking-tight text-[2.25rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem]"
              data-animate="hero-headline"
            >
              <span className="block">Heating &amp; Air</span>
              <span className="block">Conditioning Service</span>
              <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 mt-2 italic">
                YOU CAN TRUST.
              </span>
            </h1>

            {/* Subline */}
            <p
              className="text-white/80 font-body text-sm sm:text-lg md:text-xl leading-relaxed mt-4 sm:mt-6 max-w-[55ch]"
              data-animate="hero-sub"
            >
              Cal 1 Air LLC provides local air and HVAC support for homeowners and
              small businesses in El Monte and nearby areas. Serving the community since 2020.
            </p>

            {/* CTAs — primary visible above the fold */}
            <div
              className="flex flex-col sm:flex-row gap-3 mt-7 sm:mt-9"
              data-animate="hero-cta"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 bg-terracotta text-white px-6 sm:px-8 py-3.5 sm:py-4 font-body text-sm sm:text-base font-bold tracking-wide hover:bg-terracotta-dark active:scale-[0.98] transition-all duration-300"
              >
                Get a Free Estimate
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href="tel:+16268880621"
                className="group inline-flex items-center justify-center gap-2.5 bg-white/10 backdrop-blur-sm text-white border border-white/30 px-6 sm:px-8 py-3.5 sm:py-4 font-body text-sm sm:text-base font-bold tracking-wide hover:bg-white/20 active:scale-[0.98] transition-all duration-300"
              >
                <Phone className="w-4 h-4" /> Call +1 (626) 888-0621
              </a>
            </div>
          </div>
        </div>

        {/* Trust marquee — inside hero, subtle */}
        <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/[0.06] bg-[#0F1A2E]/70 backdrop-blur-sm overflow-hidden">
          <div className="py-2.5 sm:py-3">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...trustItems, ...trustItems, ...trustItems].map((item, i) => (
                <span key={i} className="flex items-center gap-2 sm:gap-2.5 mx-4 sm:mx-6 text-white/60 font-body text-[0.65rem] sm:text-xs font-semibold tracking-wider uppercase shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-terracotta/70" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES — split layout: heading/CTA left, scannable list right ===== */}
      <section className="py-12 sm:py-20 lg:py-28 bg-[#F7F5F0]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
            {/* LEFT — section heading + CTA */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={spring}
              className="lg:col-span-5 lg:sticky lg:top-36"
            >
              {/* Kicker — unified pattern: badge + readable label */}
              <div className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6">
                <span className="w-7 h-7 rounded-full bg-terracotta/15 flex items-center justify-center shrink-0">
                  <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
                </span>
                <span className="text-terracotta font-body text-sm sm:text-base font-bold">
                  What We Do
                </span>
              </div>

              {/* Heading with highlighted "SERVICES" */}
              <h2 className="font-display font-bold text-slate leading-[1.05] tracking-tight text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl">
                <span className="block">Heating &amp; Air</span>
                <span className="block">Conditioning</span>
                <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 mt-1 italic">
                  SERVICES
                </span>
              </h2>

              {/* Subline */}
              <p className="text-charcoal/65 font-body text-sm sm:text-base lg:text-lg leading-relaxed mt-4 sm:mt-6 max-w-md">
                From routine maintenance to full system replacements — we handle it all
                for homes and businesses in El Monte and nearby communities.
              </p>

              {/* CTA */}
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 mt-6 sm:mt-8 bg-terracotta text-white px-6 sm:px-7 py-3.5 font-body text-sm sm:text-base font-bold tracking-wide hover:bg-terracotta-dark active:scale-[0.98] transition-all duration-300"
              >
                View All Services
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* RIGHT — mobile: tappable cards / desktop: scannable list */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={spring}
              className="lg:col-span-7"
            >
              <div className="flex flex-col gap-3 lg:gap-0 lg:border-t lg:border-charcoal/[0.08]">
                {services.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.div
                      key={s.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ ...spring, delay: i * 0.06 }}
                    >
                      <Link
                        to={`/services#${s.id}`}
                        className="group relative flex items-start lg:items-center gap-4 sm:gap-5 lg:gap-6 bg-white lg:bg-transparent border border-charcoal/[0.08] lg:border-0 lg:border-b lg:border-charcoal/[0.08] p-4 sm:p-5 lg:p-0 lg:py-7 active:scale-[0.99] lg:active:scale-100 lg:hover:bg-white lg:hover:pl-4 transition-all duration-300"
                      >
                        {/* Hover accent bar — desktop only */}
                        <span className="hidden lg:block absolute left-0 top-0 bottom-0 w-[3px] bg-terracotta scale-y-0 group-hover:scale-y-100 origin-center transition-transform duration-300" />

                        {/* Icon badge — generous tap-friendly size on mobile */}
                        <span className="w-12 h-12 sm:w-14 sm:h-14 lg:w-14 lg:h-14 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0 group-hover:bg-terracotta group-hover:text-white transition-colors duration-300">
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-6 lg:h-6" strokeWidth={2} />
                        </span>

                        {/* Title + mobile description */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-display text-lg sm:text-xl md:text-2xl lg:text-[1.65rem] font-bold text-slate group-hover:text-terracotta tracking-tight lg:uppercase transition-colors duration-300 leading-tight lg:leading-none">
                            {s.title}
                          </h3>
                          <p className="lg:hidden text-charcoal/55 font-body text-sm leading-snug mt-1">
                            {s.desc}
                          </p>
                        </div>

                        {/* Arrow indicator */}
                        <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 lg:w-6 lg:h-6 text-charcoal/25 group-hover:text-terracotta transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-1 lg:mt-0" />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT — editorial typographic hierarchy ===== */}
      <section className="py-12 sm:py-20 lg:py-32 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-20 items-stretch">
            {/* LEFT — typographic editorial (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={spring}
              className="lg:col-span-7"
            >
              {/* Kicker — same pattern as services / hero */}
              <div className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-7">
                <span className="w-7 h-7 rounded-full bg-terracotta/15 flex items-center justify-center shrink-0">
                  <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
                </span>
                <span className="text-terracotta font-body text-sm sm:text-base font-bold">
                  About Us
                </span>
              </div>

              {/* Headline — H1-scale, highlighted block treatment */}
              <h2 className="font-display font-bold text-slate leading-[1.02] tracking-tight text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl">
                <span className="block">Locally owned.</span>
                <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 mt-2 italic">
                  LOCALLY TRUSTED.
                </span>
              </h2>

              {/* Lead paragraph — second tier, larger than body */}
              <p className="text-charcoal/85 font-body text-base sm:text-lg lg:text-xl leading-relaxed mt-5 sm:mt-8 max-w-[55ch]">
                Since 2020, Cal 1 Air LLC has kept homes across El Monte
                comfortable through every season — backed by reliable
                technicians and an honest, no-pressure approach.
              </p>

              {/* Supporting paragraph — third tier, smaller, lighter */}
              <p className="text-charcoal/65 font-body text-sm sm:text-base lg:text-[1.05rem] leading-relaxed mt-4 sm:mt-5 max-w-[58ch]">
                We're a small, local team — not a national franchise. That means
                the technician at your door is the same person who answered the phone,
                trained on your system, and stands behind the work. Most repairs are
                done same-day, every install is permitted and inspected, and every
                quote is in writing before we touch a thing.
              </p>

              {/* Editorial numbered list — fourth tier, scannable trust signals */}
              <ol className="mt-8 sm:mt-12 border-t border-charcoal/[0.08]">
                {[
                  { n: "01", label: "Licensed, insured & EPA-certified technicians" },
                  { n: "02", label: "Same-day service & 24/7 emergency dispatch" },
                  { n: "03", label: "100% satisfaction guarantee on every job" },
                ].map((item, i) => (
                  <motion.li
                    key={item.n}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ ...spring, delay: 0.15 + i * 0.08 }}
                    className="group flex items-baseline gap-4 sm:gap-6 lg:gap-8 py-4 sm:py-5 lg:py-6 border-b border-charcoal/[0.08]"
                  >
                    <span className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-terracotta/40 group-hover:text-terracotta tracking-tight shrink-0 transition-colors duration-300">
                      {item.n}
                    </span>
                    <span className="font-display text-base sm:text-lg lg:text-xl font-semibold text-slate tracking-tight leading-snug">
                      {item.label}
                    </span>
                  </motion.li>
                ))}
              </ol>

              {/* CTA — secondary action: text link, defers to the conversion CTAs */}
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 mt-8 sm:mt-12 text-slate font-body text-sm sm:text-base font-bold tracking-wide hover:text-terracotta transition-colors duration-300"
              >
                <span className="relative">
                  Read Our Full Story
                  <span className="absolute left-0 right-0 -bottom-1 h-px bg-slate group-hover:bg-terracotta transition-colors duration-300" />
                </span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>

            {/* RIGHT — image fills the column height to match left content (5 cols) */}
            <div className="lg:col-span-5">
              <div
                className="w-full h-full min-h-[280px] sm:min-h-[400px] aspect-[4/5] lg:aspect-auto overflow-hidden"
                data-animate="image-reveal"
              >
                <div className="w-full h-full" data-animate="parallax">
                  <img src="/images/about-team.jpg" alt="HVAC technician servicing air conditioning unit" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VALUES — slim strip, direct ===== */}
      <section className="bg-[#0F1A2E]">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...spring, delay: i * 0.06 }}
                  className={`flex items-center justify-center gap-2 sm:gap-3 py-5 sm:py-7 lg:py-8
                    ${i % 2 === 1 ? "border-l border-white/[0.08]" : ""}
                    ${i >= 2 ? "border-t border-white/[0.08] md:border-t-0" : ""}
                    ${i >= 1 ? "md:border-l md:border-white/[0.08]" : ""}`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-terracotta shrink-0" strokeWidth={2} />
                  <span className="font-display text-sm sm:text-lg lg:text-xl font-bold text-white tracking-tight">
                    {v.title}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== BLOG — news/article preview cards ===== */}
      <section className="py-12 sm:py-20 lg:py-28 bg-white">
        <div className="container">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 sm:gap-8 mb-8 sm:mb-12 lg:mb-14">
            <div>
              <div
                className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5"
                data-animate="reveal"
              >
                <span className="w-7 h-7 rounded-full bg-terracotta/15 flex items-center justify-center shrink-0">
                  <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
                </span>
                <span className="text-terracotta font-body text-sm sm:text-base font-bold">
                  HVAC Tips &amp; Guides
                </span>
              </div>
              <h2
                className="font-display font-bold text-slate leading-[1.1] tracking-tight text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl"
                data-animate="section-heading"
              >
                From the{" "}
                <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 ml-1 italic align-baseline">
                  BLOG.
                </span>
              </h2>
            </div>
            <Link to="/blog" className="group hidden md:inline-flex items-center gap-2 text-slate font-body text-sm font-bold tracking-wide hover:text-terracotta transition-colors duration-300 shrink-0">
              All Articles <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Article cards grid — staggered card entrance */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 lg:gap-8"
            data-animate="stagger-cards"
          >
            {articles.map((a, idx) => (
              <article key={a.slug}>
                <Link to={`/blog/${a.slug}`} className="group block h-full">
                  {/* Featured image — clip reveal scales down on scroll-in */}
                  <div
                    className="aspect-[16/10] overflow-hidden mb-4 sm:mb-6"
                    data-animate="image-scale"
                  >
                    <div className="w-full h-full group-hover:scale-[1.04] transition-transform duration-700 ease-out">
                      <img
                        src={`/images/blog-${idx + 1}.jpg`}
                        alt={a.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Meta row — category chip + date + read time */}
                  <div className="flex items-center flex-wrap gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <span className="bg-terracotta/10 text-terracotta px-2.5 py-1 font-body text-[0.7rem] sm:text-xs font-bold">
                      {a.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-charcoal/50 font-body text-[0.7rem] sm:text-xs">
                      <Calendar className="w-3 h-3" /> {a.date}
                    </span>
                    <span className="flex items-center gap-1.5 text-charcoal/50 font-body text-[0.7rem] sm:text-xs">
                      <Clock className="w-3 h-3" /> {a.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-slate group-hover:text-terracotta transition-colors duration-300 tracking-tight leading-snug mb-2.5 sm:mb-3">
                    {a.title}
                  </h3>

                  {/* Snippet */}
                  <p className="text-charcoal/65 font-body text-sm sm:text-base leading-relaxed mb-4 sm:mb-5">
                    {a.snippet}
                  </p>

                  {/* Read more */}
                  <span className="inline-flex items-center gap-2 text-slate font-body text-sm font-bold tracking-wide group-hover:text-terracotta group-hover:gap-3 transition-all duration-300">
                    Read Article
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </article>
            ))}
          </div>

          {/* Mobile CTA */}
          <Link to="/blog" className="group md:hidden inline-flex items-center gap-2 mt-8 text-slate font-body text-sm font-bold tracking-wide">
            All Articles <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* ===== FINAL CTA — editorial split: copy left, action module right ===== */}
      <section className="bg-slate relative overflow-hidden">
        {/* Single atmospheric accent anchored to the action module */}
        <div className="absolute top-0 right-0 w-[400px] sm:w-[500px] lg:w-[600px] h-[400px] sm:h-[500px] lg:h-[600px] bg-terracotta/10 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3" />

        <div className="container py-12 sm:py-20 lg:py-28 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start lg:items-center"
          >
            {/* LEFT — editorial copy (7/12) */}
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

              <p className="text-white/75 font-body text-base sm:text-lg lg:text-xl leading-relaxed mt-4 sm:mt-7 max-w-[50ch]">
                Same-day service. Honest pricing. No high-pressure sales — ever.
              </p>
            </div>

            {/* RIGHT — action module (5/12). The CTAs live in a distinct container. */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: 0.15 }}
              className="lg:col-span-5 w-full"
            >
              <div className="bg-white/[0.03] border border-white/[0.1] p-5 sm:p-8 lg:p-9 backdrop-blur-sm">
                {/* Phone CTA — huge tap-target, the actual number is the action */}
                <p className="text-white/55 font-body text-xs font-bold uppercase tracking-[0.18em] mb-3 text-center">
                  Talk to a real tech
                </p>
                <a
                  href="tel:+16268880621"
                  className="group flex items-center justify-center gap-2.5 sm:gap-3 font-display text-lg sm:text-2xl md:text-[1.75rem] font-bold text-white hover:text-terracotta transition-colors duration-300 tracking-tight leading-none"
                >
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-terracotta shrink-0" strokeWidth={2.25} />
                  +1 (626) 888-0621
                </a>

                {/* Hairline divider with "or" */}
                <div className="flex items-center gap-4 my-5 sm:my-7">
                  <span className="flex-1 h-px bg-white/10" />
                  <span className="text-white/40 font-body text-xs font-bold tracking-widest">OR</span>
                  <span className="flex-1 h-px bg-white/10" />
                </div>

                {/* Estimate button — primary action, full-width inside the module */}
                <Link
                  to="/contact"
                  className="group flex items-center justify-center gap-2 bg-terracotta text-white px-5 sm:px-7 py-3.5 sm:py-4 font-body text-sm sm:text-base font-bold tracking-wide hover:bg-terracotta-dark active:scale-[0.98] transition-all duration-300 w-full"
                >
                  Get My Free Estimate
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
