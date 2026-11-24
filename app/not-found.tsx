import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[80vh] flex-col justify-center py-24">
      <Logo className="h-7 w-7 text-fg-dim" />
      <p className="label-mono mt-8 text-acid-500">404 · no route</p>
      <h1 className="type-h2 mt-5 max-w-[22ch]">
        Nothing is deployed at this path.
      </h1>
      <p className="mt-6 max-w-md text-[15px] leading-relaxed text-fg-muted">
        The link is either stale or was never shipped. The timeline is where everything that does
        exist shows up.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="/"
          className="rounded-full bg-acid-500 px-6 py-3.5 text-sm font-medium text-void transition-colors hover:bg-acid-400"
        >
          Back to home
        </a>
        <a
          href="/#pricing"
          className="rounded-full border border-line px-6 py-3.5 text-sm transition-colors hover:border-fg/30 hover:bg-raise"
        >
          Pricing
        </a>
      </div>
    </section>
  );
}
