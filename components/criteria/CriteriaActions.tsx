"use client";

import { useState } from "react";

/**
 * The outreach affordances: take the criteria away, or print them.
 *
 * The markdown is generated on the server from the same source the page
 * renders (lib/criteria-markdown.ts) and handed in whole, so what a vendor
 * copies is what a vendor is held to. Nothing is assembled from the DOM.
 */

const BTN =
  "inline-flex h-[34px] items-center gap-1.5 rounded-md border border-border bg-bg-surface px-3.5 text-[12.5px] font-bold text-fg transition-colors hover:border-fg-subtle";

export function CriteriaActions({ markdown }: { markdown: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(markdown);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  }

  return (
    <div className="no-print flex flex-wrap items-center gap-2">
      <button type="button" onClick={copy} className={BTN}>
        {state === "copied" ? "Copied ✓" : state === "failed" ? "Copy failed" : "Copy as Markdown"}
      </button>

      <a
        href={`data:text/markdown;charset=utf-8,${encodeURIComponent(markdown)}`}
        download="pqc-arena-criteria.md"
        className={BTN}
      >
        Download .md
      </a>

      <button type="button" onClick={() => window.print()} className={BTN}>
        Print
      </button>

      {state === "failed" && (
        <span className="text-[11.5px] text-fg-muted">
          Clipboard access was refused — use Download instead.
        </span>
      )}
    </div>
  );
}
