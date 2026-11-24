"use client";

import { useEffect, useState } from "react";
import { nav, product } from "@/lib/content";
import { Logo } from "@/components/logo";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ease-[var(--ease-out-expo)] ${
          scrolled ? "border-b border-line-soft bg-base/70 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <div className="container-page flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5" aria-label={`${product.name} — top`}>
            <Logo className="h-5 w-5 text-fg" />
            <span className="font-display text-[15px] font-medium tracking-[-0.02em]">
              {product.name}
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm text-fg-muted transition-colors duration-200 hover:bg-raise hover:text-fg"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <a href="#" className="text-sm text-fg-muted transition-colors hover:text-fg">
              Sign in
            </a>
            <a
              href="#pricing"
              className="rounded-full bg-acid-500 px-4 py-2 text-sm font-medium text-void transition-all duration-300 hover:bg-acid-400 hover:shadow-[0_0_28px_-6px_var(--color-acid-500)]"
            >
              Start free
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 flex h-10 w-10 items-center justify-center md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-px w-5 bg-fg transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-5 bg-fg transition-all duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        className={`fixed inset-x-0 bottom-0 top-16 bg-base/95 px-5 backdrop-blur-xl transition-opacity duration-400 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex flex-col pt-4" aria-label="Mobile">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-line-soft py-5 font-display text-2xl tracking-[-0.03em]"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mt-8 flex flex-col gap-3">
          <a
            href="#pricing"
            onClick={() => setOpen(false)}
            className="rounded-full bg-acid-500 py-4 text-center text-sm font-medium text-void"
          >
            Start free
          </a>
          <a href="#" className="py-3 text-center text-sm text-fg-muted">
            Sign in
          </a>
        </div>
      </div>
    </header>
  );
}
