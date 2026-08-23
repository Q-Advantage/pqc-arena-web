import Link from "next/link";
import { RATING_SURFACES, POLICY_SURFACES, EXTERNAL_LINKS, type Surface } from "@/lib/nav";
import { QAdvantageWordmark } from "./QAdvantageLink";
import { METHODOLOGY_VERSION } from "@/lib/data/arena-criteria";

/**
 * Arena's footer, and the home of the legal notice.
 *
 * The notice covers identification-only use of company and product names,
 * absence of affiliation or endorsement, and the prohibition on using the
 * ratings to construct financial instruments.
 *
 * A blanket notice is not enough on its own, which is why it is not the whole
 * story: every rating additionally carries its own positive, itemized
 * commercial-relationship line — see /policy. That commitment is enforced in
 * code rather than by editorial habit, since a rating whose disclosure line is
 * empty fails validation and cannot render at all.
 */

function Column({ title, items }: { title: string; items: Surface[] }) {
  return (
    <div>
      <div className="eyebrow mb-3">{title}</div>
      <ul className="space-y-2">
        {items.map((s) =>
          s.href ? (
            <li key={s.name}>
              <Link
                href={s.href}
                className="text-[13px] font-semibold text-fg-muted transition-colors hover:text-fg"
              >
                {s.name}
              </Link>
            </li>
          ) : (
            <li key={s.name} className="text-[13px] font-semibold text-fg-faint">
              {s.name} — soon
            </li>
          ),
        )}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-bg-surface">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-10 md:px-6">
        <div className="grid gap-8 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="min-w-0">
            <div className="eyebrow mb-3">Legal notice</div>
            <div className="max-w-[70ch] space-y-3 text-[11.5px] leading-relaxed text-fg-muted">
              <p>
                PQC Arena&trade; is an independent editorial rating published by Q-Advantage. Company
                and product names are used for identification and commentary only. No ownership,
                affiliation, sponsorship, or endorsement by any named company is expressed or
                implied, and no named company has any influence over the methodology, the ratings,
                or the timing of their publication.
              </p>
              <p>
                Ratings are relative editorial judgements about published and independently tested
                evidence, assessed against criteria that are published in advance. They are not
                statements of fact about a company&rsquo;s business, and they are not investment
                advice. Any use of this work to create, structure, issue, or value a financial
                product — including derivative instruments, funds, indices, or structured notes — is
                prohibited without prior written consent.
              </p>
              <p>
                A rated party may dispute a finding, and any dispute we accept is published on the
                rating it concerns rather than resolved quietly. See the{" "}
                <Link
                  href="/policy"
                  className="font-semibold text-fg underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent-ink"
                >
                  rated-parties policy
                </Link>
                .
              </p>
            </div>
          </div>

          <Column title="The rating" items={RATING_SURFACES} />
          <Column title="How it works" items={POLICY_SURFACES} />

          <div>
            <div className="eyebrow mb-3">
              <QAdvantageWordmark />
            </div>
            <ul className="space-y-2">
              {EXTERNAL_LINKS.map((l) => (
                <li key={l.name}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] font-semibold text-fg-muted transition-colors hover:text-fg"
                  >
                    {l.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-5 text-[11.5px] text-fg-subtle">
          <span>
            © 2026 <QAdvantageWordmark />. All rights reserved.
          </span>
          <span className="num">Methodology version {METHODOLOGY_VERSION}</span>
        </div>
      </div>
    </footer>
  );
}
