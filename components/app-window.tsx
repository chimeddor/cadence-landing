/**
 * The product, rendered in HTML rather than a screenshot. It stays sharp at any
 * density, themes from the same tokens as the page, weighs nothing, and cannot
 * go out of date the way an exported PNG does.
 *
 * Decorative in aggregate: the figure carries a caption for assistive tech and
 * the internals are hidden, because reading out a fake Gantt chart helps nobody.
 */

type Lane = {
  service: string;
  owner: string;
  bars: { start: number; width: number; state: "done" | "running" | "queued" | "blocked" }[];
};

const lanes: Lane[] = [
  {
    service: "checkout-api",
    owner: "DW",
    bars: [
      { start: 0, width: 22, state: "done" },
      { start: 26, width: 30, state: "running" },
      { start: 60, width: 18, state: "queued" },
    ],
  },
  {
    service: "payments-core",
    owner: "TR",
    bars: [
      { start: 4, width: 18, state: "done" },
      { start: 30, width: 24, state: "blocked" },
    ],
  },
  {
    service: "web-storefront",
    owner: "AM",
    bars: [
      { start: 0, width: 34, state: "done" },
      { start: 40, width: 20, state: "done" },
      { start: 66, width: 26, state: "queued" },
    ],
  },
  {
    service: "search-index",
    owner: "KP",
    bars: [
      { start: 12, width: 28, state: "done" },
      { start: 48, width: 36, state: "running" },
    ],
  },
  {
    service: "identity",
    owner: "JS",
    bars: [
      { start: 2, width: 14, state: "done" },
      { start: 22, width: 16, state: "done" },
      { start: 56, width: 12, state: "queued" },
    ],
  },
];

const barStyles: Record<Lane["bars"][number]["state"], string> = {
  done: "bg-fg/15 border-fg/20",
  running: "bg-acid-500/25 border-acid-500/60",
  queued: "bg-fg/[0.06] border-line border-dashed",
  blocked: "bg-stop/15 border-stop/50",
};

const queue = [
  { pr: "#4821", title: "Split settlement writer", risk: 12, state: "simulating" },
  { pr: "#4819", title: "Index backfill, phase 2", risk: 61, state: "gate" },
  { pr: "#4816", title: "Bump node to 24.4", risk: 8, state: "ready" },
];

