import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/chrome/PageShell";
import { Caveat } from "@/components/product/kit";
import { METHODOLOGY_VERSION } from "@/lib/data/arena-criteria";

export const metadata: Metadata = {
  title: "Rated-parties policy",
  description:
    "Conflicts of interest, what a rated party can and cannot buy, right of reply, and the per-vendor disclosure line printed on every PQC Arena rating.",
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

export default function PolicyPage() {
  return (
    <PageShell variant="panel" width="narrow" className="min-w-0">
      <div className="eyebrow">Rated-parties policy · v{METHODOLOGY_VERSION}</div>
      <h1 className="mt-2 max-w-[24ch] text-balance text-[clamp(30px,4vw,42px)] font-bold leading-[1.06] tracking-[-0.03em] text-fg">
        Conflicts, money, and right of reply
      </h1>
      <p className="mt-4 max-w-[70ch] text-[17px] font-medium leading-relaxed text-fg">
        A rating that comparatively judges companies is only worth reading if you know what the rater
        is paid for and by whom. This page states it, and commits to stating it again on every
        individual rating rather than relying on you to have found this page.
      </p>

      <div className="mt-8">
        <H2 id="per-rating">Every rating carries its own disclosure line</H2>
        <P>
          This is the commitment that matters most, and it is the one most ratings do not make. Every
          published rating carries a positive, itemized statement of the commercial relationship
          between Q-Advantage and that specific vendor — not a general policy statement standing in
          for one. It reads either:
        </P>
        <div className="mt-4 space-y-2">
          <div className="rounded border border-border bg-bg-surface px-4 py-3 text-[13px] text-fg">
            &ldquo;Commercial relationship: none. [Vendor] has not purchased data, reports, or any
            other product from Q-Advantage, and had no access to or influence over this
            assessment.&rdquo;
          </div>
          <div className="rounded border border-border bg-bg-surface px-4 py-3 text-[13px] text-fg">
            &ldquo;Commercial relationship: [Vendor] purchased [product] on [date]. It had no access
            to or influence over this rating, its tier, or its timing.&rdquo;
          </div>
        </div>
        <P>
          A rating whose disclosure line is missing does not render. That is enforced in code, not by
          editorial habit — the validator refuses a rating with an empty statement, and the build
          fails rather than publishing one.
        </P>

        <H2 id="what-can-be-bought">What a rated party can and cannot buy</H2>
        <ul className="mt-4 space-y-2.5">
          {[
            ["Can buy", "Data subscriptions and reports, on the same terms as any other customer."],
            [
              "Cannot buy",
              "A rating, a tier, a change to a tier, the timing of publication, advance sight of its own result, or any influence over the methodology.",
            ],
            [
              "Cannot buy",
              "Placement, promotion, or preferential treatment anywhere on this property. There is no sponsored tier and no paid listing.",
            ],
          ].map(([k, v], i) => (
            <li
              key={i}
              className="flex gap-3 rounded border border-border bg-bg-surface px-4 py-3"
            >
              <span
                className={`mt-0.5 shrink-0 text-[11px] font-bold uppercase tracking-eyebrow ${
                  k === "Can buy" ? "text-status-ok" : "text-status-err"
                }`}
              >
                {k}
              </span>
              <span className="min-w-0 max-w-[64ch] text-[13px] leading-relaxed text-fg-muted">{v}</span>
            </li>
          ))}
        </ul>

        <H2 id="cooperation">What cooperation gets a vendor, and what it does not</H2>
        <P>
          Vendors are invited to provide deeper access to their implementations. What that buys is
          access to the process, never a better result: advance notice of the criteria — which are
          public anyway — and a pre-publication window to correct factual errors.
        </P>
        <P>
          It does not buy a higher tier, a delay, or a veto. A vendor that declines is still rated on
          the three tracks that need no cooperation, and lands in Unavailable only if there is
          genuinely nothing public to audit. Cooperation is an upgrade to the evidence, never a
          condition of being treated fairly.
        </P>

        <H2 id="reply">Right of reply and corrections</H2>
        <P>
          A rated party may dispute any finding at any time. A dispute we accept is published on the
          rating it concerns, alongside the finding, rather than resolved quietly. A correction is
          marked as a correction and dated; findings are not silently edited.
        </P>
        <P>
          If a source we cited has changed or been withdrawn, the finding that rested on it is
          re-checked and either re-sourced or removed. A finding whose evidence no longer exists does
          not stay up on the strength of having once been true.
        </P>

        <H2 id="independence">Independence</H2>
        <P>
          Q-Advantage does not resell, integrate, implement, or take commission on any rated product,
          and does not accept payment from a rated party in connection with a rating. Where the
          founder holds any interest that could bear on a rated vendor, that interest is disclosed on
          that vendor&rsquo;s rating in the same per-vendor line described above — and if it cannot be
          disclosed, the vendor is not rated.
        </P>

        <H2 id="ai">How this rating is produced</H2>
        <P>
          Assessments are researched and written with AI assistance and reviewed by a named human who
          takes responsibility for them; every rating carries that byline. No finding is published
          without a primary source that was actually retrieved, and the retrieval date is printed
          next to it. AI assistance is a tool in the research, never the author of record.
        </P>

        <div className="mt-10">
          <Caveat label="Why this is a per-vendor line and not a blanket assurance">
            A general statement that no payment influenced any rating is easy to write and impossible
            for a reader to check. It tells you nothing about whether a commercial relationship exists
            with the specific vendor whose rating you happen to be reading — which is the only
            question that actually matters at the moment you are reading it.{" "}
            <strong className="font-bold text-fg">
              A general assurance is not a disclosure. The disclosure is the per-vendor line.
            </strong>
          </Caveat>
        </div>

        <div className="mt-8 border-t border-border pt-5 text-[12.5px] text-fg-muted">
          <Link
            href="/methodology"
            className="font-semibold text-fg underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent-ink"
          >
            How a rating is made
          </Link>
          <span className="px-2 text-fg-faint">·</span>
          <a
            href="https://qadvantage.io/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-fg underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent-ink"
          >
            Dispute a finding ↗
          </a>
        </div>
      </div>
    </PageShell>
  );
}
