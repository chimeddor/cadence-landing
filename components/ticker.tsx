export function Ticker({ items }: { items: readonly string[] }) {
  return (
    <div
      className="relative overflow-hidden motion-reduce:overflow-x-auto"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 4%, black 96%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 4%, black 96%, transparent)",
      }}
    >
      <div className="animate-ticker flex w-max items-center gap-14">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-14" aria-hidden={copy === 1}>
            {items.map((item) => (
              <span
                key={item}
                className="label-mono shrink-0 text-fg-dim transition-colors duration-300 hover:text-fg-muted"
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
