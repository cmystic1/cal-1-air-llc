import { useEffect } from "react";
import { getLenis } from "@/components/SmoothScroll";

/* Lock page scroll while an overlay is open (modals, drawers, lightboxes).

   Why this exists:
   - Lenis wraps wheel/touch → if we don't stop it, the page still scrolls
     behind an open drawer.
   - document.body.style.overflow = "hidden" alone doesn't stop Lenis's RAF
     loop on modern browsers.
   - Pair this with `data-lenis-prevent` on the overlay's scrollable container
     so native scroll still works INSIDE the overlay. Lenis checks that
     attribute before applying its stopped state, so users can still scroll
     long modal content.

   Cleanup restores the prior inline overflow value rather than hard-coding
   "" — avoids stomping on other CSS that might have set it intentionally. */
export function useLockScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const lenis = getLenis();
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.body.style.overflow = prevOverflow;
    };
  }, [locked]);
}
