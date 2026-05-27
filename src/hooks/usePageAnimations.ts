import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";

/* Page-wide GSAP animations.

   Pattern (selector = data-animate attribute):
   ┌─────────────────────┬──────────────────────────────────────────────┐
   │ hero-headline       │ Split into lines + words, masked slide up    │
   │ hero-chars          │ Character-level reveal, random stagger       │
   │ hero-sub            │ Fade-up with staggered delay                 │
   │ hero-cta            │ Children scale + rise, back-out ease         │
   │ hero-bg             │ Scrub-linked parallax                        │
   │ section-heading     │ Line-mask reveal on enter                    │
   │ reveal              │ Generic fade-up on enter, once               │
   │ reveal-scale        │ Fade + scale + slight y, more dramatic       │
   │ slide-left          │ Enter from left                              │
   │ slide-right         │ Enter from right                             │
   │ stagger             │ Children stagger fade-up on enter            │
   │ stagger-random      │ Children stagger from random position        │
   │ stagger-cards       │ Cards: fade + scale + y, random stagger      │
   │ image-reveal        │ Top-down clip-path reveal                    │
   │ image-scale         │ Scale-down reveal from 1.15                  │
   │ parallax            │ Scrub-linked vertical drift                  │
   │ parallax-strong     │ More pronounced drift                        │
   │ counter             │ Number counts up from 0 to data-to           │
   │ pill                │ Left-to-right clip wipe on highlight span    │
   │ stars-fill          │ SVG/star children scale-in in sequence       │
   │ quote-pop           │ Scale-in with slight rotation, dramatic      │
   └─────────────────────┴──────────────────────────────────────────────┘

   Why fromTo() + CSS pre-hide, not from():
   gsap.from() paints the element visible first, then snaps it to the "from"
   state — that's the flicker users reported. CSS pre-hide + fromTo()
   eliminates the flash.

   Why toggleActions:"play none none none" and once:true:
   Scroll triggers fire once on enter and never reverse — prevents flicker
   when scrolling back past the trigger.
*/
export function usePageAnimations() {
  const location = useLocation();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const html = document.documentElement;
    const markReady = () => html.classList.add("gsap-ready");

    if (reduceMotion) {
      markReady();
      gsap.set("[data-animate]", { opacity: 1, clearProps: "clipPath" });
      return;
    }

    const splits: SplitText[] = [];
    const ctx = gsap.context(() => {
      /* ─── HERO HEADLINE ── line-mask slide up ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='hero-headline']").forEach((el) => {
        const split = SplitText.create(el, {
          type: "lines, words",
          linesClass: "split-line",
          mask: "lines",
          aria: "auto",
        });
        splits.push(split);
        gsap.set(el, { opacity: 1 });
        gsap.fromTo(
          split.lines,
          { yPercent: 110 },
          { yPercent: 0, duration: 1.1, stagger: 0.08, ease: "siteHero", delay: 0.15 }
        );
      });

      /* ─── HERO CHARS ── character-level random stagger, dramatic ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='hero-chars']").forEach((el) => {
        const split = SplitText.create(el, {
          type: "chars, words",
          aria: "auto",
        });
        splits.push(split);
        gsap.set(el, { opacity: 1 });
        gsap.fromTo(
          split.chars,
          { opacity: 0, y: 40, rotationX: -60, transformOrigin: "50% 100%" },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 0.9,
            stagger: { each: 0.02, from: "random" },
            ease: "siteHero",
            delay: 0.2,
          }
        );
      });

      /* ─── HERO SUB ── staggered by DOM order ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='hero-sub']").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, delay: 0.45 + i * 0.08, ease: "siteEase" }
        );
      });

      /* ─── HERO CTA ── children scale + rise with back ease ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='hero-cta']").forEach((wrap) => {
        const kids = gsap.utils.toArray<HTMLElement>(wrap.children);
        if (kids.length === 0) return;
        gsap.fromTo(
          kids,
          { opacity: 0, y: 20, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.1,
            delay: 0.75,
            ease: "back.out(1.4)",
            overwrite: "auto",
          }
        );
      });

      /* ─── HERO CONTENT ── fades out as the user scrolls past the hero,
         replaces the old Framer Motion useScroll/useTransform on Index.
         Scrub-linked so it tracks the scroll position one-to-one. */
      gsap.utils.toArray<HTMLElement>("[data-animate='hero-fade']").forEach((section) => {
        const content = section.querySelector<HTMLElement>("[data-animate='hero-content']");
        if (!content) return;
        gsap.to(content, {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      /* ─── HERO BG ── scroll-linked parallax ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='hero-bg']").forEach((el) => {
        const parent = el.closest("section") ?? el.parentElement;
        gsap.to(el, {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: parent ?? el,
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });

      /* ─── SECTION HEADING ── line-mask reveal on scroll-in ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='section-heading']").forEach((el) => {
        const split = SplitText.create(el, {
          type: "lines",
          linesClass: "split-line",
          mask: "lines",
          aria: "auto",
        });
        splits.push(split);
        gsap.set(el, { opacity: 1 });
        gsap.fromTo(
          split.lines,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.95,
            stagger: 0.08,
            ease: "siteHero",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
      });

      /* ─── REVEAL ── simple fade-up ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='reveal']").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "siteEase",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
      });

      /* ─── REVEAL-SCALE ── fade + scale for cards & hero blocks ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='reveal-scale']").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 60, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.1,
            ease: "siteHero",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
      });

      /* ─── SLIDE-LEFT ── enter from the left ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='slide-left']").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -80 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "siteHero",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
      });

      /* ─── SLIDE-RIGHT ── enter from the right ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='slide-right']").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: 80 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "siteHero",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
      });

      /* ─── STAGGER ── children fade-up sequentially ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='stagger']").forEach((wrap) => {
        const kids = gsap.utils.toArray<HTMLElement>(wrap.children);
        if (kids.length === 0) return;
        gsap.fromTo(
          kids,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "siteEase",
            scrollTrigger: {
              trigger: wrap,
              start: "top 85%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
      });

      /* ─── STAGGER-CARDS ── dramatic card entrance, random order ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='stagger-cards']").forEach((wrap) => {
        const kids = gsap.utils.toArray<HTMLElement>(wrap.children);
        if (kids.length === 0) return;
        gsap.fromTo(
          kids,
          { opacity: 0, y: 48, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.95,
            stagger: { each: 0.1, from: "start" },
            ease: "siteHero",
            scrollTrigger: {
              trigger: wrap,
              start: "top 82%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
      });

      /* ─── IMAGE REVEAL ── top-down clip mask unveil ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='image-reveal']").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 1, clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.3,
            ease: "siteHero",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
      });

      /* ─── IMAGE SCALE ── zoomed-in image settles while revealing ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='image-scale']").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.18, clipPath: "inset(0% 0% 100% 0%)" },
          {
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "siteHero",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
      });

      /* ─── PARALLAX ── inner drifts inside parent scroll range ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='parallax']").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 6 },
          {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      /* ─── PARALLAX-STRONG ── pronounced drift for feature images ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='parallax-strong']").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 15 },
          {
            yPercent: -15,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      /* ─── COUNTER ── number counts up on scroll-in ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='counter']").forEach((el) => {
        const target = parseFloat(el.dataset.to || el.textContent || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = obj.val.toFixed(decimals) + suffix;
          },
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      /* ─── PILL ── left-to-right clip wipe on highlighted span ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='pill']").forEach((el) => {
        gsap.to(el, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1,
          ease: "siteHero",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none",
            once: true,
          },
        });
      });

      /* ─── STARS FILL ── children (stars) scale-in with back ease ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='stars-fill']").forEach((wrap) => {
        const kids = gsap.utils.toArray<HTMLElement>(wrap.children);
        if (kids.length === 0) return;
        gsap.fromTo(
          kids,
          { opacity: 0, scale: 0, rotation: -45 },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "back.out(2.2)",
            scrollTrigger: {
              trigger: wrap,
              start: "top 88%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
      });

      /* ─── QUOTE POP ── pull quote scale-in, subtle rotation ─── */
      gsap.utils.toArray<HTMLElement>("[data-animate='quote-pop']").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.88, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.15,
            ease: "back.out(1.3)",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
      });
    });

    /* Release the CSS pre-hide on the next frame so GSAP's fromTo inline
       styles are already in place before the CSS rule flips off. */
    const raf = requestAnimationFrame(markReady);
    const refresh = () => ScrollTrigger.refresh();
    const doc = document as Document;
    if (doc.fonts?.ready) {
      doc.fonts.ready.then(refresh);
    } else {
      setTimeout(refresh, 120);
    }

    return () => {
      cancelAnimationFrame(raf);
      splits.forEach((s) => s.revert());
      ctx.revert();
      html.classList.remove("gsap-ready");
    };
  }, [location.pathname]);
}
