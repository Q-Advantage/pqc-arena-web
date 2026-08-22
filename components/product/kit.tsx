import type { ReactNode } from "react";

/**
 * The product design kit.
 *
 * PORTED FROM `q-advantage/web/components/product/kit.tsx` — see
 * docs/adr/0001-ported-design-kit.md. The treatment lives in one file so the
 * look is inherited by import rather than re-implemented and drifted from.
 *
 * Register is treatment C from the origin repo's ADR 0005: dense, shared
 * edges, tight radii, data-first.
 *
 * TRIMMED ON PORT. `LogBars`, `StackedBar` and `SuiteGrid` were left behind —
 * they plot measured benchmark series, and Arena has no measured series to
 * plot. Bringing them across would have shipped dead code that looked like a
 * promise the product does not keep. Port them if and when Track 2 lands.
 */

/* ------------------------------------------------------------------ header */

export function Section({
  eyebrow,
  title,
  hint,
  id,
  children,
}: {
  eyebrow: string;
  title: string;
  hint?: string;
  /** Anchor target, for deep links into a section. */
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id}>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h2 className="mt-1 text-balance text-[17px] font-bold tracking-[-0.02em] text-fg">
            {title}
          </h2>
        </div>
        {hint && <p className="max-w-[44ch] text-[12px] text-fg-muted">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

/* -------------------------------------------------------------- audit band */

export function AuditBand({ cells }: { cells: { k: string; v: string; tone?: "warn" | "link" }[] }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
      {cells.map((c) => (
        <div key={c.k} className="min-w-0 bg-bg-surface px-3.5 py-2.5">
          <div className="eyebrow">{c.k}</div>
          <div
            className={`num mt-1 truncate text-[13px] font-bold ${
              c.tone === "warn" ? "text-status-warn" : c.tone === "link" ? "text-link" : "text-fg"
            }`}
            title={c.v}
          >
            {c.v}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ tables */

/**
 * The table treatment, as bare class strings, so any table rendered by hand
 * cannot visually drift from `DataTable`.
 */
export const tableClass = {
  wrap: "overflow-hidden rounded border border-border",
  scroll: "overflow-x-auto",
  table: "w-full min-w-[560px] border-collapse",
  th: (i: number) =>
    `whitespace-nowrap bg-bg-inset px-3.5 py-2.5 text-2xs font-bold uppercase tracking-eyebrow text-fg-subtle ${
      i === 0 ? "text-left" : "text-right"
    }`,
  td: (i: number) =>
    `num whitespace-nowrap border-t border-border-subtle px-3.5 py-2.5 text-[13px] font-semibold ${
      i === 0 ? "text-left" : "text-right"
    }`,
  row: "hover:bg-bg-surface",
} as const;

export interface KitRow {
  key: string;
  /** Cell 0 renders left-aligned; the rest right-aligned, tabular. */
  cells: ReactNode[];
}

export function DataTable({ head, rows }: { head: string[]; rows: KitRow[] }) {
  return (
    <div className={tableClass.wrap}>
      <div className={tableClass.scroll}>
        <table className={tableClass.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={h} className={tableClass.th(i)}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className={tableClass.row}>
                {r.cells.map((c, i) => (
                  <td key={i} className={tableClass.td(i)}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** First-column cell: name over a quiet qualifier. */
export function RowName({ name, note, href }: { name: string; note?: string; href?: string }) {
  const body = (
    <>
      <span className="block text-[13.5px] font-bold tracking-[-0.01em] text-fg">{name}</span>
      {note && <span className="mt-px block text-[10.5px] font-semibold text-fg-subtle">{note}</span>}
    </>
  );

  if (!href) return <span className="block">{body}</span>;

  return (
    <a
      href={href}
      className="block transition-colors hover:text-accent-ink [&>span:first-child]:hover:text-accent-ink"
    >
      {body}
    </a>
  );
}

/* ------------------------------------------------------------- provenance */

export interface ProvenanceRow {
  label: string;
  /** "—" when the field was looked for and no qualifying value exists. */
  value: ReactNode;
  method?: ReactNode;
  asOf?: string | null;
  confidence?: string | null;
  source?: string | null;
  notes?: string | null;
}

/**
 * Per-field provenance: what the value is, where it came from, how it was
 * obtained, and as of when.
 *
 * This is what the sourcing standard actually cashes out to. A row with no
 * `source` renders as having no source. It never substitutes a plausible one.
 */
export function ProvenanceTable({ rows }: { rows: ProvenanceRow[] }) {
  if (rows.length === 0) return null;

  return (
    <div className="space-y-2.5">
      {rows.map((r) => (
        <div key={r.label} className="border-t border-border-subtle pt-2.5 first:border-t-0 first:pt-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-[12px] font-bold text-fg">{r.label}</span>
            <span className="num text-[12.5px] font-bold text-fg">{r.value}</span>
            {r.method && <span className="text-[11px] text-fg-muted">{r.method}</span>}
            {r.asOf && <span className="num text-[11px] text-fg-subtle">as of {r.asOf}</span>}
            {r.confidence && <Tag>{r.confidence.replace(/_/g, " ")}</Tag>}
            {r.source ? (
              <a
                href={r.source}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-semibold text-fg-muted underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent-ink"
              >
                source ↗
              </a>
            ) : (
              <span className="text-[11px] font-semibold text-fg-subtle">no qualifying source</span>
            )}
          </div>
          {r.notes && (
            <p className="mt-1 max-w-[80ch] text-[11.5px] leading-relaxed text-fg-muted">{r.notes}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded bg-bg-inset px-1.5 py-0.5 text-[10px] font-bold text-fg-muted">
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------- misc */

/** A standing caveat. Used where a claim is soft and shouldn't be quoted bare. */
export function Caveat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded border border-l-[3px] border-border border-l-accent bg-accent/10 px-4 py-3 text-[12.5px] leading-relaxed text-fg-muted">
      <span className="mb-1 block text-2xs font-bold uppercase tracking-eyebrow text-status-warn">
        {label}
      </span>
      {children}
    </div>
  );
}

export function ExportRow({ items }: { items: { label: string; href: string; primary?: boolean }[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((i) => (
        <a
          key={i.label}
          href={i.href}
          className={`inline-flex h-[34px] items-center gap-1.5 rounded-md border px-3.5 text-[12.5px] font-bold transition-colors ${
            i.primary
              ? "border-fg bg-fg text-bg"
              : "border-border bg-bg-surface text-fg hover:border-fg-subtle"
          }`}
        >
          {i.label}
        </a>
      ))}
    </div>
  );
}
