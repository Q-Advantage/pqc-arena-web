"use client";

import { useEffect, useState } from "react";

/**
 * Light/dark toggle.
 *
 * PORTED IN SPIRIT FROM `q-advantage/web/components/chrome/ThemeToggle.tsx`,
 * and it deliberately shares the `qadv-theme` storage key: a visitor crossing
 * between qadvantage.io and this property keeps their choice rather than
 * having each site argue about it.
 *
 * Light is the default and carries no attribute — it is the bare :root
 * palette. Only "dark" is ever written to the DOM.
 */
const STORAGE_KEY = "qadv-theme";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Read the real state on mount rather than during render: the inline script
  // in layout.tsx has already applied the attribute, and reading it during
  // render would produce a hydration mismatch.
  useEffect(() => {
    setDark(document.documentElement.getAttribute("data-theme") === "dark");
    setMounted(true);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    try {
      if (next) {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem(STORAGE_KEY, "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem(STORAGE_KEY, "light");
      }
    } catch {
      /* storage unavailable — the attribute still applies for this session */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={mounted ? `Switch to ${dark ? "light" : "dark"} theme` : "Switch theme"}
      className="inline-flex h-8 w-8 items-center justify-center rounded border border-border text-fg-muted transition-colors hover:border-fg-subtle hover:text-fg"
    >
      <span aria-hidden className="text-[13px] leading-none">
        {mounted && dark ? "☀" : "☾"}
      </span>
    </button>
  );
}
