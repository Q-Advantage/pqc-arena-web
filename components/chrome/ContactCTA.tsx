/**
 * The standing call to action, rendered above the footer on every page.
 *
 * Arena's problem right now is that its most valuable surface — the actual
 * ratings — is the one a visitor cannot see yet. Someone who reads the criteria
 * and agrees with them needs somewhere to go.
 *
 * DELIBERATELY A LINK, NOT A FORM. An email-capture form posting to Beehiiv was
 * built and then pulled back: it needs its own env vars on this Vercel project,
 * and an endpoint that 503s because they are missing is worse than no endpoint.
 * Until that is wired up, this routes to the contact form the main site already
 * runs. Restoring the form is one commit — see git history for
 * `NotifyCTA.tsx` and `app/api/subscribe/route.ts`.
 *
 * Server component: no state, no JavaScript.
 */

const CONTACT_URL = "https://qadvantage.io/contact";

export function ContactCTA() {
  return (
    <section className="no-print border-t border-border bg-bg-surface">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-start">
          <div className="min-w-0">
            <div className="eyebrow">The ratings are not published yet</div>
            <h2 className="mt-2 max-w-[26ch] text-balance text-[clamp(21px,2.5vw,29px)] font-bold leading-[1.15] tracking-[-0.02em] text-fg">
              The criteria are public so you can judge the bar before anyone is measured against it.
            </h2>
            <p className="mt-3 max-w-[58ch] text-[13.5px] leading-relaxed text-fg-muted">
              If you are choosing between post-quantum suppliers, or you are one and want to know how
              you will be assessed, get in touch. We will tell you when there are results to read.
            </p>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <a
                href={CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded border border-fg bg-fg px-5 text-[13.5px] font-bold text-bg transition-opacity hover:opacity-90"
              >
                Contact us ↗
              </a>
              <a
                href="/criteria"
                className="inline-flex h-11 items-center rounded border border-border bg-bg-card px-4 text-[13.5px] font-semibold text-fg-muted transition-colors hover:border-fg-subtle hover:text-fg"
              >
                Read the criteria
              </a>
            </div>

            <p className="mt-4 max-w-[52ch] text-[12px] leading-relaxed text-fg-subtle">
              A vendor in the pool, or think you should be? Cooperation gets you advance notice of the
              criteria and a pre-publication window to correct factual errors. It does not buy a better
              result.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
