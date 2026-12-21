# Cadence — product landing page

**Live:** https://cadence-landing-six.vercel.app · **MIT** · the prompt that built it is in [`PROMPT-PACK.md`](PROMPT-PACK.md)

A single-page marketing site for a fictional developer tool: release
orchestration for engineering teams. This is the pattern for a product that has
to be understood and bought in one scroll — one argument, one call to action,
and the product itself shown rather than described.

**Type:** product landing page · **Pages:** 1 · **Rendering:** fully static

```
Hero → product console → customers → the problem → six features (bento)
→ how it works → measured outcomes + testimonials → pricing → FAQ → final CTA
```

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, React 19, TypeScript strict) |
| Styling | Tailwind CSS v4 — tokens declared in `app/globals.css` via `@theme` |
| Fonts | Space Grotesk (display), Inter (text), JetBrains Mono (data), via `next/font` |
| Motion | Pure CSS: keyframes on load, `animation-timeline: view()` on scroll. No animation library, no observer. |
| Images | None. The console, every feature diagram and the logo mark are HTML and SVG. |

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # prerenders as static HTML
npm run typecheck
```

## Design decisions worth knowing

**The product is built, not screenshotted.** `components/app-window.tsx` is the
console in real HTML: the timeline, the merge queue, the risk scores. It stays
sharp at any pixel density, themes from the same tokens as the page, costs a few
kilobytes instead of a 400 KB PNG, and cannot drift out of date the way an
exported screenshot does. The six feature diagrams are built the same way, so a
card reads as a detail of the real interface.

**Dark, with one accent.** Acid (`--color-acid-500`) carries every call to
action and nothing else. Green, amber and red are reserved for product *state* —
pass, waiting, blocked — so a colour always means the same thing. The elevation
model is four surfaces deep with a 1px top highlight on panels, which is what
makes dark UI read as physical rather than flat.

**Three client components, and no more.** The nav (scroll state and the mobile
sheet), the pricing toggle and the FAQ accordion. Everything else — including
the entire console and all six diagrams — is server-rendered.

**Honest copy.** The claims carry their basis (`median across 180 teams, first
90 days`), the FAQ answers the awkward questions (what happens when Cadence is
down, what access it needs, whether you can self-host) and pricing is published
with the aid of a toggle rather than hidden behind a form. Landing pages lose
engineers at exactly the point where they start hedging.

**Accessibility.** Skip link, one `h1`, labelled landmarks, a `role="switch"`
billing toggle with `aria-checked`, an accordion wired with `aria-expanded` /
`aria-controls` / `role="region"`, the decorative console hidden from assistive
tech behind one real `<figcaption>`, visible focus rings, and a copy button that
announces its result through a live region. The marquee rests at its origin and
becomes a scrollable row when motion is reduced, instead of freezing mid-travel.

**SEO.** Metadata with Open Graph, `sitemap.xml`, `robots.txt` and
`SoftwareApplication` JSON-LD.

## What is deliberately not here

- **No signup backend.** Every CTA is an anchor; point them at your auth flow.
- **No analytics.** Add your own — nothing is phoning home from this repo.
- **No CMS.** All copy lives in `lib/content.ts`, so every claim on the page is
  reviewable in one file.

## The prompt that built it

[`PROMPT-PACK.md`](PROMPT-PACK.md) is the whole thing: the build prompt, the
design-token block, the section-by-section prompts in the order they were run,
and — the part worth reading — the four ways a model gets this brief wrong, with
the prompt that fixed each. Colour used as decoration until the accent meant
nothing; six feature diagrams that all collapsed into the same bar chart; a
pricing toggle that rendered `$NaN/yr` for the enterprise tier; and the generic
SaaS voice that has to be argued out sentence by sentence.

Free, like the rest of this repository. If it saves you an afternoon, that is
the point.

## Get in touch

- **A question about this code, or a bug** — open an issue on this repository.
- **The other four builds, a custom brief, or anything commercial** —
  **chimeddorj@naver.com**. Replies within a day.
- Buying one of the paid builds goes through the shop below; if you would
  rather pay another way, or want all four, email and we will sort it out.

## The other four

Same approach, four other briefs — a college, a precision manufacturer, a paint
store, and a working freight application with three user roles and a database.
Source licences are $29, prompt packs are $9, and each one is live to click
before you decide:

**[plinth-lovat.vercel.app](https://plinth-lovat.vercel.app)**

## Licence

MIT. Use it, ship it, sell what you build with it. No attribution required —
though a link back is always welcome.
