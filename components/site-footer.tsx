import { footerColumns, product } from "@/lib/content";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line-soft bg-void">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-2.5">
            <Logo className="h-5 w-5 text-fg" />
            <span className="font-display text-[15px] font-medium tracking-[-0.02em]">
              {product.name}
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-fg-dim">{product.tagline}.</p>
          <div className="mt-6 flex items-center gap-2 rounded-full border border-line-soft px-3 py-1.5 w-fit">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-ok" />
            <span className="font-mono text-[11px] text-fg-dim">All systems operational</span>
          </div>
        </div>

        {footerColumns.map((col) => (
          <div key={col.heading} className="md:col-span-2">
            <h2 className="label-mono text-fg-dim">{col.heading}</h2>
            <ul className="mt-5 space-y-3">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-fg-muted transition-colors hover:text-fg">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="md:col-span-2">
          <h2 className="label-mono text-fg-dim">Compliance</h2>
          <ul className="mt-5 space-y-3 text-sm text-fg-muted">
            <li>SOC 2 Type II</li>
            <li>GDPR · DPA on request</li>
            <li>ISO 27001</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line-soft">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-fg-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {product.name} Technologies, Inc.</p>
          <nav aria-label="Legal" className="flex gap-6">
            {["Privacy", "Terms", "DPA", "Sub-processors"].map((l) => (
              <a key={l} href="#" className="transition-colors hover:text-fg-muted">
                {l}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
