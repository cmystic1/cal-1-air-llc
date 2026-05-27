import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToSection } from "@/lib/scroll-to-section";

/* Module-scoped reference to the live Lenis instance so any component can
   trigger smooth-scroll-to (e.g. Contact.tsx auto-scroll, useLockScroll).
   Reads as null when Lenis is disabled (reduced-motion, pre-mount, etc.) —
   callers should fall back to native scroll. */
let activeLenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return activeLenis;
}

/* Lenis smooth scroll + GSAP ScrollTrigger sync + hash-scroll orchestration.

   Hash-scroll rules:
   - Same-page anchor: scroll directly. Lenis is re-started in case a drawer
     stopped it. No jump to top.
   - Cross-page anchor: jump to top immediately so positions are measured
     from a clean state, wait one paint + Lenis tick, refresh ScrollTrigger
     so pinned/scrubbed animations re-measure, then scroll to the section.
   - No hash + pathname changed: plain jump to top.
   - No hash + pathname unchanged: do nothing (user is scrolling themselves).

   Skipping the auto scroll-to-top when a hash is present is what prevents
   the classic race where the top-jump and the hash-scroll fight each other. */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const location = useLocation();
  const prevPathRef = useRef<string>(location.pathname);

  /* Mount Lenis once for the app lifetime. */
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      syncTouch: false,
    });
    lenisRef.current = lenis;
    activeLenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      activeLenis = null;
    };
  }, []);

  /* Route + hash orchestration. Runs on every pathname OR hash change. */
  useEffect(() => {
    const lenis = lenisRef.current;
    const pathnameChanged = prevPathRef.current !== location.pathname;
    prevPathRef.current = location.pathname;

    /* Defensive unlock: if an overlay (mobile drawer, modal) stopped Lenis
       and set body.overflow = "hidden", its useLockScroll cleanup may not
       have run yet by the time this effect fires. Clearing both here
       ensures the scroll-to-top below actually moves the page on mobile
       drawer → nav-link clicks (prev bug: drawer closed visually but page
       stayed wherever it was because Lenis was still stopped). */
    if (pathnameChanged) {
      lenis?.start();
      if (document.body.style.overflow === "hidden") {
        document.body.style.overflow = "";
      }
    }

    /* Case A: has hash. Never auto-jump to top blindly — hash logic owns it. */
    if (location.hash) {
      if (pathnameChanged) {
        /* Cross-page: reset scroll so element positions aren't relative to
           whatever scroll position the old page had, then wait for the new
           page's DOM + fonts + Framer/GSAP setup to settle before measuring. */
        if (lenis) lenis.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);

        const timer = setTimeout(() => {
          requestAnimationFrame(() => {
            ScrollTrigger.refresh();
            scrollToSection(location.hash, lenis);
          });
        }, 350);
        return () => clearTimeout(timer);
      }

      /* Same-page: the DOM is stable. Make sure Lenis is running (a drawer
         or modal may have stopped it) and scroll directly. */
      lenis?.start();
      scrollToSection(location.hash, lenis);
      return;
    }

    /* Case B: no hash, path changed → scroll to top. */
    if (pathnameChanged) {
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
      const id = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => cancelAnimationFrame(id);
    }
    /* Case C: no hash, same path → user scrolling. Do nothing. */
  }, [location.pathname, location.hash]);

  return <>{children}</>;
}
