import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/chrome/PageShell";
import { AuditBand, Caveat, Section } from "@/components/product/kit";
import { CriterionSection } from "@/components/criteria/CriterionSection";
import { CriteriaActions } from "@/components/criteria/CriteriaActions";
import { criteriaMarkdown } from "@/lib/criteria-markdown";
import {
  ARENA_CRITERIA,
  METHODOLOGY_VERSION,
  VENDOR_CATEGORIES,
  appliesToCategory,
  getCriterion,
} from "@/lib/data/arena-criteria";

/**
 * One dimension, on its own page.
 *
 * These exist so a finding can cite the exact bar it was judged against. A
 * review that says "trails on Transparency" is only checkable if the reader
 * can reach Transparency's requirements in one click, from a URL that does not
 * move.
 */

export const dynamic = "force-static";

export { criteriaStaticParams as generateStaticParams } from "@/lib/routes";

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const c = getCriterion(params.id);
  if (!c) return { title: "Not found" };
  return {
    title: `${c.name} — dimension ${c.number}`,
    description: c.definition,
  };
}

export default function CriterionPage({ params }: { params: { id: string } }) {
  const criterion = getCriterion(params.id);
  if (!criterion) notFound();

  const index = ARENA_CRITERIA.findIndex((c) => c.id === criterion.id);
  const prev = index > 0 ? ARENA_CRITERIA[index - 1] : null;
  const next = index < ARENA_CRITERIA.length - 1 ? ARENA_CRITERIA[index + 1] : null;

  const scoped = VENDOR_CATEGORIES.filter((v) =>
    criterion.requirements.some((r) => appliesToCategory(r, v.id)),
  );

  return (
    <PageShell variant="frame" className="min-w-0 space-y-9">
      <nav aria-label="Breadcrumb" className="text-[12px] text-fg-subtle">
        <Link href="/" className="transition-colors hover:text-fg">
          PQC Arena
        </Link>
        <span className="px-1.5">/</span>
        <Link href="/criteria" className="transition-colors hover:text-fg">
          Criteria
        </Link>
        <span className="px-1.5">/</span>
        <span className="text-fg-muted">Dimension {criterion.number}</span>
      </nav>

      <div className="flex flex-col gap-4">
        <div className="eyebrow">
          Dimension {criterion.number} of {ARENA_CRITERIA.length} · methodology v{METHODOLOGY_VERSION}
        </div>
        <h1 className="max-w-[24ch] text-balance text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.08] tracking-[-0.03em] text-fg">
          {criterion.name}
        </h1>
        <p className="max-w-[68ch] text-[16px] font-medium leading-relaxed text-fg">
          {criterion.definition}
        </p>
      </div>

      <AuditBand
        cells={[
          { k: "Dimension", v: `${criterion.number} of ${ARENA_CRITERIA.length}` },
          { k: "Requirements", v: String(criterion.requirements.length) },
          {
            k: "Conformance gate",
            v: criterion.conformanceGate ? "Yes" : "No",
            tone: criterion.conformanceGate ? "warn" : undefined,
          },
          { k: "Applies to", v: scoped.length === VENDOR_CATEGORIES.length ? "All categories" : scoped.map((s) => s.label).join(" · ") },
          { k: "References", v: String(criterion.references.length) },
          { k: "Methodology", v: `v${METHODOLOGY_VERSION}` },
        ]}
      />

      <Section
        eyebrow="In full"
        title="Requirements, evidence source, and references"
        hint="This page is the citable form of this dimension — a finding elsewhere can link straight to the bar it was judged against."
      >
        <CriterionSection criterion={criterion} collapsible={false} showPermalink={false} />
      </Section>

      {criterion.requirements.some((r) => r.appliesTo) && (
        <Caveat label="Scoping applies on this dimension">
          Some requirements here apply only to certain kinds of vendor. A requirement that is out of
          scope for a vendor is <strong className="font-bold text-fg">not assessed</strong> for that
          vendor — it is never scored as a failure, and never counted in the denominator.
        </Caveat>
      )}

      <nav className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 text-[12.5px]">
        {prev ? (
          <Link
            href={`/criteria/${prev.id}`}
            className="font-semibold text-fg-muted transition-colors hover:text-fg"
          >
            ← {prev.number}. {prev.name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/criteria/${next.id}`}
            className="text-right font-semibold text-fg-muted transition-colors hover:text-fg"
          >
            {next.number}. {next.name} →
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <div className="border-t border-border pt-5">
        <div className="eyebrow mb-2.5">Take the whole bar</div>
        <CriteriaActions markdown={criteriaMarkdown()} />
      </div>
    </PageShell>
  );
}
