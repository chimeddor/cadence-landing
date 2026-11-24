/** Cadence mark: four beats, the third one accented — a metronome as a bar chart. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="2" y="9" width="3.5" height="6" rx="1.75" fill="currentColor" fillOpacity="0.45" />
      <rect x="7.25" y="6" width="3.5" height="12" rx="1.75" fill="currentColor" fillOpacity="0.7" />
      <rect x="12.5" y="2.5" width="3.5" height="19" rx="1.75" fill="var(--color-acid-500)" />
      <rect x="17.75" y="7.5" width="3.5" height="9" rx="1.75" fill="currentColor" fillOpacity="0.55" />
    </svg>
  );
}
