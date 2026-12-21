# Cadence — prompt pack

A dark, one-page product landing for a release-orchestration tool: hero with a
faked console, a logo ticker, a six-cell feature bento with its own SVG visuals,
three steps, measured results, a three-tier pricing table with a monthly/annual
toggle, and an FAQ.
Next.js 16 · React 19 · Tailwind v4 · TypeScript. Two client components in total.

**How to use this pack.** Run §1 in an empty directory. Paste §2 when the hero
compiles. Then §3, one section at a time, in order. §4 is where the money is:
this brief fails in a very specific way, four times, and the corrections are the
difference between a page that sells and a page that looks like every other
startup template.

---

## 1. The build prompt

> Build a **single-page** marketing site for **Cadence**, a fictional release
> orchestration tool for engineering teams. It watches every change from merge to
> production and keeps one timeline of what is in flight, what is blocked and who
> is waiting. It replaces a spreadsheet, a release channel and a twenty-minute
> standup.
>
> The buyer is a staff engineer or an engineering director who has seen forty of
> these pages this year. They will leave in nine seconds if it smells like
> marketing. Everything on the page has to be either a *mechanism* or a *number*.
>
> **Stack.** Next.js (App Router, latest), React, TypeScript, Tailwind v4 with
> `@theme` tokens in CSS — no `tailwind.config.js`. No UI kit, no Framer Motion,
> no charting library, no icon package. Server Components by default; exactly two
> components may be `"use client"` (the install-command copy button and the
> pricing toggle) and no more.
>
> **Non-negotiable constraints.**
> 1. **All copy in `lib/content.ts`**, typed, as `const` exports. Not one
>    sentence inside a component. Every claim on the page must be visible in one
>    file, because every claim is a thing someone could be asked to defend.
> 2. **Dark by default and on purpose.** The product is a console engineers keep
>    open all day; the page is the same surface. `color-scheme: dark`. No light
>    mode, no toggle.
> 3. **One accent colour.** An acid yellow-green carries every call to action.
>    Green, amber and red exist **only** to show state inside the product
>    visuals — never for decoration, never for a heading.
> 4. **Every product visual is hand-built SVG or CSS.** No screenshots, no
>    mockup images, no `<img>`. The hero's app window, the timeline bars, the
>    gates checklist, the risk dial, the queue, the terminal: all drawn.
> 5. **No invented social proof beyond what is in the content file**, and every
>    number carries its qualifier: "Median across 180 teams, first 90 days", not
>    "41% better".
>
> **Voice.** Flat, specific, slightly dry. The strongest sentences on the page
> are the ones that concede something: "Does Cadence replace my CI? No, and it
> never will." "A fully air-gapped install is on the roadmap for next year, and
> we will say so plainly when it exists rather than before." Keep that.
>
> **Page order.** Hero → logo ticker → the problem → features → how it works →
> results and testimonials → pricing → FAQ → closing call to action. A sticky
> header with four anchor links and two buttons.
>
> Write `lib/content.ts` and the hero first. Show me those before anything else.

---

## 2. Design tokens

