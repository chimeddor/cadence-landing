"use client";

import { useState } from "react";
import { plans } from "@/lib/content";

export function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <div>
      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-4">
        <span
          id="billing-label"
          className={`text-sm transition-colors ${annual ? "text-fg-muted" : "text-fg"}`}
        >
          Monthly
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          aria-labelledby="billing-label"
          onClick={() => setAnnual((v) => !v)}
          className="h-7 w-12 shrink-0 rounded-full border border-line bg-raise p-[3px] transition-colors duration-300"
        >
          <span
            className={`block h-[18px] w-[18px] rounded-full bg-acid-500 transition-transform duration-400 ease-[var(--ease-out-expo)] ${
              annual ? "translate-x-[22px]" : "translate-x-0"
            }`}
          />
          <span className="sr-only">Bill annually</span>
        </button>
        <span className={`text-sm transition-colors ${annual ? "text-fg" : "text-fg-muted"}`}>
          Annual
          <span className="ml-2 rounded-full bg-acid-500/12 px-2 py-0.5 font-mono text-[10px] text-acid-500">
            −20%
          </span>
        </span>
      </div>

      {/* Tiers */}
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => {
          const price =
            plan.monthly === null
              ? null
              : annual
                ? Math.round(plan.monthly * 0.8)
                : plan.monthly;

          return (
            <div
              key={plan.id}
              className={`panel flex flex-col p-7 ${
                plan.featured
                  ? "border-acid-700/40 shadow-[0_0_0_1px_var(--color-acid-700)_inset,0_24px_60px_-40px_var(--color-acid-500)]"
                  : "panel-hover"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg tracking-[-0.02em]">{plan.name}</h3>
                {plan.featured ? (
                  <span className="rounded-full bg-acid-500/12 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-acid-500">
                    Most teams
                  </span>
                ) : null}
              </div>

              <p className="mt-3 min-h-[3rem] text-sm leading-relaxed text-fg-muted">{plan.blurb}</p>

              <div className="mt-6 flex items-baseline gap-2">
                {price === null ? (
                  <span className="font-display text-4xl tracking-[-0.04em]">Custom</span>
                ) : (
                  <>
                    <span className="font-display text-5xl tracking-[-0.04em] tabular-nums">
                      ${price}
                    </span>
                    <span className="text-sm text-fg-dim">
                      {price === 0 ? "forever" : "/ engineer / mo"}
                    </span>
                  </>
                )}
              </div>
              <p className="mt-2 font-mono text-[11px] text-fg-dim">
                {price === null
                  ? "Priced on engineers and environments"
                  : price === 0
                    ? "No card, no trial clock"
                    : annual
                      ? "Billed annually · only engineers who merge"
                      : "Billed monthly · only engineers who merge"}
              </p>

              <a
                href="#"
                className={`mt-7 flex items-center justify-center rounded-full py-3 text-sm font-medium transition-all duration-300 ${
                  plan.featured
                    ? "bg-acid-500 text-void hover:bg-acid-400 hover:shadow-[0_0_28px_-6px_var(--color-acid-500)]"
                    : "border border-line text-fg hover:border-fg/30 hover:bg-raise"
                }`}
              >
                {plan.cta}
              </a>

              <ul className="mt-7 space-y-3 border-t border-line-soft pt-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm text-fg-muted">
                    <svg
                      viewBox="0 0 16 16"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-acid-500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      aria-hidden="true"
                    >
                      <path d="M3 8.5l3.5 3.5L13 5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <p className="mt-8 text-center text-sm text-fg-dim">
        Reading the timeline is free for everyone in your company, on every plan.
      </p>
    </div>
  );
}
