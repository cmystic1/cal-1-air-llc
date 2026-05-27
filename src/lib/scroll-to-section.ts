import type Lenis from "lenis";

/* Site-wide smooth scroll helper used by Navbar, Footer, hash-scroll effect, etc.

   Reads the fixed header height from CSS custom properties so one source of
   truth controls spacing. Tailwind and CSS can both consume the variables. */
function readCssPx(name: string, fallback = 0): number {
  if (typeof window === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  if (!v) return fallback;
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : fallback;
}

export function getHeaderHeight(): number {
  const nav = readCssPx("--nav-height", 72);
  const topbar = readCssPx("--topbar-height", 0);
  return nav + topbar;
}

/* Scroll to a section by id (or element).

   Computes an ABSOLUTE pixel target (distance from the top of the document)
   rather than using Lenis's relative `offset` option. Relative offsets are
   applied to the element's current bounding-box position, which can drift
   mid-animation when the page layout shifts (images loading, Lenis
   interpolating, parallax transforms). An absolute target stays correct
   even if layout shifts between calculation and scroll completion.

   Positioning rules:
   - Section FITS in the available space below the header → center it
     vertically so the whole block is in view.
   - Section is TALLER than available space → land the top about 25% of the
     way down from the header bottom. Gives users a small visual breath
     between the header and the section instead of a jarring flush landing.

   The result is clamped to Math.max(0, x) so we never send a negative
   scroll target if the element happens to be above the header. */
export function scrollToSection(
  target: string | HTMLElement | null,
  lenis?: Lenis | null,
  options: { duration?: number } = {}
) {
  if (!target) return;
  const el: HTMLElement | null =
    typeof target === "string"
      ? document.getElementById(target.replace(/^#/, ""))
      : target;
  if (!el) return;

  const headerHeight = getHeaderHeight();
  const availableSpace = window.innerHeight - headerHeight;
  const elementHeight = el.getBoundingClientRect().height;
  const elementTopFromPageTop = el.getBoundingClientRect().top + window.scrollY;

  const TALL_SECTION_BUFFER = 0.25; // ~25% of available space

  const rawTarget =
    elementHeight > 0 && elementHeight < availableSpace
      ? elementTopFromPageTop - headerHeight - (availableSpace - elementHeight) / 2
      : elementTopFromPageTop - headerHeight - availableSpace * TALL_SECTION_BUFFER;

  const scrollTarget = Math.max(0, rawTarget);

  if (lenis) {
    lenis.scrollTo(scrollTarget, {
      duration: options.duration ?? 1.15,
    });
    return;
  }

  window.scrollTo({ top: scrollTarget, behavior: "smooth" });
}
