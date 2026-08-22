import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/chrome/PageShell";
import { AuditBand, Caveat, Section } from "@/components/product/kit";
import { TierBadge } from "@/components/data/TierBadge";
import {
  ARENA_CRITERIA,
  ARENA_TIERS,
  METHODOLOGY_VERSION,
  VENDOR_CATEGORIES,
  requirementCount,
} from "@/lib/data/arena-criteria";
import { MIN_ASSESSED_DIMENSIONS, TOTAL_DIMENSIONS } from "@/lib/data/arena-scale";
import { RATINGS_LIVE } from "@/lib/flags";

export const metadata: Metadata = {
  title: "The post-quantum vendor rating",
  description:
    "PQC Arena rates post-quantum cryptography vendors on ten dimensions of cryptographic substance. Criteria published first, verdicts second.",
};

export const dynamic = "force-static";

const TRACKS = [
  {
    n: 1,
    name: "Public claims audit",
    dependency: "No cooperation needed",
    body: "Read what the vendor publishes — documentation, case studies, whitepapers — and score what is and is not substantiated. This is the primary track, and it runs whether or not a vendor ever replies.",
  },
  {
    n: 2,
    name: "Independent testing",
    dependency: "Needs a public surface",
    body: "Where an implementation has a public SDK, library or endpoint, run it through Q-Shield directly. This is what turns correctness and performance from claims into measurements taken on named hardware, at a stated iteration count, traceable to a run you can inspect.",
  },
  {
    n: 3,
    name: "Certification-registry checks",
    dependency: "No cooperation needed",
    body: "Read the public registries — module validation lists, root-program inclusion — and record what was actually validated, at what scope, rather than what is marketed.",
  },
  {
    n: 4,
    name: "Vendor cooperation",
    dependency: "Optional, never required",
    body: "Vendors are invited to provide deeper access, and get advance notice of the criteria and a pre-publication correction window. No fee is charged and none is accepted. A vendor that declines is still rated on tracks 1–3.",
  },
];

