/**
 * "Q-Advantage" as a link back to the parent property.
 *
 * Two things it standardises, because both were being written by hand and
 * getting them wrong in one place looks like a different company:
 *
 *  1. The hyphen is the brand accent. The main site does the same thing with
 *     its product wordmarks — Q-Shield and Q-Day Index both render the
 *     separator in `accent-ink` — so Q-Advantage carrying a gold hyphen here
 *     makes the two properties read as one house rather than two.
 *
 *  2. It opens in a new tab. This is a different site on a different domain;
 *     a reader following it has not finished with Arena, and replacing the
 *     current tab would throw away where they were.
 */

export function QAdvantageWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={className}>
      Q<span className="text-accent-ink">-</span>Advantage
    </span>
  );
}

export function QAdvantageLink({
  className = "",
  href = "https://qadvantage.io",
  showArrow = true,
}: {
  className?: string;
  href?: string;
  showArrow?: boolean;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      <QAdvantageWordmark />
      {showArrow && " ↗"}
    </a>
  );
}
