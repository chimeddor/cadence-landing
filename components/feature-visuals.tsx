import type { Feature } from "@/lib/content";

/**
 * One small, honest diagram per feature. Each is built from the same tokens as
 * the product mock, so the card reads as a detail of the real interface rather
 * than an illustration of it. All decorative.
 */
export function FeatureVisual({ kind }: { kind: Feature["visual"] }) {
  switch (kind) {
    case "timeline":
      return <TimelineVisual />;
    case "gates":
      return <GatesVisual />;
    case "risk":
      return <RiskVisual />;
    case "queue":
      return <QueueVisual />;
    case "terminal":
      return <TerminalVisual />;
    case "owners":
      return <OwnersVisual />;
  }
}

function TimelineVisual() {
  const rows = [
    [
      { s: 0, w: 26, t: "done" },
      { s: 32, w: 30, t: "run" },
      { s: 68, w: 20, t: "queue" },
    ],
    [
      { s: 6, w: 20, t: "done" },
      { s: 34, w: 18, t: "block" },
      { s: 58, w: 26, t: "queue" },
    ],
    [
      { s: 0, w: 38, t: "done" },
      { s: 44, w: 22, t: "done" },
      { s: 72, w: 18, t: "queue" },
    ],
    [
      { s: 14, w: 26, t: "done" },
      { s: 46, w: 34, t: "run" },
    ],
    [
      { s: 2, w: 16, t: "done" },
      { s: 24, w: 18, t: "done" },
      { s: 50, w: 14, t: "queue" },
      { s: 70, w: 22, t: "queue" },
    ],
    [
      { s: 10, w: 30, t: "run" },
      { s: 48, w: 24, t: "done" },
    ],
    [
      { s: 0, w: 18, t: "done" },
      { s: 28, w: 40, t: "done" },
      { s: 74, w: 16, t: "block" },
    ],
  ];
  const tone: Record<string, string> = {
    done: "bg-fg/15 border-fg/20",
    run: "bg-acid-500/25 border-acid-500/60",
    queue: "bg-fg/[0.05] border-line border-dashed",
    block: "bg-stop/15 border-stop/50",
  };
  const services = [
    "checkout-api",
    "payments-core",
    "web-storefront",
    "search-index",
    "identity",
    "notifications",
    "ledger",
  ];

  return (
    <div className="relative flex h-full min-h-[11rem] flex-col justify-between gap-1" aria-hidden="true">
      <div className="pointer-events-none absolute inset-0 flex justify-between">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className="w-px bg-line-soft" />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-[66%] w-px bg-acid-500/60">
        <span className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-acid-500" />
      </div>
      {rows.map((row, i) => (
        <div key={i} className="relative flex flex-1 items-center gap-3">
          <span className="hidden w-24 shrink-0 truncate font-mono text-[10px] text-fg-dim sm:block">
            {services[i]}
          </span>
          <div className="relative h-full min-w-0 flex-1">
            {row.map((bar, j) => (
              <span
                key={j}
                className={`absolute top-1/2 h-3 -translate-y-1/2 rounded border ${tone[bar.t]}`}
                style={{ left: `${bar.s}%`, width: `${bar.w}%` }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function GatesVisual() {
  const gates = [
    { label: "tests", ok: true },
    { label: "two approvals", ok: true },
    { label: "migration review", ok: false },
    { label: "freeze window", ok: true },
  ];
  return (
    <div className="space-y-2.5 font-mono text-[11px]" aria-hidden="true">
      {gates.map((g) => (
        <div
          key={g.label}
          className="flex items-center justify-between rounded-md border border-line-soft bg-base/50 px-2.5 py-2"
        >
          <span className="text-fg-muted">{g.label}</span>
          {g.ok ? (
            <span className="flex items-center gap-1.5 text-ok">
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M2.5 6.5L5 9l4.5-6" strokeLinecap="round" />
              </svg>
              pass
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-warn">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-warn" />
              waiting
            </span>
          )}
        </div>
      ))}
      <p className="pt-1 text-[10px] text-fg-dim">cadence.policy.yml · enforced in CI</p>
    </div>
  );
}

function RiskVisual() {
  const score = 61;
  const circumference = 2 * Math.PI * 42;
  return (
    <div className="flex items-center gap-5" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="h-24 w-24 shrink-0 -rotate-90">
        <circle cx="50" cy="50" r="42" fill="none" stroke="var(--color-line-soft)" strokeWidth="7" />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="var(--color-warn)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - score / 100)}
        />
      </svg>
      <div>
        <p className="font-display text-3xl tracking-[-0.03em] text-fg tabular-nums">{score}</p>
        <p className="label-mono mt-1 text-warn">Elevated</p>
        <ul className="mt-3 space-y-1 font-mono text-[10px] text-fg-dim">
          <li>+32 irreversible migration</li>
          <li>+18 blast radius: 4 services</li>
          <li>+11 incident in last 14d</li>
        </ul>
      </div>
    </div>
  );
}

function QueueVisual() {
  const items = [
    { pr: "#4821", state: "ready", note: "simulated · 2m ago" },
    { pr: "#4819", state: "gate", note: "migration review" },
    { pr: "#4816", state: "sim", note: "building against head" },
    { pr: "#4812", state: "conflict", note: "conflicts with #4819" },
    { pr: "#4809", state: "ready", note: "simulated · 14m ago" },
    { pr: "#4804", state: "gate", note: "freeze window · Mon 08:00" },
  ];
  const dot: Record<string, string> = {
    ready: "bg-ok",
    gate: "bg-warn",
    sim: "bg-acid-500 animate-pulse-dot",
    conflict: "bg-stop",
  };
  return (
    <div className="relative flex h-full flex-col justify-between gap-2" aria-hidden="true">
      <span className="absolute bottom-3 left-[7px] top-3 w-px bg-line" />
      {items.map((item) => (
        <div key={item.pr} className="relative flex items-start gap-3 pl-0">
          <span className={`mt-2 h-[9px] w-[9px] shrink-0 rounded-full ring-4 ring-base ${dot[item.state]}`} />
          <div className="min-w-0 flex-1 rounded-md border border-line-soft bg-base/50 px-2.5 py-2">
            <p className="font-mono text-[11px] text-fg-muted">{item.pr}</p>
            <p className="mt-0.5 font-mono text-[10px] text-fg-dim">{item.note}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function TerminalVisual() {
  const lines: [string, string][] = [
    ["$", "cadence ship checkout-api"],
    ["", "✓ policy gates    4/4"],
    ["", "✓ simulated       no conflicts"],
    ["", "→ queued          position 2"],
    ["", "✓ deployed        prod · 1m 42s"],
  ];
  return (
    <div
      className="relative overflow-hidden rounded-lg border border-line-soft bg-void/80 p-3 font-mono text-[11px] leading-relaxed"
      aria-hidden="true"
    >
      <span className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-acid-500/[0.07] to-transparent" />
      {lines.map(([prefix, text], i) => (
        <p key={i} className="relative">
          {prefix ? <span className="text-acid-500">{prefix} </span> : null}
          <span className={i === 0 ? "text-fg" : text.startsWith("✓") ? "text-fg-muted" : "text-fg-dim"}>
            {text}
          </span>
        </p>
      ))}
      <p className="relative text-fg">
        <span className="text-acid-500">$ </span>
        <span className="inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse-dot bg-acid-500" />
      </p>
    </div>
  );
}

function OwnersVisual() {
  const owners = [
    { initials: "DW", service: "checkout-api", oncall: true },
    { initials: "TR", service: "payments-core", oncall: false },
    { initials: "KP", service: "search-index", oncall: false },
  ];
  return (
    <div className="space-y-2" aria-hidden="true">
      {owners.map((o) => (
        <div
          key={o.initials}
          className="flex items-center gap-3 rounded-md border border-line-soft bg-base/50 px-2.5 py-2"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-raise-2 font-mono text-[10px] text-fg-muted">
            {o.initials}
          </span>
          <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-fg-muted">
            {o.service}
          </span>
          {o.oncall ? (
            <span className="flex items-center gap-1.5 rounded-full bg-ok/10 px-2 py-0.5 font-mono text-[9px] text-ok">
              <span className="h-1 w-1 rounded-full bg-ok" />
              ON CALL
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}
