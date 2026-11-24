import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /**
   * Stagger, in milliseconds. On `load` it is a literal animation delay; on
   * `scroll` it is converted to a small offset in the scroll range, which
   * produces the same cascade as the group comes into view.
   */
  delay?: number;
  className?: string;
  as?: ElementType;
  /** `scroll` for anything below the fold, `load` for the first screen. */
  mode?: "scroll" | "load";
};

/**
 * Entrance animation with no JavaScript at all.
 *
 * `scroll` uses a CSS scroll-driven animation (`animation-timeline: view()`),
 * gated behind `@supports`. `load` is an ordinary keyframe animation. In both
 * cases a browser that does not support the feature, or a visitor who asks for
 * reduced motion, simply gets the content — it is never possible for this
 * component to leave anything permanently invisible, which is exactly what a
 * hydration-dependent reveal risks.
 *
 * It is a server component, so it adds nothing to the client bundle.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
  mode = "scroll",
}: RevealProps) {
  const style =
    mode === "load"
      ? ({ "--rise-delay": `${delay}ms` } as CSSProperties)
      : ({ "--reveal-shift": `${Math.min(delay / 12, 14)}%` } as CSSProperties);

  return (
    <Tag className={`${mode === "load" ? "rise-in" : "reveal"} ${className}`.trim()} style={style}>
      {children}
    </Tag>
  );
}
