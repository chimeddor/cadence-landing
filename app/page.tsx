import { AppWindow } from "@/components/app-window";
import { CopyCommand } from "@/components/copy-command";
import { Faq } from "@/components/faq";
import { FeatureVisual } from "@/components/feature-visuals";
import { Pricing } from "@/components/pricing";
import { Reveal } from "@/components/reveal";
import { Ticker } from "@/components/ticker";
import { customers, features, metrics, product, steps, testimonials } from "@/lib/content";

/** Explicit bento placement, so the grid reads as a composition rather than a
 *  row of equal boxes. Order matters: the browser fills in this sequence. */
const bentoOrder = ["timeline", "gates", "queue", "risk", "owners", "cli"];
const bentoSpan: Record<string, string> = {
  timeline: "lg:col-span-2",
  gates: "lg:col-span-1",
  queue: "lg:col-span-1 lg:row-span-2",
  risk: "lg:col-span-1",
  owners: "lg:col-span-1",
  cli: "lg:col-span-2",
};

export default function LandingPage() {
  const ordered = bentoOrder
    .map((id) => features.find((f) => f.id === id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <div id="top">
      {/* ---------------------------------------------------------------- hero */}
      <section className="relative overflow-hidden pt-28 md:pt-36">
        {/* Ambient field */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="dot-field absolute inset-0 opacity-[0.55]" />
          <div
            className="animate-glow absolute left-1/2 top-[-18rem] h-[42rem] w-[42rem] -translate-x-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--color-iris) 30%, transparent), transparent 62%)",
            }}
          />
          <div
            className="absolute left-[18%] top-[4rem] h-[26rem] w-[26rem] rounded-full opacity-70"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--color-acid-500) 12%, transparent), transparent 65%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-base" />
        </div>

        <div className="container-page relative">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal mode="load">
              <a href={product.announcement.href} className="pill group mx-auto">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-acid-500/15">
                  <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-acid-500" />
                </span>
                {product.announcement.text}
                <svg
                  viewBox="0 0 16 16"
                  className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M4 8h7M8 5l3 3-3 3" strokeLinecap="round" />
                </svg>
              </a>
            </Reveal>

            <Reveal mode="load" delay={80}>
              <h1 className="type-display text-fade mt-8">
                Know what is shipping,
                <br />
                without asking anyone.
              </h1>
            </Reveal>

            <Reveal mode="load" delay={160}>
              <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-fg-muted md:text-xl">
                {product.name} watches every change from merge to production and keeps one timeline
                of what is in flight, what is blocked and who is waiting. It replaces the
                spreadsheet, the release channel and the twenty-minute standup.
              </p>
            </Reveal>

            <Reveal mode="load" delay={240}>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="#pricing"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-acid-500 px-7 py-4 text-sm font-medium text-void transition-all duration-300 hover:bg-acid-400 hover:shadow-[0_0_36px_-8px_var(--color-acid-500)] sm:w-auto"
                >
                  Start free — no card
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    aria-hidden="true"
                  >
                    <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" />
                  </svg>
                </a>
                <CopyCommand command={product.install} />
              </div>
            </Reveal>

            <Reveal mode="load" delay={320}>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
                11-minute median setup · read-only to start · 1,900 teams
              </p>
            </Reveal>
          </div>

          {/* Product */}
          <Reveal mode="load" delay={400} className="mt-16 md:mt-20">
            <div className="relative">
              <div
                className="pointer-events-none absolute -inset-x-8 -top-8 bottom-0 rounded-[2rem] opacity-60 blur-2xl"
                style={{
                  background:
                    "radial-gradient(60% 50% at 50% 0%, color-mix(in oklab, var(--color-iris) 22%, transparent), transparent 70%)",
                }}
                aria-hidden="true"
              />
              <div className="relative">
                <AppWindow />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- social */}
      <section className="py-16 md:py-20" aria-labelledby="customers-heading">
        <div className="container-page">
          <h2 id="customers-heading" className="text-center text-sm text-fg-dim">
            Shipping on Cadence
          </h2>
          <div className="mt-8">
            <Ticker items={customers} />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ position */}
      <section className="container-page py-12 md:py-20">
        <Reveal>
          <div className="mx-auto max-w-4xl">
            <p className="label-mono text-acid-500">The problem</p>
            <p className="mt-7 font-display text-[1.75rem] leading-[1.25] tracking-[-0.03em] text-fg-muted md:text-[2.5rem]">
              <span className="text-fg">Nobody knows what is shipping.</span> The information exists
              — in CI, in a channel, in a staff engineer&rsquo;s head, in a spreadsheet somebody
              updates at 09:30. So teams hold a meeting to assemble it, and by the afternoon it is
              wrong again.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ------------------------------------------------------------- product */}
      <section id="product" className="container-page scroll-mt-24 py-16 md:py-24">
        <div className="max-w-2xl">
          <Reveal>
            <p className="label-mono text-acid-500">What it does</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="type-h2 mt-6">Six things, and none of them is a dashboard.</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 text-lg leading-relaxed text-fg-muted">
              Cadence does not try to be another surface to check. It sits between your repositories
              and your CI, and it is opinionated about exactly one thing: nothing ships that nobody
              can see.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {ordered.map((feature, i) => (
            <Reveal
              key={feature.id}
              delay={i * 70}
              className={`${bentoSpan[feature.id]} min-w-0`}
            >
              <article className="panel panel-hover flex h-full flex-col gap-7 p-7">
                <div>
                  <h3 className="type-h3">{feature.title}</h3>
                  <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-fg-muted">
                    {feature.body}
                  </p>
                </div>
                <div className="flex flex-1 flex-col justify-end">
                  <FeatureVisual kind={feature.visual} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ----------------------------------------------------------------- how */}
      <section id="how" className="scroll-mt-24 border-y border-line-soft bg-void/60 py-20 md:py-28">
        <div className="container-page">
          <div className="max-w-2xl">
            <Reveal>
              <p className="label-mono text-acid-500">How it works</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="type-h2 mt-6">Three steps, one afternoon.</h2>
            </Reveal>
          </div>

          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-line-soft md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.n} delay={i * 90}>
                <div className="relative flex h-full flex-col bg-base p-8">
                  <span className="font-mono text-xs text-acid-500">{step.n}</span>
                  <h3 className="type-h3 mt-5">{step.title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-fg-muted">{step.body}</p>
                  {/* Connector */}
                  {i < steps.length - 1 ? (
                    <span
                      className="absolute right-0 top-1/2 hidden h-px w-6 translate-x-1/2 bg-acid-500/40 md:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* --------------------------------------------------------------- proof */}
      <section className="container-page py-20 md:py-28" aria-labelledby="proof-heading">
        <Reveal>
          <h2 id="proof-heading" className="type-h2 max-w-[22ch]">
            What changes, measured.
          </h2>
        </Reveal>

        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-line-soft md:grid-cols-3">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 80}>
              <div className="h-full bg-base p-8">
                <dd className="font-display text-5xl tracking-[-0.045em] text-fg tabular-nums md:text-6xl">
                  {m.value}
                </dd>
                <dt className="mt-4 text-[15px] text-fg">{m.label}</dt>
                <p className="mt-2 text-sm text-fg-dim">{m.note}</p>
              </div>
            </Reveal>
          ))}
        </dl>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="panel flex h-full flex-col justify-between gap-7 p-8">
                <blockquote className="font-display text-xl leading-[1.35] tracking-[-0.02em] text-fg md:text-[1.375rem]">
                  <p>“{t.quote}”</p>
                </blockquote>
                <figcaption className="flex items-center justify-between gap-4 border-t border-line-soft pt-5">
                  <span>
                    <span className="block text-sm text-fg">{t.name}</span>
                    <span className="block text-sm text-fg-dim">{t.role}</span>
                  </span>
                  <span className="label-mono shrink-0 text-acid-500">{t.stat}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- pricing */}
      <section
        id="pricing"
        className="scroll-mt-24 border-t border-line-soft py-20 md:py-28"
        aria-labelledby="pricing-heading"
      >
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <p className="label-mono text-acid-500">Pricing</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="pricing-heading" className="type-h2 mt-6">
                Priced on people who merge.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 text-lg leading-relaxed text-fg-muted">
                Not on seats you provisioned and forgot. Billing follows actual activity each month,
                so a quiet month costs less and a leaver costs nothing.
              </p>
            </Reveal>
          </div>

          <Reveal delay={180} className="mt-14">
            <Pricing />
          </Reveal>
        </div>
      </section>

      {/* ----------------------------------------------------------------- faq */}
      <section id="faq" className="container-page scroll-mt-24 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="label-mono text-acid-500">Questions</p>
            <h2 className="type-h2 mt-6 max-w-[14ch]">The ones that decide it.</h2>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-fg-muted">
              If something is not answered here, the documentation is public and so is the API
              reference — no form in front of either.
            </p>
          </Reveal>
          <Reveal className="md:col-span-8" delay={90}>
            <Faq />
          </Reveal>
        </div>
      </section>

      {/* ----------------------------------------------------------- final cta */}
      <section className="relative overflow-hidden border-t border-line-soft">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="dot-field absolute inset-0 opacity-40" />
          <div
            className="animate-glow absolute left-1/2 bottom-[-20rem] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--color-acid-500) 16%, transparent), transparent 65%)",
            }}
          />
        </div>

        <div className="container-page relative py-24 text-center md:py-32">
          <Reveal>
            <h2 className="type-h2 mx-auto max-w-[22ch]">
              Open the timeline instead of asking.
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
              Connect one repository, read-only, and see your next release on a single axis in about
              eleven minutes.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-acid-500 px-7 py-4 text-sm font-medium text-void transition-all duration-300 hover:bg-acid-400 hover:shadow-[0_0_36px_-8px_var(--color-acid-500)] sm:w-auto"
              >
                Start free
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden="true"
                >
                  <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" />
                </svg>
              </a>
              <a
                href="#"
                className="inline-flex w-full items-center justify-center rounded-full border border-line px-7 py-4 text-sm text-fg transition-colors duration-300 hover:border-fg/30 hover:bg-raise sm:w-auto"
              >
                Book a 20-minute walkthrough
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
