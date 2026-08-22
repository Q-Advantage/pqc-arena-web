import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/chrome/PageShell";
import { AuditBand, Caveat, Section } from "@/components/product/kit";
import { TierBadge } from "@/components/data/TierBadge";
import { ARENA_CRITERIA, ARENA_TIERS, METHODOLOGY_VERSION } from "@/lib/data/arena-criteria";
import { MIN_ASSESSED_DIMENSIONS, TOTAL_DIMENSIONS } from "@/lib/data/arena-scale";
import { RATINGS_PENDING_NOTE } from "@/lib/flags";

/**
 * Pre-launch placeholder.
 *
 * A 404 here would read as a broken site rather than an unfinished one, and the
 * route is linked from the nav. So the page exists, says plainly that nothing
 * has been rated, and shows the scale a rating will eventually be expressed on —
 * which is public information and useful on its own.
 */

export const metadata: Metadata = {
  title: "Rankings",
  description:
    "PQC Arena's tier scale. No vendor has been rated yet — the criteria publish before any verdict.",
};

export const dynamic = "force-static";

export default function RankingsPage() {
  return (
    <PageShell variant="frame" className="min-w-0 space-y-9">
      <div className="flex flex-col gap-4">
        <div className="eyebrow">Rankings · methodology v{METHODOLOGY_VERSION}</div>
        <h1 className="max-w-[22ch] text-balance text-[clamp(30px,4vw,44px)] font-bold leading-[1.05] tracking-[-0.03em] text-fg">
          No vendor has been rated yet
        </h1>
        <p className="max-w-[68ch] text-[17px] font-medium leading-relaxed text-fg">
          The criteria are published first, deliberately. When there is enough evidence to justify a
          verdict, rated vendors appear here grouped by tier, each linking to the write-up and the
          sources behind its placement.
        </p>
      </div>

      <AuditBand
        cells={[
          { k: "Vendors rated", v: "0", tone: "warn" },
          { k: "Dimensions", v: String(ARENA_CRITERIA.length) },
          { k: "Tiers", v: String(ARENA_TIERS.length) },
          { k: "Tier threshold", v: `${MIN_ASSESSED_DIMENSIONS} of ${TOTAL_DIMENSIONS}` },
          { k: "Methodology", v: `v${METHODOLOGY_VERSION}` },
          { k: "Status", v: "Pre-launch", tone: "warn" },
        ]}
      />

      <Section
        eyebrow="The scale"
        title={`${ARENA_TIERS.length} tiers`}
        hint="Published now so the scale can be judged before anyone is placed on it."
      >
        <div className="space-y-2">
          {ARENA_TIERS.map((t) => (
            <div
              key={t.id}
              className={`flex flex-col gap-2 rounded border px-4 py-3.5 sm:flex-row sm:items-start sm:gap-4 ${
                t.rank === null
                  ? "border-dashed border-border bg-bg-surface/50"
                  : "border-border bg-bg-surface"
              }`}
            >
              <div className="shrink-0 sm:w-[132px]">
                <TierBadge tier={t.id} />
              </div>
              <p className="min-w-0 max-w-[82ch] text-[12.5px] leading-relaxed text-fg-muted">
                {t.summary}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Caveat label="Why there is nothing here yet">
        {RATINGS_PENDING_NOTE} A tier assembled from a handful of dimensions would be exactly the
        overconfident verdict this methodology exists to prevent —{" "}
        <strong className="font-bold text-fg">
          a rating requires at least {MIN_ASSESSED_DIMENSIONS} of the {TOTAL_DIMENSIONS} dimensions to
          carry a real assessment
        </strong>
        , and below that the honest output is no tier rather than a cautious one.
      </Caveat>

      <div className="flex flex-wrap gap-2 border-t border-border pt-5">
        <Link
          href="/criteria"
          className="inline-flex h-10 items-center rounded border border-accent bg-accent/10 px-4 text-[13.5px] font-bold text-fg transition-colors hover:bg-accent/20"
        >
          Read the criteria →
        </Link>
        <Link
          href="/methodology"
          className="inline-flex h-10 items-center rounded border border-border px-4 text-[13.5px] font-semibold text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
        >
          How a rating is made
        </Link>
      </div>
    </PageShell>
  );
}