> Replace `app/globals.css` with these tokens and restyle what exists. Load Inter
> as `--font-inter`, Space Grotesk as `--font-space`, JetBrains Mono as
> `--font-mono-jb`, all through `next/font/google`.
>
> ```css
> @import "tailwindcss";
>
> @theme {
>   --font-sans:    var(--font-inter), ui-sans-serif, system-ui, sans-serif;
>   --font-display: var(--font-space), var(--font-inter), sans-serif;
>   --font-mono:    var(--font-mono-jb), ui-monospace, "SFMono-Regular", monospace;
>
>   /* Surfaces, ordered darkest→lightest so elevation reads correctly */
>   --color-void:      #06070a;
>   --color-base:      #0a0c11;
>   --color-raise:     #11141b;
>   --color-raise-2:   #171b24;
>   --color-line:      #232834;
>   --color-line-soft: #1a1e27;
>
>   /* Text */
>   --color-fg:       #eceef2;
>   --color-fg-muted: #9aa1ad;
>   --color-fg-dim:   #6b7280;
>
>   /* Acid — the single accent */
>   --color-acid-500: #d3f24a;
>   --color-acid-400: #e0fa72;
>   --color-acid-700: #a6c229;
>
>   /* State ONLY — never decoration */
>   --color-ok:   #4ade80;
>   --color-warn: #fbbf24;
>   --color-stop: #f87171;
>
>   /* Iris: used for exactly one thing, the ambient glow behind the hero */
>   --color-iris: #6e5bff;
>
>   --radius-sm: 6px; --radius-md: 10px; --radius-lg: 16px; --radius-xl: 24px;
>   --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
> }
> ```
>
> Add these `@utility` rules and use them instead of ad-hoc classes:
>
> - `container-page` — max-width 80rem with responsive inline padding.
> - `type-display` — display font, `clamp(2.75rem, 7vw, 5.5rem)`, line-height
>   1.02, tracking -0.03em.
> - `type-h2`, `type-h3` — the same family, stepping down.
> - `label-mono` — mono, 0.6875rem, tracking 0.14em, uppercase, `fg-dim`. Every
>   eyebrow and every axis label on the page uses it.
> - `panel` — `raise` background, 1px `line` border, `radius-lg`. The single card
>   primitive; everything boxed on the page is one of these.
> - `panel-hover` — border goes to `acid-700` at low opacity on hover.
> - `text-fade` — a `background-clip: text` gradient from `fg` to `fg-muted`,
>   for the hero headline only.
> - `dot-field` — a faint dot grid as `radial-gradient` background, 24px pitch,
>   `line` at ~40%, behind dark sections.
> - `rule-fade` — a 1px horizontal rule that fades out at both ends.
> - `pill` — the small rounded capsule used for the announcement bar and tags.
>
> Keyframes: `rise` (entrance), `glow-drift` (the iris blob behind the hero,
> 20s, slow translate and scale), `ticker` (`translateX(0 → -50%)`, for the logo
> marquee), `pulse-dot` (the live indicator), `run-bar` (a progress bar filling
> inside the fake console), `scan` (a soft highlight sweeping the hero window
> once on load). All entrance and ambient motion wrapped in
> `@media (prefers-reduced-motion: no-preference)`.

---

## 3. Section prompts, in order

### 3.1 Content module and hero

> Write `lib/content.ts` exporting `product` (name, tagline, the pitch
> paragraph, `install: "npx cadence init"`, and an `announcement`), `nav` (four
> anchors), `customers` (eight fictional company names in caps), `features`
> (six, each with id, title, a three-sentence body, a `span` of
> `wide | tall | unit`, and a `visual` key), `steps` (three, numbered 01–03),
> `metrics` (three, each value + label + a note saying how it was measured),
> `testimonials` (two, each with quote, name, role and a `stat` like
> "320 engineers"), `plans` (three: Solo at 0, Team at 24, Scale at `null` for
> "Custom", with the Team plan `featured`), and `faqs` (six).
>
> Then the hero, centred, on `void`:
> - An `iris` radial glow behind it at low opacity, animated with `glow-drift`.
> - The announcement as a `pill` with a `pulse-dot`.
> - The headline in `type-display` with `text-fade`, two lines:
>   "Know what is shipping, / without asking anyone."
> - The pitch, then two controls side by side: a solid `acid-500` button
>   "Start free — no card", and `CopyCommand` — a bordered `panel` showing
>   `$ npx cadence init` in mono with a copy icon, which writes to the clipboard
>   and swaps to a tick for 1.5s. This is one of the two client components.
> - A `label-mono` trust line: "11-MINUTE MEDIAN SETUP · READ-ONLY TO START ·
>   1,900 TEAMS".
> - Below, `AppWindow`: a fake console at the width of the container, with a
>   traffic-light bar and a fake URL, a left sidebar (Timeline, Merge queue,
>   Environments, Policies, Incidents, Audit log), a centre pane holding a
>   horizontal timeline of service rows with coloured bars on a 09:00–17:00
>   axis and a "now" line, and a right rail of merge-queue cards each with a
>   risk score. All SVG and divs. One `scan` sweep on load, then still.

### 3.2 Ticker and the problem

> Under the hero, `Ticker`: the eight customer names in `label-mono`, duplicated
> once and translated with the `ticker` keyframe for a seamless loop, masked to
> transparent at both edges. Pause on hover. It is decoration, so give it
> `aria-hidden` and leave the names in the DOM once, visibly, for screen readers.
>
> Then the problem statement: one large paragraph, `type-h2` size, where the
> first sentence is in `fg` and the rest in `fg-muted`, so the eye reads the
> claim and then the explanation:
> "Nobody knows what is shipping. The information exists — in CI, in a channel,
> in a staff engineer's head, in a spreadsheet somebody updates at 09:30. So
> teams hold a meeting to assemble it, and by the afternoon it is wrong again."

### 3.3 Features — the bento

