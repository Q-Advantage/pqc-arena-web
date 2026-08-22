"use client";

import { useState, type ReactNode } from "react";
import { VENDOR_CATEGORIES, type VendorCategory } from "@/lib/data/arena-criteria";

/**
 * Narrows the specification to one kind of vendor.
 *
 * This is the only control on the criteria page, and it earns its place because
 * scoping is substantive rather than convenience: an HSM vendor genuinely is
 * not held to a requirement about language bindings, and showing them one would
 * misstate the bar. Searching and collapsing were removed — the document is a
 * single page and the browser already has a find function.
 *
 * The filtering itself is CSS keyed on `data-cat-filter` (see globals.css).
 * This component sets the attribute and reports the counts; it never removes a
 * requirement from the document, so the full bar is always in the served HTML
 * and always reachable by clearing the scope.
 */

export interface ScopeCounts {
  total: number;
  byCategory: Record<VendorCategory, number>;
}

const BTN =
  "h-8 rounded border px-2.5 text-[12.5px] font-semibold transition-colors";

export function CategoryScope({
  counts,
  dimensions,
  children,
}: {
  counts: ScopeCounts;
  dimensions: number;
  children: ReactNode;
}) {
  const [category, setCategory] = useState<VendorCategory | "all">("all");

  const shown = category === "all" ? counts.total : counts.byCategory[category];
  const active = VENDOR_CATEGORIES.find((c) => c.id === category);

  return (
    <div>
      <div className="no-print mb-6 flex flex-col gap-3 rounded border border-border bg-bg-surface px-4 py-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow mr-1">Scope to</span>
          <button
            type="button"
            onClick={() => setCategory("all")}
            aria-pressed={category === "all"}
            className={`${BTN} ${
              category === "all"
                ? "border-fg-subtle bg-bg-inset text-fg"
                : "border-border bg-bg-card text-fg-muted hover:border-fg-subtle hover:text-fg"
            }`}
          >
            All vendors
          </button>
          {VENDOR_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              aria-pressed={category === c.id}
              title={c.blurb}
              className={`${BTN} ${
                category === c.id
                  ? "border-fg-subtle bg-bg-inset text-fg"
                  : "border-border bg-bg-card text-fg-muted hover:border-fg-subtle hover:text-fg"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <p className="num text-[12px] text-fg-muted">
          <strong className="font-bold text-fg">{shown}</strong> requirements across {dimensions}{" "}
          dimensions
          {active && (
            <>
              {" "}
              &middot; {active.blurb}
            </>
          )}
        </p>
      </div>

      <div data-cat-filter={category}>{children}</div>
    </div>
  );
}
