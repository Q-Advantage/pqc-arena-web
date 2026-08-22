import type { Config } from "tailwindcss";

/**
 * PQC Arena design tokens.
 *
 * PORTED FROM `q-advantage/web/tailwind.config.ts`. This is a fork, not a
 * shared package — see docs/adr/0001-ported-design-kit.md. Keeping Arena
 * visually a Q-Advantage product means changes to the origin's tokens have to
 * be applied here deliberately; they do not arrive on their own.
 *
 * Typography: DM Sans carries text AND numerals. Tabular figures come from
 * `font-variant-numeric` in globals.css, not from a second family. `serif` and
 * `mono` are aliased to the same face — inherited from the origin so ported
 * components keep painting correctly.
 *
 * Colour: light is the default (ADR 0005 in the origin repo); `[data-theme="dark"]`
 * is a separately designed palette, not an inversion. Gold is the brand accent
 * and is a SURFACE colour — accent-coloured text must use `accent-ink`, because
 * gold fails contrast as text on the light ground. Blue carries links and CTAs.
 * ok/warn/err stay strictly semantic so a warning never reads as brand.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "rgb(var(--color-bg) / <alpha-value>)",
          surface: "rgb(var(--color-bg-surface) / <alpha-value>)",
          card: "rgb(var(--color-bg-card) / <alpha-value>)",
          elevated: "rgb(var(--color-bg-elevated) / <alpha-value>)",
          inset: "rgb(var(--color-bg-inset) / <alpha-value>)",
        },
        fg: {
          DEFAULT: "rgb(var(--color-fg) / <alpha-value>)",
          muted: "rgb(var(--color-fg-muted) / <alpha-value>)",
          subtle: "rgb(var(--color-fg-subtle) / <alpha-value>)",
          faint: "rgb(var(--color-fg-faint) / <alpha-value>)",
        },
        // Single per-theme base colour, fixed alphas per weight. Tuned for the
        // light ground, where a 0.08 hairline is invisible.
        border: {
          DEFAULT: "rgb(var(--color-border) / 0.28)",
          strong: "rgb(var(--color-border) / 0.45)",
          subtle: "rgb(var(--color-border) / 0.16)",
        },
        accent: {
          DEFAULT: "rgb(var(--color-accent) / <alpha-value>)",
          ink: "rgb(var(--color-accent-ink) / <alpha-value>)",
          dim: "rgb(var(--color-accent-dim) / <alpha-value>)",
          soft: "rgb(var(--color-accent) / 0.16)",
          fg: "rgb(var(--color-accent-fg) / <alpha-value>)",
        },
        // Separate from the brand accent so "clickable" and "branded" never
        // collapse into one signal.
        link: "rgb(var(--color-link) / <alpha-value>)",
        status: {
          ok: "rgb(var(--color-status-ok) / <alpha-value>)",
          warn: "rgb(var(--color-status-warn) / <alpha-value>)",
          err: "rgb(var(--color-status-err) / <alpha-value>)",
        },
        // The tier ramp. Arena-specific, and the one place this config diverges
        // from the origin. The four evidence grades descend a single ramp;
        // Non-conformant is the only red; Unassessable takes no colour at all
        // because it is an absence of evidence, not a position on the scale.
        tier: {
          platinum: "rgb(var(--color-tier-platinum) / <alpha-value>)",
          gold: "rgb(var(--color-tier-gold) / <alpha-value>)",
          silver: "rgb(var(--color-tier-silver) / <alpha-value>)",
          bronze: "rgb(var(--color-tier-bronze) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        serif: ["var(--font-sans)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["var(--font-sans)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        code: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem", letterSpacing: "0.02em" }],
        xs: ["0.75rem", { lineHeight: "1.1rem" }],
        sm: ["0.8125rem", { lineHeight: "1.25rem" }],
        base: ["0.875rem", { lineHeight: "1.375rem" }],
        lg: ["1rem", { lineHeight: "1.5rem" }],
        xl: ["1.125rem", { lineHeight: "1.625rem" }],
        "2xl": ["1.375rem", { lineHeight: "1.75rem", letterSpacing: "-0.01em" }],
        "3xl": ["1.75rem", { lineHeight: "2.125rem", letterSpacing: "-0.015em" }],
        "4xl": ["2.25rem", { lineHeight: "2.625rem", letterSpacing: "-0.02em" }],
        "5xl": ["3rem", { lineHeight: "3.25rem", letterSpacing: "-0.025em" }],
      },
      letterSpacing: {
        tightest: "-0.03em",
        eyebrow: "0.1em",
      },
      borderRadius: {
        DEFAULT: "6px",
        sm: "3px",
        md: "8px",
        lg: "10px",
        xl: "14px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