> Section `#product`, headed "Six things, and none of them is a dashboard."
> A bento grid from the `span` field: `wide` spans two columns, `tall` spans two
> rows, `unit` is one cell. Three columns at `lg`, one on mobile.
>
> Each cell is a `panel` with `panel-hover`, a title, a body, and a
> `FeatureVisual` keyed off `visual`. Write all six visuals by hand:
> - `timeline` — service rows with bars, one bar `acid`, one `stop`.
> - `gates` — a checklist with ticks in `ok` and one `warn` row.
> - `risk` — an SVG arc gauge reading 61, with a ring in `warn`.
> - `queue` — stacked cards showing simulated landing order.
> - `owners` — rows resolving a service to a person with an on-call badge.
> - `terminal` — a mono block of three commands and their output.
> Keep each visual under ~40 lines. They are illustrations, not components with
> props.

### 3.4 How it works, results, pricing, FAQ

> `#how` — "Three steps, one afternoon." The three steps as three `panel`s, each
> with its number in `label-mono` `acid`, title, body.
>
> Results — "What changes, measured." The three metrics in display type with
> their notes underneath in `fg-dim`, then the two testimonials as `panel`s with
> the quote, the name, the role, and the `stat` in `acid` `label-mono`.
>
> `#pricing` — "Priced on people who merge." A monthly/annual toggle (the second
> and last client component) where annual shows a −20% pill; the price switches,
> and the billing note under it switches with it. Three plan `panel`s; the
> featured plan gets an `acid` border, a "MOST TEAMS" tag and the solid button
> while the others get outline buttons. A plan with `monthly: null` renders
> "Custom" and must not be run through the discount arithmetic. Under the table,
> one honest line: "Reading the timeline is free for everyone in your company,
> on every plan."
>
> `#faq` — "The ones that decide it." Six items as `<details>`/`<summary>` so it
> works without JavaScript; custom chevron, `rule-fade` between rows. A 4/8
> split with the heading on the left.
>
> Closing band — the install command again, the two buttons, nothing new.

---

## 4. What went wrong, and the correction

**It used colour as decoration and killed the accent.** The first pass had
acid headings, green ticks everywhere, amber tags, a purple gradient on a card.
With six accents nothing is a call to action. The correction, which is the single
most useful prompt in this pack:

> Audit every use of colour. `acid` is allowed on: the primary button, the
> featured plan's border and tag, the active state of the pricing toggle, and
> `label-mono` stats. `ok`, `warn` and `stop` are allowed **only inside the
> product visuals**, where they mean pass, waiting and failed. Everywhere else
> is `fg`, `fg-muted`, `fg-dim`, and the surface scale. Convert every other
> coloured element and show me the diff.

**The feature visuals were all the same.** Given six cells, the model drew six
near-identical bar charts, because "visual" without a per-feature spec collapses
to the mean. Fix:

> Each of the six visuals must use a different visual *grammar*: a horizontal
> time axis, a checklist, a radial gauge, a stack, a resolution list, and a
> terminal transcript. If two visuals could be swapped between cells without
> anyone noticing, they are both wrong.

**The pricing toggle broke the enterprise tier.** `monthly: null` went through
`price * 12 * 0.8` and the Scale plan proudly offered `$NaN/yr`. This is the
classic bug of this layout, and it is why the pack is worth the money:

> `monthly: null` means "Custom" and must never enter the discount arithmetic.
> Branch on `plan.monthly === null` before you format, render the word "Custom"
> with no period suffix, and make the toggle leave that card alone. Add an
> assertion or a small test that formats all three plans in both modes and
> fails on a non-finite number.

**It wrote the landing page everyone writes.** "Ship faster with confidence."
"Built for modern engineering teams." "Powerful. Simple. Yours." The repair
prompt:

> Delete every sentence that does not describe a mechanism or report a measured
> number. A mechanism says what the software does, in order, with nouns from the
> buyer's job: "Cadence builds the queue as it would land, not as it was
> requested — so a conflict fails in simulation at 11:40, not in production at
> 16:05." Then add one FAQ answer that costs you the sale with the wrong buyer,
> such as "Does Cadence replace my CI? No, and it never will." The page is more
> credible with it than without.

---

## 5. Before you ship

- Exactly two `"use client"` files. `grep -rln "use client" app components`.
- No `<img>`, no `/public` images.
- The pricing toggle: both modes, all three plans, no `NaN`, no `$0/yr` oddity.
- Copy button: works, falls back silently, announces the change.
- `prefers-reduced-motion: reduce`: the ticker stops, the glow stops, nothing
  is invisible.
- Tab the whole page: the FAQ opens on Enter, every anchor link lands with
  `scroll-margin-top` clear of the sticky header.
- Lighthouse: no layout shift from the ticker or the hero glow.
