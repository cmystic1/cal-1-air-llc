import { motion } from "framer-motion";
import { Calendar, ArrowUpRight, ArrowRight, Clock, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import blogPosts from "@/data/blogPosts";
import { usePageTitle } from "@/hooks/use-page-title";


const spring = { type: "spring" as const, stiffness: 120, damping: 20 };

export default function Blog() {
  usePageTitle("Blog");
  const [featured, ...rest] = blogPosts;

  return (
    <div className="grain-overlay">
      {/* ===== HERO BANNER — bottom-anchored, mobile-first ===== */}
      <section className="relative min-h-[480px] sm:min-h-[620px] lg:min-h-[760px] flex flex-col justify-end overflow-hidden pt-20 sm:pt-28 lg:pt-32">
        <div className="absolute inset-0" data-animate="hero-bg">
          <img src="/images/blog-1.jpg" alt="HVAC tips and guides" className="absolute inset-0 w-full h-full object-cover" />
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
                HVAC Tips &amp; Guides
              </span>
            </div>

            <h1
              className="font-display font-bold text-white leading-[1.05] tracking-tight text-[2rem] sm:text-5xl md:text-6xl lg:text-7xl"
              data-animate="hero-headline"
            >
              <span className="block">From the</span>
              <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 mt-2 italic">
                BLOG.
              </span>
            </h1>

            <p
              className="text-white/85 font-body text-sm sm:text-lg lg:text-xl leading-relaxed mt-4 sm:mt-6 max-w-[55ch]"
              data-animate="hero-sub"
            >
              Real advice from real technicians — on saving energy, picking
              equipment, and getting the most out of your HVAC system.
            </p>
          </div>
        </div>
      </section>

      {/* ===== FEATURED ARTICLE — large editorial card ===== */}
      <section className="py-12 sm:py-20 lg:py-24 bg-[#F7F5F0]">
        <div className="container">
          {/* Section kicker */}
          <div
            className="inline-flex items-center gap-2.5 sm:gap-3 mb-6 sm:mb-8"
            data-animate="reveal"
          >
            <span className="w-7 h-7 rounded-full bg-terracotta/15 flex items-center justify-center shrink-0">
              <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
            </span>
            <span className="text-terracotta font-body text-sm sm:text-base font-bold">
              Featured Article
            </span>
          </div>

          {/* Featured card — dramatic scale-clip reveal + inner parallax */}
          <div data-animate="reveal-scale">
            <Link to={`/blog/${featured.slug}`} className="group block">
              <article className="relative overflow-hidden bg-slate min-h-[460px] sm:min-h-[560px] lg:min-h-[640px] flex flex-col justify-end">
                {/* Full-bleed cover image */}
                <div className="absolute inset-0">
                  <div
                    className="w-full h-full group-hover:scale-[1.03] transition-transform [transition-duration:1200ms] ease-out"
                    data-animate="parallax"
                  >
                    <img src={featured.image} alt={featured.title} className="absolute inset-0 w-full h-full object-cover" />
                  </div>
                </div>

                {/* Featured pill — top-left */}
                <span className="absolute top-3 left-3 sm:top-5 sm:left-5 z-10 bg-terracotta text-white font-body text-[11px] sm:text-sm font-bold tracking-wide px-2.5 sm:px-3 py-1 sm:py-1.5">
                  Featured
                </span>

                {/* Read time — top-right */}
                <span className="absolute top-3 right-3 sm:top-5 sm:right-5 z-10 inline-flex items-center gap-1.5 bg-slate/60 backdrop-blur-sm text-white/85 font-body text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-1 sm:py-1.5">
                  <Clock className="w-3 h-3" /> {featured.readTime}
                </span>

                {/* Bottom gradient — keeps content legible */}
                <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-slate via-slate/85 to-transparent pointer-events-none" />

                {/* Content overlay — anchored to bottom */}
                <div className="relative z-10 p-5 sm:p-8 lg:p-12 max-w-3xl">
                  {/* Meta row */}
                  <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-5 flex-wrap">
                    <span className="bg-terracotta text-white px-2.5 py-1 font-body text-[11px] sm:text-xs font-bold tracking-wide">
                      {featured.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-white/70 font-body text-xs sm:text-sm">
                      <Calendar className="w-3 h-3" /> {featured.date}
                    </span>
                  </div>

                  {/* Big editorial title */}
                  <h2 className="font-display text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white group-hover:text-terracotta transition-colors duration-300 leading-[1.15] sm:leading-[1.1] tracking-tight mb-3 sm:mb-4 max-w-[22ch]">
                    {featured.title}
                  </h2>

                  {/* Snippet */}
                  <p className="text-white/80 font-body text-sm sm:text-base lg:text-lg leading-relaxed mb-4 sm:mb-6 max-w-[55ch] text-pretty">
                    {featured.snippet}
                  </p>

                  {/* Read more */}
                  <span className="inline-flex items-center gap-2 text-white font-body text-sm sm:text-base font-bold tracking-wide group-hover:text-terracotta group-hover:gap-3 transition-all duration-300">
                    <span className="relative">
                      Read Article
                      <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-white/40 group-hover:bg-terracotta transition-colors duration-300" />
                    </span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== ARTICLES GRID — remaining posts ===== */}
      <section className="py-12 sm:py-20 lg:py-28 bg-white">
        <div className="container">
          {/* Header */}
          <div className="max-w-2xl mb-8 sm:mb-12 lg:mb-14">
            <div
              className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6"
              data-animate="reveal"
            >
              <span className="w-7 h-7 rounded-full bg-terracotta/15 flex items-center justify-center shrink-0">
                <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
              </span>
              <span className="text-terracotta font-body text-sm sm:text-base font-bold">
                Latest Articles
              </span>
            </div>

            <h2
              className="font-display font-bold text-slate leading-[1.05] tracking-tight text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl"
              data-animate="section-heading"
            >
              <span className="block">More from</span>
              <span className="inline-block bg-terracotta text-white px-2.5 sm:px-3 py-0.5 mt-2 italic">
                THE BLOG.
              </span>
            </h2>
          </div>

          {/* Article grid — staggered card entrance */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8"
            data-animate="stagger-cards"
          >
            {rest.map((a) => (
              <article key={a.slug}>
                <Link to={`/blog/${a.slug}`} className="group block h-full">
                  <article className="bg-white border border-charcoal/[0.06] hover:border-terracotta/25 hover:shadow-[0_12px_40px_-16px_rgba(15,26,46,0.12)] transition-all duration-500 h-full flex flex-col overflow-hidden">
                    {/* Cover — scale-clip reveal */}
                    <div
                      className="relative overflow-hidden aspect-[16/10]"
                      data-animate="image-scale"
                    >
                      <div className="w-full h-full group-hover:scale-[1.04] transition-transform duration-700 ease-out">
                        <img src={a.image} alt={a.title} className="w-full h-full object-cover" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                      {/* Meta row */}
                      <div className="flex items-center gap-2.5 mb-3 sm:mb-4 flex-wrap">
                        <span className="bg-terracotta/10 text-terracotta px-2 py-0.5 font-body text-[11px] font-bold">
                          {a.category}
                        </span>
                        <span className="flex items-center gap-1 text-charcoal/50 font-body text-xs">
                          <Calendar className="w-3 h-3" /> {a.date}
                        </span>
                        <span className="flex items-center gap-1 text-charcoal/50 font-body text-xs">
                          <Clock className="w-3 h-3" /> {a.readTime}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-display text-base sm:text-lg lg:text-xl font-bold text-slate group-hover:text-terracotta transition-colors duration-300 leading-snug tracking-tight mb-2 sm:mb-3">
                        {a.title}
                      </h3>

                      {/* Snippet */}
                      <p className="text-charcoal/65 font-body text-sm leading-relaxed flex-1 text-pretty">
                        {a.snippet}
                      </p>

                      {/* Read more */}
                      <span className="inline-flex items-center gap-2 mt-4 sm:mt-5 text-slate font-body text-sm font-bold tracking-wide group-hover:text-terracotta group-hover:gap-3 transition-all duration-300">
                        Read More
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </article>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA — matches homepage rhythm ===== */}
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
