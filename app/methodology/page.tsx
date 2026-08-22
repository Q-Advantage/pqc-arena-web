import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/chrome/PageShell";
import { Caveat } from "@/components/product/kit";
import { ARENA_CRITERIA, ARENA_TIERS, METHODOLOGY_VERSION } from "@/lib/data/arena-criteria";
import { MIN_ASSESSED_DIMENSIONS, TOTAL_DIMENSIONS } from "@/lib/data/arena-scale";

export const metadata: Metadata = {
  title: "Methodology",
  description:
    "How a PQC Arena rating is made: four evidence tracks, a relative scale, conformance gates, and the threshold below which no tier is assigned.",
};

export const dynamic = "force-static";

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="mt-10 text-balance text-[clamp(19px,2.2vw,24px)] font-bold leading-tight tracking-[-0.02em] text-fg first:mt-0"
    >
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 max-w-[74ch] text-[14px] leading-relaxed text-fg-muted">{children}</p>;
}

export default function MethodologyPage() {
  return (
    <PageShell variant="panel" width="narrow" className="min-w-0">
      <div className="eyebrow">Methodology v{METHODOLOGY_VERSION}</div>
      <h1 className="mt-2 max-w-[22ch] text-balance text-[clamp(30px,4vw,42px)] font-bold leading-[1.06] tracking-[-0.03em] text-fg">
        How a rating is made
      </h1>
      <p className="mt-4 max-w-[70ch] text-[17px] font-medium leading-relaxed text-fg">
        PQC Arena is a relative, editorial rating built on evidence anyone can check. This page states
        how the evidence is gathered, what turns it into a tier, and — the part most ratings leave
        out — the conditions under which it refuses to produce one.
      </p>

      <div className="mt-8">
        <H2 id="relative">It is relative and editorial, not mechanical</H2>
        <P>
          A vendor is compared against its peer set on each dimension rather than scored out of a
          total. There is no 1–100 figure and no weighted formula, because several of the ten
          dimensions are irreducibly qualitative and a number would lend them a precision they do not
          have.
        </P>
        <P>
          Arena&rsquo;s defensibility therefore does not rest on a formula. It rests on four things a
          reader can check for themselves: criteria published before anyone is rated, a citation on
          every claim, a right of reply for any rated party, and conformance gates that override an
          otherwise strong result.
        </P>

        <H2 id="neutrality">Vendor-neutral means no stake in who wins — not a refusal to compare</H2>
        <P>
          The Q-Day Index declines to name a winner because its subjects are research machines
          measured against a physics target, and ranking them would misrepresent what the measurement
          means. Arena&rsquo;s subjects are commercial products that a buyer has to choose between.
          Declining to compare them helps nobody; it just leaves the comparison to sales collateral.
        </P>
        <P>
          Neutrality here means Q-Advantage has no stake in which vendor wins: it does not resell,
          integrate, or take commission on any rated product, and no vendor can buy a rating, a tier,
          or its timing.
        </P>

        <H2 id="tracks">Four evidence tracks</H2>
        <P>
          The first three need no cooperation from the vendor at all. That is deliberate: a rating
          that only works for vendors who reply would really be a rating of who answers email.
        </P>
        <ol className="mt-4 space-y-3">
          {[
            [
              "Public claims audit",
              "The primary track. Read the vendor's own published documentation, case studies and whitepapers, and score what is and is not substantiated. Needs no cooperation and runs for every candidate.",
            ],
            [
              "Independent testing",
              "Where an implementation exposes a public SDK, library or endpoint, run it through Q-Shield directly. This is what moves correctness and performance from claim to measurement. Where an implementation is not testable, the dimension is recorded as not assessed — never inferred from the vendor's own figures.",
            ],
            [
              "Certification-registry checks",
              "Read the public registries and record what was actually validated, at what scope and version. Certificate scope is read, not just its existence: what is validated is frequently narrower than what is marketed.",
            ],
            [
              "Vendor cooperation, optional",
              "Vendors are invited to provide deeper access, and receive advance notice of the criteria and a pre-publication correction window. No fee is charged and none is accepted. A vendor that declines is still rated on tracks 1–3, and lands in Unavailable only if there is genuinely nothing public to audit.",
            ],
          ].map(([name, body], i) => (
            <li key={name} className="flex gap-3">
              <span className="num mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-bg-inset text-[12px] font-bold text-fg-muted">
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-[13.5px] font-bold text-fg">{name}</span>
                <span className="mt-1 block max-w-[70ch] text-[13px] leading-relaxed text-fg-muted">
                  {body}
                </span>
              </span>
            </li>
          ))}
        </ol>

        <H2 id="threshold">
          A tier requires {MIN_ASSESSED_DIMENSIONS} of {TOTAL_DIMENSIONS} dimensions
        </H2>
        <P>
          This is the number that decides whether Arena is allowed to have an opinion about a vendor
          at all. Below {MIN_ASSESSED_DIMENSIONS} assessed dimensions,{" "}
          <strong className="font-bold text-fg">a vendor gets no tier — not a low one</strong>, and
          the rating says why in place of a verdict.
        </P>
        <P>
          A tier assembled from two or three dimensions would be the exact overconfident number this
          methodology exists to prevent. The threshold is enforced in code rather than by editorial
          discipline: a rating that carries a tier it is not eligible for fails the build and cannot
          be published.
        </P>

        <H2 id="gates">Conformance gates</H2>
        <P>
          Some failures cannot be traded off against strength elsewhere. Failing known-answer tests
          against the standard a vendor itself claims conformance to lands that vendor in Underperform
          regardless of how it scores on the other nine dimensions. A gate is always assignable — a
          vendor whose cryptography is provably wrong does not get to be unrated because the rest of
          its offering is strong.
        </P>

        <H2 id="not-assessed">Three states that are never allowed to collapse</H2>
        <P>
          Most of the honesty in this rating lives in one distinction, so it is enforced by the type
          system rather than left to care:
        </P>
        <ul className="mt-4 space-y-2.5">
          {[
            ["Not assessed", "We have not looked at this dimension yet, or the vendor is not testable on it. This is never scored as zero and never counted against the vendor."],
            ["Unavailable", "A published finding: we looked, and there was not enough public signal to rate. It is an absence of evidence, not a low position, and is not sorted below Bronze."],
            ["Trails", "A real, sourced finding that the vendor is behind its peers on this dimension."],
          ].map(([k, v]) => (
            <li key={k} className="rounded border border-border bg-bg-surface px-4 py-3">
              <span className="text-[13px] font-bold text-fg">{k}</span>
              <span className="mt-1 block max-w-[70ch] text-[12.5px] leading-relaxed text-fg-muted">
                {v}
              </span>
            </li>
          ))}
        </ul>

        <H2 id="citation">Citation discipline</H2>
        <P>
          Every finding carries a source and a retrieval date, and every reference records how well it
          was actually checked. <strong className="font-bold text-fg">Confirmed</strong> means the
          primary text was read directly. <strong className="font-bold text-fg">Search-corroborated</strong>{" "}
          means it was consistent across sources but the primary was not read.{" "}
          <strong className="font-bold text-fg">Unverified</strong> means it is a named lead that has
          not been checked, and it is never treated as a citation. A reference is not upgraded without
          someone reading the source.
        </P>
        <P>
          A circular citation does not count. A vendor citing a document that itself cites the vendor
          is not independent validation, and is recorded as what it is.
        </P>

        <H2 id="cadence">Versioning and cadence</H2>
        <P>
          Every rating is stamped with the methodology version it was made under, so a rating and the
          bar it was judged against stay attached to each other. Full re-evaluation runs annually,
          with cheaper incremental updates in between when a vendor is added or a material fact
          changes. An incremental update is labelled as one and never presented as a full re-test.
        </P>

        <H2 id="corrections">Corrections and right of reply</H2>
        <P>
          A rated party may dispute any finding. A dispute we accept is published on the rating it
          concerns rather than resolved quietly, and a correction is marked as a correction. The full
          commitments are on the{" "}
          <Link
            href="/policy"
            className="font-semibold text-fg underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent-ink"
          >
            rated-parties policy
          </Link>{" "}
          page.
        </P>

        <div className="mt-10">
          <Caveat label="What this methodology cannot do yet">
            Track 2 — independent testing of vendor implementations — is the least complete part of
            this instrument. Which vendors expose a testable public surface has not been fully
            investigated, so dimension 2 is currently{" "}
            <strong className="font-bold text-fg">not assessed</strong> for every vendor in the pool.
            That is stated here rather than hidden behind an average, and it is the honest reason no
            tier has been assigned to anyone.
          </Caveat>
        </div>

        <div className="mt-8 border-t border-border pt-5 text-[12.5px] text-fg-muted">
          <Link
            href="/criteria"
            className="font-semibold text-fg underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent-ink"
          >
            The {ARENA_CRITERIA.length} dimensions in full
          </Link>
          <span className="px-2 text-fg-faint">·</span>
          <span className="num">
            {ARENA_TIERS.length} tiers · methodology v{METHODOLOGY_VERSION}
          </span>
        </div>
      </div>
    </PageShell>
  );
}
