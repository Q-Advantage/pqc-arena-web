import type { ArenaTierId } from "@/lib/data/arena-criteria";
import type { AssessmentStanding } from "@/lib/data/arena-scale";

/**
 * Tier and standing chips. Server components — no interactivity.
 *
 * Colour carries meaning here, so it is deliberately not a rainbow: the four
 * rated tiers descend through a single ramp, Underperform is the only
 * red, and Unavailable is visually *outside* the scale (dashed, dim) because
 * it is an absence of evidence rather than a low position on it. Sorting or
 * colouring Unavailable as "below Bronze" would misstate what it means.
 *
 * Every colour resolves through a `--color-tier-*` token defined for both
 * themes, each clearing 4.5:1 against its own ground.
 */

const TIER_CLASS: Record<ArenaTierId, string> = {
  platinum: "text-tier-platinum border-tier-platinum/40 bg-tier-platinum/[0.08]",
  gold: "text-tier-gold border-tier-gold/40 bg-tier-gold/[0.08]",
  silver: "text-tier-silver border-tier-silver/40 bg-tier-silver/[0.07]",
  bronze: "text-tier-bronze border-tier-bronze/40 bg-tier-bronze/[0.07]",
  underperform: "text-status-err border-status-err/40 bg-status-err/[0.07]",
  unavailable: "text-fg-subtle border-border border-dashed",
};

const TIER_LABEL: Record<ArenaTierId, string> = {
  platinum: "Platinum",
  gold: "Gold",
  silver: "Silver",
  bronze: "Bronze",
  underperform: "Underperform",
  unavailable: "Unavailable",
};

const CHIP = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-2xs font-bold uppercase tracking-eyebrow";

export function TierBadge({ tier, className = "" }: { tier: ArenaTierId; className?: string }) {
  return <span className={`${CHIP} ${TIER_CLASS[tier]} ${className}`}>{TIER_LABEL[tier]}</span>;
}

/**
 * The "we have not rated this" state. Distinct from Unavailable, which is a
 * published finding that a vendor could not be assessed. This one means the
 * assessment simply has not been done yet — three different states (not
 * assessed / unavailable / graded) that must never collapse into each other.
 */
export function NotAssessedBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`${CHIP} border-dashed border-border text-fg-subtle ${className}`}>
      Not assessed
    </span>
  );
}

const STANDING_CLASS: Record<AssessmentStanding, string> = {
  leads: "text-status-ok border-status-ok/40 bg-status-ok/[0.07]",
  adequate: "text-fg-muted border-border bg-bg-inset",
  trails: "text-status-warn border-status-warn/40 bg-status-warn/[0.07]",
  "non-conformant": "text-status-err border-status-err/45 bg-status-err/[0.08]",
  "not-assessed": "text-fg-subtle border-border border-dashed",
};

const STANDING_TEXT: Record<AssessmentStanding, string> = {
  leads: "Leads",
  adequate: "Adequate",
  trails: "Trails",
  "non-conformant": "Conformance failure",
  "not-assessed": "Not assessed",
};

/** Relative standing on a single dimension. */
export function StandingBadge({
  standing,
  className = "",
}: {
  standing: AssessmentStanding;
  className?: string;
}) {
  return (
    <span className={`${CHIP} ${STANDING_CLASS[standing]} ${className}`}>
      {STANDING_TEXT[standing]}
    </span>
  );
}
