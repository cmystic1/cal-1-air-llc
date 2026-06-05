# HVAC Website Template

A production-ready website template for HVAC companies. Built with React, Vite, TypeScript, Tailwind CSS, and shadcn/ui. Mobile-first, accessible, and shipping-ready out of the box — drop in real branding and content to ship a real client site in hours, not weeks.

## What's included

**7 pages**, all fully responsive (mobile-first), all using a consistent design system:

| Route | Purpose |
| --- | --- |
| `/` | Homepage — hero carousel, services grid, about preview, values strip, reviews, blog previews, final CTA |
| `/services` | 5 generic HVAC services (Air Conditioning · Heating · Repair · Installation · Indoor Air Quality) with alternating image-text rows |
| `/about` | Company story with editorial pull-quote, vertical timeline, promises grid |
| `/reviews` | Aggregate Google rating + 12 customer review cards |
| `/blog` | Blog listing — featured magazine-cover article + 8-card grid |
| `/blog/:slug` | Individual blog post with sticky sidebar + related articles |
| `/contact` | Contact form + clickable contact methods + Google Maps embed |

**Plus:**
- Sticky desktop / mobile-bottom navbar with full mobile drawer
- Multi-column footer with social, navigation, services, contact
- Floating Google reviews widget that drives review submissions (local SEO)

## Tech stack

- **React 18** + **TypeScript**
- **Vite** for dev/build
- **Tailwind CSS** with a small custom palette (slate, terracotta, alabaster, charcoal)
- **shadcn/ui** primitives (Radix-based)
- **lucide-react** icons
- **framer-motion** for entrance animations
- **react-router-dom** for routing
- **Instrument Sans** (display) + **Public Sans** (body) — distinctive, US-tailored typography

## Quick start

```bash
npm install
npm run dev        # Vite dev server
npm run build      # Production build
npm run preview    # Preview the build
npm run lint       # ESLint
npm test           # Vitest
```

## Branding the template — what to find & replace

The template uses **realistic placeholder values** so the site reads naturally on first paint. To brand it for a real client, search-and-replace each value across the codebase:

| Placeholder | Replace with |
| --- | --- |
| `Comfort Pro` | Real company name (also `Comfort Pro HVAC` in some places) |
| `+1 (555) 123-4567` | Real phone number (display format) |
| `tel:+15551234567` | Real phone number (E.164 format for `tel:` links) |
| `hello@placeholder.com` | Real contact email (also in `mailto:` links) |
| `United States` | Service area string (city, region, or "Greater X area") |
| `2010` | Year founded (also appears in About page timeline as a milestone year) |
| `https://google.com` | Real Google Business Profile URL (used by reviews widget + reviews page) |
| `4.9` / `127` | Aggregate Google rating + review count (in `Reviews.tsx` and `FloatingStatsBanner.tsx`) |

The header comment in `src/pages/Index.tsx` lists every token. All `Index.tsx` / `Navbar.tsx` / `Footer.tsx` / `Reviews.tsx` placeholder values are also documented inline.

## Image placeholders

Every image slot in the template renders an `<ImagePlaceholder />` component instead of a real image. The component shows:
- A dashed-border container with diagonal stripes
- An area label (`HERO SLIDE 1`, `SERVICE · COOLING`, `BLOG · MAINTENANCE`, etc.)
- A hint describing what image should go there

To swap in real images, find each `<ImagePlaceholder>` and replace it with an `<img>` tag. The component header in `src/components/ImagePlaceholder.tsx` shows the canonical swap pattern. Drop replacement assets into `/public/` (the folder structure is preserved: `banner/`, `services/`, `blog/`, `reviews/`).

## Map embed

`/contact` uses a generic Google Maps embed of the United States with a visible "MAP · PLACEHOLDER" note. Replace the iframe `src` with the company's Google Maps embed of their actual business address.

## Content data

Long-form content lives in:
- `src/data/blogPosts.ts` — 9 generic HVAC blog posts (filter changes, system replacement, heat-pump vs furnace, mini-splits, maintenance checklist, smart thermostats, AC troubleshooting, IAQ guide, summer bill spikes)

Edit the `title`, `snippet`, `content`, `category`, `date`, and `readTime` fields to swap in real articles.

## Design system

- **Color palette**: slate `#0F1A2E` · terracotta `#F97316` · alabaster `#F7F5F0` · charcoal `#1B2A41`
- **Type scale**: mobile-first scaling on every headline (`text-[1.75rem]` floor → `text-6xl` desktop)
- **Section construction**: every page hero is bottom-anchored with a 70% gradient + kicker badge + 2-line stacked headline (highlighted block on the second line)
- **Final CTA**: every interior page ends with the same slate "Schedule your FREE ESTIMATE today" block — single brand voice across the site
- **Footer**: marquee CTA auto-hides on pages that have their own page-level CTA (currently `/`, `/services`, `/about`, `/reviews`, `/blog`, `/blog/*`, `/contact`)

## License

MIT — use this template freely for client work or your own projects.
