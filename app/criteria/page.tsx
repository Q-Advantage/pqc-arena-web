import type { Metadata } from "next";
import { PageShell } from "@/components/chrome/PageShell";
import { AuditBand, Caveat, DataTable, RowName, Section } from "@/components/product/kit";
import { CriterionSection } from "@/components/criteria/CriterionSection";
import { CategoryScope } from "@/components/criteria/CategoryScope";
import { CriteriaActions } from "@/components/criteria/CriteriaActions";
import { criteriaMarkdown } from "@/lib/criteria-markdown";
import {
  ARENA_CRITERIA,
  METHODOLOGY_VERSION,
  VENDOR_CATEGORIES,
  conformanceGates,
  countsMatrix,
  requirementCount,
  requirementCountFor,
  type VendorCategory,
} from "@/lib/data/arena-criteria";

export const metadata: Metadata = {
  title: "Evaluation criteria",
  description:
    "The ten dimensions PQC Arena rates post-quantum vendors on, itemized and cited. Published before any vendor is rated.",
};

export const dynamic = "force-static";

export default function CriteriaPage() {
  const matrix = countsMatrix();
  const gates = conformanceGates();
  const markdown = criteriaMarkdown();

  const byCategory = {} as Record<VendorCategory, number>;
  for (const c of VENDOR_CATEGORIES) byCategory[c.id] = requirementCountFor(c.id);

  return (
    <PageShell variant="frame" className="min-w-0 space-y-10">
      {/* ------------------------------------------------------------ hero */}
      <div className="flex flex-col gap-4">
        <div className="eyebrow">The standard · methodology v{METHODOLOGY_VERSION}</div>
        <h1 className="max-w-[22ch] text-balance text-[clamp(30px,4vw,44px)] font-bold leading-[1.05] tracking-[-0.03em] text-fg">
          Evaluation criteria
        </h1>
        <p className="max-w-[68ch] text-[17px] font-medium leading-relaxed text-fg">
          PQC Arena rates post-quantum vendors across {ARENA_CRITERIA.length} dimensions of
          cryptographic substance — whether the cryptography is correct, fast, integrated, agile, and
          honestly represented. This is the whole standard, in full, before anyone is measured
          against it.
        </p>

        <CriteriaActions markdown={markdown} />
      </div>

      <AuditBand
        cells={[
          { k: "Dimensions", v: String(ARENA_CRITERIA.length) },
          { k: "Requirements", v: String(requirementCount()) },
          { k: "Conformance gates", v: String(gates.length), tone: "warn" },
          { k: "Vendor categories", v: String(VENDOR_CATEGORIES.length) },
          { k: "Methodology", v: `v${METHODOLOGY_VERSION}` },
          { k: "Ratings published", v: "None yet" },
        ]}
      />

      {/* ------------------------------------------------- the ten dimensions */}
      <CategoryScope
        counts={{ total: requirementCount(), byCategory }}
        dimensions={ARENA_CRITERIA.length}
      >
        <div className="space-y-2.5">
          {ARENA_CRITERIA.map((c) => (
            <CriterionSection key={c.id} criterion={c} />
          ))}
        </div>
      </CategoryScope>

      {/* ----------------------------------------------------- scoping matrix */}
      <Section
        eyebrow="Scoping"
        title="Requirements by dimension and vendor category"
        hint="The scoping is itself a claim: it says which requirements each kind of vendor is held to, so a vendor can check it was applied consistently."
      >
        <DataTable
          head={["Dimension", ...VENDOR_CATEGORIES.map((c) => c.label), "Total"]}
          rows={[
            ...matrix.map((m) => ({
              key: m.criterion.id,
              cells: [
                <RowName
                  key="n"
                  name={`${m.criterion.number}. ${m.criterion.name}`}
                  note={m.criterion.conformanceGate ? "conformance gate" : undefined}
                  href={`/criteria/${m.criterion.id}`}
                />,
                ...VENDOR_CATEGORIES.map((c) => m.byCategory[c.id]),
                m.total,
              ],
            })),
            {
              key: "__total",
              cells: [
                <RowName key="n" name="All dimensions" />,
                ...VENDOR_CATEGORIES.map((c) => byCategory[c.id]),
                requirementCount(),
              ],
            },
          ]}
        />
      </Section>

      {/* ---------------------------------------------------------- the gates */}
      <Section
        eyebrow="Overrides"
        title="Conformance gates"
        hint="Failing one of these lands a vendor in Underperform regardless of how it does everywhere else."
      >
        <div className="space-y-2.5">
          {gates.map((g) => (
            <div key={g.id} className="rounded border border-border bg-bg-surface px-4 py-3.5">
              <a
                href={`/criteria/${g.id}`}
                className="text-[13.5px] font-bold text-fg transition-colors hover:text-accent-ink"
              >
                {g.number}. {g.name}
              </a>
              <p className="mt-1.5 max-w-[80ch] text-[12.5px] leading-relaxed text-fg-muted">
                {g.conformanceGate}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* --------------------------------------------------------- categories */}
      <Section
        eyebrow="Scope"
        title="What kind of vendor Arena rates"
        hint="Systems integrators and advisory practices are deliberately absent — they sell labour rather than implementations, and rating them on cryptographic substance would be a category error."
      >
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded border border-border bg-border md:grid-cols-2">
          {VENDOR_CATEGORIES.map((c) => (
            <div key={c.id} className="min-w-0 bg-bg-surface px-4 py-3.5">
              <div className="text-[13.5px] font-bold tracking-[-0.01em] text-fg">{c.label}</div>
              <p className="mt-1 text-[12px] leading-relaxed text-fg-muted">{c.blurb}</p>
              <div className="num mt-2 text-[12px] font-bold text-fg-subtle">
                {byCategory[c.id]} requirements in scope
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Caveat label="How to read a citation">
        Every reference carries how well it was actually checked.{" "}
        <strong className="font-bold text-fg">Confirmed</strong> means the primary source text was read
        directly. <strong className="font-bold text-fg">Search-corroborated</strong> means it was
        consistent across sources but the primary was not read.{" "}
        <strong className="font-bold text-fg">Unverified</strong> means it is named as a lead and has
        not been checked — treat it as a pointer, never as a citation. A reference is never upgraded
        without someone reading the source.
      </Caveat>
    </PageShell>
  );
}
