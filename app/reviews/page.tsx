import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/chrome/PageShell";
import { Caveat, Section } from "@/components/product/kit";
import { METHODOLOGY_VERSION } from "@/lib/data/arena-criteria";
import { RATINGS_PENDING_NOTE } from "@/lib/flags";

/**
 * Pre-launch placeholder. See app/rankings/page.tsx for the reasoning.
 *
 * This one describes what a review will contain, because that is a commitment
 * worth making in public before the first one is written — it is harder to
 * quietly drop a section you have already told people to expect.
 */

export const metadata: Metadata = {
  title: "Vendor reviews",
  description:
    "What a PQC Arena vendor review contains. No review has been published yet — the criteria publish before any verdict.",
};

export const dynamic = "force-static";

const CONTENTS = [
  {
    k: "A finding per dimension",
    v: "All ten, including the ones not assessed. Omitting a dimension would let a partial review read as a complete one.",
  },
  {
    k: "A source behind every claim",
    v: "Each finding carries the document it rests on and the date it was retrieved, so a reader can check it rather than take it on trust.",
  },
  {
    k: "Limitations, on every review",
    v: "Including a favourable one. A review that lists no limitations has not been checked hard enough.",
  },
  {
    k: "A commercial-relationship line",
    v: "Stated per vendor, on that vendor's own page — never a general assurance standing in for one.",
  },
  {
    k: "A named byline and a date",
    v: "Reviews are written by a person who takes responsibility for them, under a stated methodology version.",
  },
  {
    k: "Any dispute we accept",
    v: "Published alongside the finding it concerns rather than resolved quietly.",
  },
];

export default function ReviewsPage() {
  return (
    <PageShell variant="frame" className="min-w-0 space-y-9">
      <div className="flex flex-col gap-4">
        <div className="eyebrow">Reviews · methodology v{METHODOLOGY_VERSION}</div>
        <h1 className="max-w-[22ch] text-balance text-[clamp(30px,4vw,44px)] font-bold leading-[1.05] tracking-[-0.03em] text-fg">
          No reviews published yet
        </h1>
        <p className="max-w-[68ch] text-[17px] font-medium leading-relaxed text-fg">
          When a vendor is assessed, its write-up appears here: what was examined, what was found,
          what was not assessed, and the source behind every claim.
        </p>
      </div>

      <Section
        eyebrow="The commitment"
        title="What every review will contain"
        hint="Published in advance, because it is harder to quietly drop a section you have already told people to expect."
      >
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded border border-border bg-border md:grid-cols-2">
          {CONTENTS.map((c) => (
            <div key={c.k} className="min-w-0 bg-bg-surface px-4 py-3.5">
              <div className="text-[13px] font-bold text-fg">{c.k}</div>
              <p className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">{c.v}</p>
            </div>
          ))}
        </div>
      </Section>

      <Caveat label="Why there is nothing here yet">{RATINGS_PENDING_NOTE}</Caveat>

      <div className="flex flex-wrap gap-2 border-t border-border pt-5">
        <Link
          href="/criteria"
          className="inline-flex h-10 items-center rounded border border-accent bg-accent/10 px-4 text-[13.5px] font-bold text-fg transition-colors hover:bg-accent/20"
        >
          Read the criteria →
        </Link>
        <Link
          href="/policy"
          className="inline-flex h-10 items-center rounded border border-border px-4 text-[13.5px] font-semibold text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
        >
          Conflicts and disclosure
        </Link>
      </div>
    </PageShell>
  );
}
