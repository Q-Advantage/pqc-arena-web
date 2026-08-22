import type { ReactNode } from "react";

/**
 * The container every page's content sits in.
 *
 * PORTED FROM `q-advantage/web/components/chrome/PageShell.tsx` — see
 * docs/adr/0001-ported-design-kit.md.
 *
 * Two variants, matching the origin repo's ADR 0005:
 *
 * - `frame` — one continuous framed grid, tight radii, dense. The instrument
 *   surfaces: the criteria, the rankings.
 * - `panel` — a floating rounded panel. The editorial surfaces: the policy and
 *   methodology pages, and the vendor write-ups, which are prose and should
 *   read as prose.
 */

type Variant = "panel" | "frame";
type Width = "wide" | "narrow";

const MAX_WIDTH: Record<Width, string> = {
  wide: "max-w-[1200px]",
  narrow: "max-w-[880px]",
};

export function PageShell({
  variant = "panel",
  width = "wide",
  className = "",
  children,
}: {
  variant?: Variant;
  width?: Width;
  /** Extra classes for the inner container — usually spacing between sections. */
  className?: string;
  children: ReactNode;
}) {
  const box =
    variant === "frame"
      ? "overflow-hidden rounded border border-border bg-bg-card p-5 md:p-7"
      : "rounded-2xl border border-border bg-bg-card/55 p-6 md:p-8";

  return (
    <main className="w-full flex-1 pb-10 pt-5">
      <div className={`mx-auto w-full px-4 md:px-6 ${MAX_WIDTH[width]}`}>
        <div className={`${box} ${className}`}>{children}</div>
      </div>
    </main>
  );
}
