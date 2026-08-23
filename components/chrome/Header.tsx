"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { QAdvantageLink } from "./QAdvantageLink";
import { RATING_SURFACES, POLICY_SURFACES, type Surface } from "@/lib/nav";

/**
 * Arena's own chrome.
 *
 * This property has its own header rather than qadvantage.io's, deliberately:
 * clicking from the company site into the rating should feel like arriving
 * somewhere else, the same way ClusterMAX reads as a separate property from
 * SemiAnalysis. The back-link is the thread between them.
 *
 * Gated surfaces render as plain text with a "soon" marker — never as a link
 * to a route that will 404. See lib/nav.ts.
 */

const ITEMS: Surface[] = [...RATING_SURFACES, ...POLICY_SURFACES];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur">
      {/*
        Three-column grid on md+ with equal 1fr gutters, so the nav is centred
        against the page rather than against whatever space the logo and the
        actions happen to leave. Falls back to a scrolling flex row on narrow
        screens, where centring is meaningless and reachability is not.
      */}
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center gap-4 px-4 md:grid md:grid-cols-[1fr_auto_1fr] md:px-6">
        {/* Wordmark plus attribution. Arena is a Q-Advantage product on its own
            domain, so the parent has to be stated here — nothing else on the
            page tells a first-time visitor whose rating this is. */}
        <div className="flex shrink-0 flex-col justify-center md:justify-self-start">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="text-[23px] font-bold leading-none tracking-[-0.03em] text-fg">PQC</span>
            <span className="text-[23px] font-bold leading-none tracking-[-0.03em] text-accent-ink">
              Arena
              <sup className="ml-0.5 align-super text-[12px] font-bold tracking-normal">™</sup>
            </span>
          </Link>
          <span className="mt-1 hidden text-[10.5px] font-semibold leading-none text-fg-subtle sm:block">
            by{" "}
            <QAdvantageLink
              showArrow={false}
              className="underline decoration-border-strong underline-offset-2 transition-colors hover:text-fg"
            />
          </span>
        </div>

        <nav
          aria-label="Primary"
          className="min-w-0 flex-1 overflow-x-auto md:flex-none md:justify-self-center"
        >
          <ul className="flex items-center gap-1">
            {ITEMS.map((item) => {
              if (!item.href) {
                return (
                  <li key={item.name} className="shrink-0">
                    <span
                      className="inline-flex h-8 cursor-default items-center gap-1.5 rounded px-2.5 text-[13px] font-semibold text-fg-faint"
                      title={item.blurb}
                    >
                      {item.name}
                      <span className="text-2xs uppercase tracking-eyebrow">soon</span>
                    </span>
                  </li>
                );
              }

              // Longest-href-wins, so "/criteria/algorithm-correctness" marks
              // Criteria active without "/" also claiming it.
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

              return (
                <li key={item.name} className="shrink-0">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex h-8 items-center rounded px-2.5 text-[13px] font-semibold transition-colors ${
                      active
                        ? "bg-bg-inset text-fg"
                        : "text-fg-muted hover:bg-bg-inset hover:text-fg"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 md:justify-self-end">
          <QAdvantageLink className="hidden text-[12px] font-semibold text-fg-subtle underline decoration-border-strong underline-offset-4 transition-colors hover:text-fg sm:inline" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
