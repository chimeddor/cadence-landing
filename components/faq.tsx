"use client";

import { useId, useState } from "react";
import { faqs } from "@/lib/content";

export function Faq() {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line-soft border-y border-line-soft">
      {faqs.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-p-${i}`;
        const buttonId = `${baseId}-b-${i}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span
                  className={`font-display text-[17px] tracking-[-0.02em] transition-colors duration-300 ${
                    isOpen ? "text-fg" : "text-fg-muted group-hover:text-fg"
                  }`}
                >
                  {item.q}
                </span>
                <span className="relative h-3 w-3 shrink-0 text-acid-500" aria-hidden="true">
                  <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
                  <span
                    className={`absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current transition-transform duration-400 ease-[var(--ease-out-expo)] ${
                      isOpen ? "scale-y-0" : "scale-y-100"
                    }`}
                  />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen} className="pb-6">
              <p className="max-w-2xl text-[15px] leading-relaxed text-fg-muted">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
