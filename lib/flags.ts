/**
 * Site-wide state.
 *
 * PQC Arena publishes its criteria before it publishes any verdict. That is the
 * intended order rather than a delay: criteria published in advance are what
 * make a rating a procurement reference rather than an attack, and they give
 * every vendor notice of the bar before it is applied to them.
 *
 * While this is false, the rankings and reviews routes render a pre-launch
 * placeholder rather than a listing.
 */
export const RATINGS_LIVE = false;

/** Rendered wherever a rating would otherwise appear. */
export const RATINGS_PENDING_NOTE =
  "No vendor has been assigned a tier. Ratings publish when the assessment work behind them is complete — not before, and not partially.";