export function AppWindow() {
  return (
    <figure className="panel overflow-hidden">
      <figcaption className="sr-only">
        The Cadence console: a release timeline across five services, a merge queue with risk
        scores, and the current gate status.
      </figcaption>

      {/* Title bar */}
      <div className="flex items-center gap-4 border-b border-line-soft bg-raise/80 px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          {["bg-stop/60", "bg-warn/60", "bg-ok/60"].map((c) => (
            <span key={c} className={`h-2.5 w-2.5 rounded-full ${c}`} />
          ))}
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="truncate rounded-md bg-base/80 px-2.5 py-1 font-mono text-[11px] text-fg-dim">
            cadence.dev/linearis/timeline
          </span>
        </div>
        <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-ok" />
          <span className="font-mono text-[11px] text-fg-dim">live</span>
        </div>
      </div>

      <div className="grid md:grid-cols-[13rem_1fr] lg:grid-cols-[13rem_1fr_15rem]" aria-hidden="true">
        {/* Sidebar */}
        <nav className="hidden flex-col gap-1 border-r border-line-soft p-3 md:flex">
          {[
            ["Timeline", true],
            ["Merge queue", false],
            ["Environments", false],
            ["Policies", false],
            ["Incidents", false],
            ["Audit log", false],
          ].map(([label, active]) => (
            <span
              key={String(label)}
              className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] ${
                active ? "bg-raise-2 text-fg" : "text-fg-dim"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${active ? "bg-acid-500" : "bg-line"}`}
              />
              {label}
            </span>
          ))}

          <div className="mt-auto hidden rounded-lg border border-line-soft bg-base/60 p-3 md:block">
            <p className="label-mono text-fg-dim">Freeze window</p>
            <p className="mt-2 font-mono text-[11px] text-warn">Fri 16:00 → Mon 08:00</p>
            <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-line-soft">
              <span className="block h-full w-2/3 rounded-full bg-warn/60" />
            </div>
          </div>
        </nav>

        {/* Timeline */}
        <div className="min-w-0 p-4">
          {/* Env tabs + scale */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex gap-1 rounded-lg bg-raise/70 p-1">
              {["production", "staging", "canary"].map((env, i) => (
                <span
                  key={env}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] ${
                    i === 0 ? "bg-base text-fg shadow-sm" : "text-fg-dim"
                  }`}
                >
                  {env}
                </span>
              ))}
            </div>
            <span className="label-mono text-fg-dim">Today · 09:00 – 18:00</span>
          </div>

          {/* Hour ruler */}
          <div className="relative mt-5 flex justify-between border-b border-line-soft pb-1.5">
            {["09", "11", "13", "15", "17"].map((h) => (
              <span key={h} className="font-mono text-[10px] text-fg-dim">
                {h}:00
              </span>
            ))}
          </div>

          {/* Lanes */}
          <div className="relative mt-3 space-y-2.5">
            {/* Gridlines */}
            <div className="pointer-events-none absolute inset-0 flex justify-between">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className="w-px bg-line-soft" />
              ))}
            </div>
            {/* Now marker */}
            <div className="pointer-events-none absolute inset-y-0 left-[58%] w-px bg-acid-500/70">
              <span className="absolute -top-1 -left-1 h-2 w-2 rounded-full bg-acid-500" />
            </div>

            {lanes.map((lane) => (
              <div key={lane.service} className="relative flex items-center gap-3">
                <span className="hidden w-28 shrink-0 truncate font-mono text-[11px] text-fg-muted sm:block">
                  {lane.service}
                </span>
                <span className="hidden h-5 w-5 shrink-0 items-center justify-center rounded-full bg-raise-2 font-mono text-[9px] text-fg-dim lg:flex">
                  {lane.owner}
                </span>
                <div className="relative h-7 min-w-0 flex-1">
                  {lane.bars.map((bar, i) => (
                    <span
                      key={i}
                      className={`absolute top-1/2 -translate-y-1/2 rounded-[5px] border ${barStyles[bar.state]}`}
                      style={{
                        left: `${bar.start}%`,
                        width: `${bar.width}%`,
                        height: "1.125rem",
                      }}
                    >
                      {bar.state === "running" ? (
                        <span className="animate-run-bar absolute inset-0 rounded-[4px] bg-acid-500/25" />
                      ) : null}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line-soft pt-4">
            {[
              ["Shipped", "bg-fg/20"],
              ["Running", "bg-acid-500/60"],
              ["Queued", "bg-line"],
              ["Blocked", "bg-stop/60"],
            ].map(([label, dot]) => (
              <span key={label} className="flex items-center gap-2 text-[11px] text-fg-dim">
                <span className={`h-2 w-2 rounded-sm ${dot}`} />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Queue panel */}
        <aside className="hidden flex-col gap-3 border-l border-line-soft p-4 lg:flex">
          <p className="label-mono text-fg-dim">Merge queue</p>
          {queue.map((item) => (
            <div key={item.pr} className="rounded-lg border border-line-soft bg-raise/50 p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-fg-muted">{item.pr}</span>
                <span
                  className={`font-mono text-[10px] ${
                    item.risk > 50 ? "text-warn" : "text-ok"
                  }`}
                >
                  risk {item.risk}
                </span>
              </div>
              <p className="mt-1.5 text-[12px] leading-snug text-fg">{item.title}</p>
              <div className="mt-2.5 flex items-center gap-2">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    item.state === "simulating"
                      ? "animate-pulse-dot bg-acid-500"
                      : item.state === "gate"
                        ? "bg-warn"
                        : "bg-ok"
                  }`}
                />
                <span className="font-mono text-[10px] text-fg-dim">
                  {item.state === "simulating"
                    ? "simulating against head"
                    : item.state === "gate"
                      ? "waiting: migration review"
                      : "ready to land"}
                </span>
              </div>
            </div>
          ))}
          <div className="mt-auto rounded-lg border border-acid-700/30 bg-acid-500/[0.06] p-3">
            <p className="font-mono text-[10px] text-acid-500">SIMULATION</p>
            <p className="mt-1.5 text-[12px] leading-snug text-fg-muted">
              #4819 conflicts with #4821 when landed in requested order. Suggested: swap.
            </p>
          </div>
        </aside>
      </div>
    </figure>
  );
}
