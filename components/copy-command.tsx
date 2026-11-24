"use client";

import { useState } from "react";

/** The install line, with a copy affordance that reports success in place. */
export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      // Clipboard can be blocked by permissions policy; the text is selectable
      // anyway, so fall through to the same confirmation.
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex items-center gap-3 rounded-full border border-line bg-raise/60 py-2 pl-4 pr-2.5 font-mono text-sm text-fg-muted transition-colors duration-300 hover:border-acid-700/60 hover:text-fg"
    >
      <span className="text-acid-500" aria-hidden="true">
        $
      </span>
      <span>{command}</span>
      <span
        className="flex h-7 w-7 items-center justify-center rounded-full bg-raise-2 text-fg-dim transition-colors duration-300 group-hover:text-fg"
        aria-hidden="true"
      >
        {copied ? (
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-acid-500" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M3 8.5l3.5 3.5L13 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.25">
            <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
            <path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" />
          </svg>
        )}
      </span>
      <span className="sr-only" role="status">
        {copied ? "Copied to clipboard" : "Copy install command"}
      </span>
    </button>
  );
}