export default function OverviewPage() {
  return (
    <PageShell variant="frame" className="min-w-0 space-y-10">
      {/* ------------------------------------------------------------ hero */}
      <div className="flex flex-col gap-4">
        <div className="eyebrow">A Q-Advantage rating · methodology v{METHODOLOGY_VERSION}</div>
        <h1 className="max-w-[20ch] text-balance text-[clamp(32px,4.4vw,50px)] font-bold leading-[1.04] tracking-[-0.03em] text-fg">
          The post-quantum vendor rating
        </h1>
        <p className="max-w-[66ch] text-[17px] font-medium leading-relaxed text-fg">
          Post-quantum vendors are selling into procurement reviews on the strength of their own
          marketing. PQC Arena rates them on {ARENA_CRITERIA.length} dimensions of cryptographic
          substance — whether the cryptography is correct, fast, integrated, agile, and honestly
          represented — so &ldquo;why this vendor over that one&rdquo; has an answer that survives an
          audit.
        </p>

        <div className="grid gap-4 border-t border-border pt-5 sm:grid-cols-3">
          {[
            {
              k: "Who it's for",
              v: "CISOs and procurement teams choosing between post-quantum suppliers, and the suppliers who want a claim they can substantiate.",
            },
            {
              k: "The problem",
              v: "The governance layer these vendors sell into has said publicly that performance differences are significant and under-tested. Most vendor material contains no performance numbers at all.",
            },
            {
              k: "What it is",
              v: "A relative, editorial rating against criteria published in advance, with every finding cited to a source you can open yourself.",
            },
          ].map((c) => (
            <div key={c.k} className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-eyebrow text-fg-subtle">{c.k}</div>
              <p className="mt-1 text-[13px] leading-relaxed text-fg-muted">{c.v}</p>
            </div>
          ))}
        </div>
      </div>

      <AuditBand
        cells={[
          { k: "Dimensions", v: String(ARENA_CRITERIA.length) },
          { k: "Requirements", v: String(requirementCount()) },
          { k: "Tiers", v: String(ARENA_TIERS.length) },
          { k: "Vendor categories", v: String(VENDOR_CATEGORIES.length) },
          { k: "Tier threshold", v: `${MIN_ASSESSED_DIMENSIONS} of ${TOTAL_DIMENSIONS}` },
          {
            k: "Ratings published",
            v: RATINGS_LIVE ? "Live" : "None yet",
            tone: RATINGS_LIVE ? undefined : "warn",
          },
        ]}
      />

      {/* --------------------------------------------------------- status */}
      <section className="rounded border border-border-strong bg-bg-inset px-6 py-6">
        <div className="eyebrow">Current state, stated plainly</div>
        <h2 className="mt-2 max-w-[30ch] text-balance text-[clamp(20px,2.4vw,27px)] font-bold leading-[1.15] tracking-[-0.02em] text-fg">
          The criteria are published. No vendor has been rated.
        </h2>
        <p className="mt-3 max-w-[70ch] text-[14px] leading-relaxed text-fg-muted">
          That is the intended order, not a delay. Criteria published before any verdict are what make
          a rating a procurement reference rather than an attack, and they give every vendor notice of
          the bar before it is applied. The assessment work is under way; a tier appears when there is
          enough evidence to justify one and not before.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            href="/criteria"
            className="inline-flex h-10 items-center rounded border border-accent bg-accent/10 px-4 text-[13.5px] font-bold text-fg transition-colors hover:bg-accent/20"
          >
            Read the {ARENA_CRITERIA.length} criteria →
          </Link>
          <Link
            href="/methodology"
            className="inline-flex h-10 items-center rounded border border-border px-4 text-[13.5px] font-semibold text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
          >
            How a rating is made
          </Link>
          <Link
            href="/policy"
            className="inline-flex h-10 items-center px-1 text-[13.5px] font-semibold text-fg-muted underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent-ink"
          >
            Conflicts and disclosure
          </Link>
        </div>
      </section>

      {/* ---------------------------------------------------------- tiers */}
      <Section
        eyebrow="The scale"
        title={`${ARENA_TIERS.length} tiers`}
        hint="Ratings are relative, not points-weighted — a vendor is compared against its peer set rather than scored out of a total."
      >
        <div className="space-y-2">
          {ARENA_TIERS.map((t) => (
            <div
              key={t.id}
              className={`flex flex-col gap-2 rounded border px-4 py-3.5 sm:flex-row sm:items-start sm:gap-4 ${
                t.rank === null ? "border-dashed border-border bg-bg-surface/50" : "border-border bg-bg-surface"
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

      <Caveat label="Unavailable is not the bottom of the scale">
        A vendor in Unavailable has not been found wanting — it has not been assessable. There was not
        enough public signal to rate it and no cooperation was offered. It is rendered outside the
        ramp deliberately, and it is never sorted below Bronze.{" "}
        <strong className="font-bold text-fg">
          In a market this young, expect that tier to be populated rather than empty.
        </strong>
      </Caveat>

      {/* --------------------------------------------------------- tracks */}
      <Section
        eyebrow="How the evidence is gathered"
        title="Four evidence tracks. The first three need nothing from the vendor."
        hint="Cooperation is an upgrade to the evidence, never a condition of being rated fairly. A vendor that never replies is still assessed."
      >
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded border border-border bg-border md:grid-cols-2">
          {TRACKS.map((t) => (
            <div key={t.n} className="min-w-0 bg-bg-surface px-4 py-3.5">
              <div className="flex flex-wrap items-baseline gap-x-2.5">
                <span className="num text-[13.5px] font-bold text-fg">
                  {t.n}. {t.name}
                </span>
                <span className="inline-block rounded bg-bg-inset px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-eyebrow text-fg-subtle">
                  {t.dependency}
                </span>
              </div>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-fg-muted">{t.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* --------------------------------------------------- what it is not */}
      <Section eyebrow="Boundaries" title="What PQC Arena is not">
        <div className="space-y-2.5">
          {[
            {
              k: "Not a benchmark of algorithms",
              v: "That is Q-Shield, which measures the standardised algorithms themselves on real hardware every day. Arena rates the companies that implement them.",
            },
            {
              k: "Not a measure of deployers",
              v: "The PQC Readiness Index observes how institutions have configured themselves. Arena compares suppliers a buyer must choose between. Rating a deployer and rating a supplier are different acts and are kept apart.",
            },
            {
              k: "Not a computed score",
              v: "There is no 1–100 figure and no weighted formula. Several dimensions are irreducibly qualitative, and a number would give them a precision they do not have. The defensibility rests on published criteria, per-claim citation, right of reply, and the conformance gates.",
            },
            {
              k: "Not for sale",
              v: "No vendor pays for placement, for a tier, or for the timing of one. A rated party may buy data and reports like anyone else, and if it does, that fact is printed on its own rating.",
            },
          ].map((c) => (
            <div key={c.k} className="rounded border border-border bg-bg-surface px-4 py-3.5">
              <div className="text-[13px] font-bold text-fg">{c.k}</div>
              <p className="mt-1 max-w-[82ch] text-[12.5px] leading-relaxed text-fg-muted">{c.v}</p>
            </div>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
