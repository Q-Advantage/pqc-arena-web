import {
  VENDOR_CATEGORIES,
  type ArenaCriterion,
  type CriterionReference,
  type CriterionRequirement,
} from "@/lib/data/arena-criteria";

/**
 * One dimension, as a collapsible panel.
 *
 * Built on native `<details>` rather than a JavaScript accordion, for three
 * reasons that all matter here: every requirement stays in the served HTML
 * whether open or closed, it works without JavaScript, and print CSS can force
 * every panel open — which is what keeps the printed artifact complete
 * regardless of what the reader had expanded on screen.
 *
 * On a dimension's own page it renders open and non-collapsible, since there is
 * only one and collapsing it would just hide the page's entire contents.
 *
 * Category scoping is expressed as `data-cat` attributes and applied in CSS
 * (see globals.css), so narrowing to one kind of vendor hides requirements
 * without ever removing them from the document.
 */

const ALL_CATEGORIES = VENDOR_CATEGORIES.map((c) => c.id).join(" ");

function categoryAttr(r: CriterionRequirement): string {
  return r.appliesTo ? r.appliesTo.join(" ") : ALL_CATEGORIES;
}

function VerificationTag({ v }: { v: CriterionReference["verification"] }) {
  const cls =
    v === "confirmed"
      ? "bg-status-ok/10 text-status-ok"
      : v === "search-corroborated"
        ? "bg-bg-inset text-fg-muted"
        : "bg-status-warn/10 text-status-warn";
  return <span className={`inline-block rounded px-1.5 py-0.5 text-[10px] font-bold ${cls}`}>{v}</span>;
}

function ReferenceList({ refs }: { refs: CriterionReference[] }) {
  return (
    <ul className="space-y-2">
      {refs.map((r) => (
        <li key={r.label + r.url} className="text-[11.5px] leading-relaxed text-fg-muted">
          <span className="inline-flex flex-wrap items-baseline gap-x-2">
            {r.url ? (
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-fg underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent-ink"
              >
                {r.label}
              </a>
            ) : (
              <span className="font-semibold text-fg">{r.label}</span>
            )}
            <VerificationTag v={r.verification} />
            {r.retrieved && <span className="num text-[10.5px] text-fg-subtle">{r.retrieved}</span>}
          </span>
          {r.note && <span className="mt-0.5 block text-[11px] text-fg-subtle">{r.note}</span>}
        </li>
      ))}
    </ul>
  );
}

export function CriterionSection({
  criterion,
  collapsible = true,
  showPermalink = true,
}: {
  criterion: ArenaCriterion;
  /** False on a dimension's own page, where there is nothing to collapse into. */
  collapsible?: boolean;
  showPermalink?: boolean;
}) {
  const { id, number, name, definition, requirements, dataSource, conformanceGate, references } =
    criterion;

  const head = (
    <div className="flex items-start gap-3">
      <span className="num mt-1 text-[13px] font-bold tabular-nums text-fg-faint">
        {String(number).padStart(2, "0")}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <h3 className="text-balance text-[17px] font-bold leading-tight tracking-[-0.02em] text-fg">
            {name}
          </h3>
          {conformanceGate && (
            <span className="inline-block rounded-full border border-status-err/40 bg-status-err/[0.07] px-2 py-0.5 text-[10px] font-bold uppercase tracking-eyebrow text-status-err">
              Conformance gate
            </span>
          )}
          <span className="num text-[11px] font-semibold text-fg-subtle">
            {requirements.length} requirements
          </span>
        </div>
        <p className="mt-1.5 max-w-[76ch] text-[13px] leading-relaxed text-fg-muted">{definition}</p>
      </div>
      {collapsible && (
        <span
          aria-hidden
          className="no-print mt-1.5 shrink-0 text-[11px] text-fg-subtle transition-transform group-open:rotate-180"
        >
          ▾
        </span>
      )}
    </div>
  );

  const body = (
    <div className="space-y-5 border-t border-border-subtle px-4 py-4">
        {conformanceGate && (
          <div className="rounded border border-l-[3px] border-border border-l-status-err bg-status-err/[0.05] px-4 py-3">
            <div className="mb-1 text-2xs font-bold uppercase tracking-eyebrow text-status-err">
              Conformance gate
            </div>
            <p className="max-w-[78ch] text-[12.5px] leading-relaxed text-fg-muted">
              {conformanceGate}
            </p>
          </div>
        )}

        <div>
          <div className="eyebrow mb-3">
            Requirements · {requirements.length}
          </div>
          <ul className="space-y-3">
            {requirements.map((r) => (
              <li
                key={r.id}
                id={`${id}--${r.id}`}
                data-cat={categoryAttr(r)}
                className="flex scroll-mt-20 gap-2.5"
              >
                <span aria-hidden className="mt-[3px] shrink-0 text-[11px] text-status-ok">
                  ✓
                </span>
                <div className="min-w-0 flex-1">
                  <p className="max-w-[84ch] text-[13px] leading-relaxed text-fg">{r.text}</p>

                  {r.appliesTo && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {r.appliesTo.map((a) => (
                        <span
                          key={a}
                          className="inline-block rounded bg-bg-inset px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-eyebrow text-fg-subtle"
                        >
                          {VENDOR_CATEGORIES.find((v) => v.id === a)?.label ?? a}
                        </span>
                      ))}
                    </div>
                  )}

                  {r.subPoints && (
                    <ul className="mt-2 space-y-1.5">
                      {r.subPoints.map((s) => (
                        <li key={s} className="flex gap-2">
                          <span aria-hidden className="mt-[6px] shrink-0 text-[9px] text-fg-faint">
                            ●
                          </span>
                          <p className="max-w-[78ch] text-[12px] leading-relaxed text-fg-muted">{s}</p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {r.references && r.references.length > 0 && (
                    <div className="mt-2">
                      <ReferenceList refs={r.references} />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-border-subtle pt-3.5">
          <span className="eyebrow">Evidence source</span>
          <span className="max-w-[78ch] text-[12px] leading-relaxed text-fg-muted">{dataSource}</span>
        </div>

        {references.length > 0 && (
          <div className="border-t border-border-subtle pt-3.5">
            <div className="eyebrow mb-2.5">References</div>
            <ReferenceList refs={references} />
          </div>
        )}

        {showPermalink && (
          <div className="no-print">
            <a
              href={`/criteria/${id}`}
              className="text-[11.5px] font-semibold text-link underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent-ink"
            >
              Permalink to dimension {number} →
            </a>
          </div>
        )}
      </div>
  );

  if (!collapsible) {
    return (
      <section id={id} className="overflow-hidden rounded border border-border bg-bg-surface">
        <div className="px-4 py-3.5">{head}</div>
        {body}
      </section>
    );
  }

  return (
    <details id={id} className="group overflow-hidden rounded border border-border bg-bg-surface">
      <summary className="cursor-pointer list-none px-4 py-3.5 transition-colors hover:bg-bg-inset">
        {head}
      </summary>
      {body}
    </details>
  );
}
