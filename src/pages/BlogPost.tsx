import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  ArrowUpRight,
  Phone,
} from "lucide-react";
import blogPosts from "@/data/blogPosts";
import { usePageTitle } from "@/hooks/use-page-title";


const spring = { type: "spring" as const, stiffness: 120, damping: 20 };

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);
  const currentIndex = blogPosts.findIndex((p) => p.slug === slug);

  usePageTitle(post ? post.title : "Blog Post");

  if (!post) return <Navigate to="/blog" replace />;

  // Adjacent posts
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  // Related posts (exclude current)
  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="grain-overlay">
      {/* ===== HERO — matches other pages (services/about/reviews/blog) ===== */}
      <section className="relative min-h-[480px] sm:min-h-[620px] lg:min-h-[760px] flex flex-col justify-end overflow-hidden pt-20 sm:pt-28 lg:pt-32">
        {/* Hero image */}
        <div
          className="absolute inset-0 will-change-transform"
          data-animate="hero-bg"
        >
          <img src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover" />
        </div>

        {/* Gradient — bottom 70%, top of image stays visible (matches other heroes) */}
        <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-[#0F1A2E] via-[#0F1A2E]/70 to-transparent pointer-events-none" />

        {/* Back link — anchored below navbar with breathing room */}
        <div className="absolute top-[7.5rem] sm:top-[9rem] lg:top-[10.5rem] left-0 right-0 z-10">
          <div className="container">
            <Link
              to="/blog"
              className="group inline-flex items-center gap-2 text-white/75 hover:text-white font-body text-sm font-bold tracking-wide transition-colors duration-300"
            >
              <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
              All Articles
            </Link>
          </div>
        </div>

        {/* Content anchored to bottom-left — same construction as other page heroes */}
        <div className="container relative pb-9 sm:pb-14 lg:pb-20 z-10">
          <div className="max-w-3xl">
            {/* Kicker — same badge pattern as every other page */}
            <div
              className="inline-flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6"
              data-animate="hero-sub"
            >
              <span className="w-7 h-7 rounded-full bg-terracotta/25 flex items-center justify-center shrink-0">
                <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
              </span>
              <span className="text-white font-body text-sm sm:text-base font-bold">
                {post.category}
              </span>
            </div>

            {/* Article title — sized like a hero headline */}
            <h1
              className="font-display font-bold text-white leading-[1.1] tracking-tight text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl max-w-[24ch]"
              data-animate="hero-headline"
            >
              {post.title}
            </h1>

            {/* Meta row — date + read time as the tagline equivalent */}
            <div
              className="flex items-center gap-4 sm:gap-5 mt-5 sm:mt-7 text-white/75 font-body text-sm sm:text-base"
              data-animate="hero-sub"
            >
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> {post.date}
              </span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ARTICLE BODY — 8/4 split with sticky sidebar ===== */}
      <section className="py-12 sm:py-20 lg:py-24 bg-[#F7F5F0]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16">
            {/* Main content — 8 cols */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.15 }}
              className="lg:col-span-8 min-w-0"
            >
              {/* Snippet — appears as a deck/standfirst above the body */}
              <p className="font-display text-base sm:text-xl lg:text-2xl font-medium text-slate leading-snug tracking-tight italic mb-7 sm:mb-10 pl-4 sm:pl-5 border-l-[3px] border-terracotta">
                {post.snippet}
              </p>

              {/* Body paragraphs — first paragraph styled as lead */}
              <div className="space-y-4 sm:space-y-6">
                {post.content.map((paragraph, i) => (
                  <p
                    key={i}
                    className={`text-charcoal/80 font-body leading-[1.7] sm:leading-[1.8] text-pretty ${
                      i === 0
                        ? "text-[1.0625rem] sm:text-lg lg:text-xl font-medium text-charcoal/90"
                        : "text-base lg:text-[1.05rem]"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Inline CTA — same 2-col pattern as the page-level Final CTAs:
                  copy on the left, action module on the right (stacks on mobile) */}
              <div className="relative mt-10 sm:mt-16 bg-slate text-white p-5 sm:p-8 lg:p-10 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-terracotta" />
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-terracotta/15 rounded-full blur-3xl pointer-events-none" />

                <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-7 items-center">
                  {/* LEFT — copy */}
                  <div className="md:col-span-7">
                    {/* Kicker */}
                    <div className="inline-flex items-center gap-2.5 mb-3 sm:mb-4">
                      <span className="w-7 h-7 rounded-full bg-terracotta/20 flex items-center justify-center shrink-0">
                        <span className="w-2 h-2 rounded-full bg-terracotta animate-breathe" />
                      </span>
                      <span className="text-terracotta font-body text-sm font-bold">
                        Got a Question?
                      </span>
                    </div>

                    {/* Headline */}
                    <h3 className="font-display font-bold text-white leading-[1.1] tracking-tight text-xl sm:text-2xl lg:text-3xl">
                      Schedule your{" "}
                      <span className="inline-block bg-terracotta text-white px-2.5 py-0.5 italic align-baseline">
                        FREE ESTIMATE
                      </span>{" "}
                      today.
                    </h3>

                    {/* Subline */}
                    <p className="text-white/75 font-body text-sm sm:text-base leading-relaxed mt-3 sm:mt-4 max-w-[44ch]">
                      Same-day service. Honest pricing. No high-pressure sales —
                      ever.
                    </p>
                  </div>

                  {/* RIGHT — action module (matches Index/Services/About/Reviews/Blog Final CTAs) */}
                  <div className="md:col-span-5 w-full">
                    <div className="bg-white/[0.05] border border-white/[0.1] p-5 sm:p-6">
                      <p className="text-white/55 font-body text-xs font-bold uppercase tracking-[0.18em] mb-3 text-center">
                        Talk to a real tech
                      </p>
                      <a
                        href="tel:+16268880621"
                        className="group flex items-center justify-center gap-2 sm:gap-2.5 font-display text-base sm:text-lg lg:text-xl font-bold text-white hover:text-terracotta transition-colors duration-300 tracking-tight leading-none"
                      >
                        <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-terracotta shrink-0" strokeWidth={2.25} />
                        +1 (626) 888-0621
                      </a>

                      <div className="flex items-center gap-3 my-4 sm:my-5">
                        <span className="flex-1 h-px bg-white/10" />
                        <span className="text-white/40 font-body text-[10px] font-bold tracking-widest">
                          OR
                        </span>
                        <span className="flex-1 h-px bg-white/10" />
                      </div>

                      <Link
                        to="/contact"
                        className="group flex items-center justify-center gap-2 bg-terracotta text-white px-4 sm:px-5 py-3 sm:py-3.5 font-body text-sm font-bold tracking-wide hover:bg-terracotta-dark active:scale-[0.98] transition-all duration-300 w-full"
                      >
                        Get My Free Estimate
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Prev / Next navigation */}
              {(prevPost || nextPost) && (
                <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {prevPost ? (
                    <Link
                      to={`/blog/${prevPost.slug}`}
                      className="group flex flex-col p-5 sm:p-6 bg-white border border-charcoal/[0.08] hover:border-terracotta/30 transition-all duration-300"
                    >
                      <span className="inline-flex items-center gap-1.5 text-terracotta font-body text-xs sm:text-sm font-bold mb-2">
                        <ArrowLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
                        Previous
                      </span>
                      <p className="font-display text-sm sm:text-base lg:text-lg font-bold text-slate group-hover:text-terracotta transition-colors duration-300 tracking-tight leading-snug line-clamp-2">
                        {prevPost.title}
                      </p>
                    </Link>
                  ) : (
                    <span aria-hidden className="hidden sm:block" />
                  )}
                  {nextPost && (
                    <Link
                      to={`/blog/${nextPost.slug}`}
                      className="group flex flex-col items-end text-right p-5 sm:p-6 bg-white border border-charcoal/[0.08] hover:border-terracotta/30 transition-all duration-300"
                    >
                      <span className="inline-flex items-center gap-1.5 text-terracotta font-body text-xs sm:text-sm font-bold mb-2">
                        Next
                        <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                      <p className="font-display text-sm sm:text-base lg:text-lg font-bold text-slate group-hover:text-terracotta transition-colors duration-300 tracking-tight leading-snug line-clamp-2">
                        {nextPost.title}
                      </p>
                    </Link>
                  )}
                </div>
              )}
            </motion.article>

            {/* Sidebar — 4 cols, sticky on desktop with breathing room below the
                fixed header (~112px navbar + 32px gap = top-36) */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-36 space-y-8">
                {/* More Articles */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.3 }}
                >
                  <div className="inline-flex items-center gap-2.5 mb-5">
                    <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
                    <h3 className="font-body text-sm sm:text-base font-bold text-slate">
                      More Articles
                    </h3>
                  </div>

                  <div className="border-t border-charcoal/[0.08]">
                    {relatedPosts.map((related) => (
                      <Link
                        key={related.slug}
                        to={`/blog/${related.slug}`}
                        className="group flex gap-3 sm:gap-4 py-4 border-b border-charcoal/[0.08] hover:pl-1 transition-all duration-300"
                      >
                        <div className="w-20 h-16 sm:w-24 sm:h-[4.5rem] shrink-0 overflow-hidden">
                          <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                            <img src={related.image} alt={related.title} className="w-full h-full object-cover" />
                          </div>
                        </div>
                        <div className="min-w-0 flex-1 flex flex-col justify-between">
                          <p className="font-display text-sm font-bold text-slate group-hover:text-terracotta transition-colors duration-300 tracking-tight leading-snug line-clamp-2">
                            {related.title}
                          </p>
                          <span className="font-mono text-[10px] font-semibold text-terracotta/70 tracking-wider mt-1">
                            {related.category.toUpperCase()}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>

                {/* Contact card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring, delay: 0.4 }}
                  className="p-5 sm:p-6 bg-white border border-charcoal/[0.08]"
                >
                  <p className="font-body text-xs font-bold text-charcoal/55 uppercase tracking-[0.18em] mb-2">
                    Need Service?
                  </p>
                  <p className="font-display text-base sm:text-lg font-bold text-slate tracking-tight leading-snug mb-3">
                    Talk to a real technician today.
                  </p>
                  <a
                    href="tel:+16268880621"
                    className="group inline-flex items-center gap-2 text-terracotta font-display text-base sm:text-lg font-bold tracking-tight hover:text-terracotta-dark transition-colors"
                  >
                    <Phone className="w-4 h-4" strokeWidth={2.25} />
                    +1 (626) 888-0621
                  </a>
                </motion.div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
