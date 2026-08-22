import { RATINGS_LIVE } from "./flags";

/**
 * The site's surface catalog — single source of truth for the header and the
 * footer columns.
 *
 * Status is load-bearing, not decoration: **"soon" never dresses up as
 * "live"**. Rankings and Reviews link to real pages, but those pages say
 * plainly that no rating has been published yet, and the nav labels them so a
 * reader knows before they click.
 */

export type SurfaceStatus = "live" | "soon";

export interface Surface {
  name: string;
  href: string;
  blurb: string;
  status: SurfaceStatus;
}

/** The instrument — what Arena rates on, and what it has rated. */
export const RATING_SURFACES: Surface[] = [
  {
    name: "Overview",
    href: "/",
    blurb: "What PQC Arena is, and what it refuses to do",
    status: "live",
  },
  {
    name: "Criteria",
    href: "/criteria",
    blurb: "The ten dimensions, itemized and cited",
    status: "live",
  },
  {
    name: "Rankings",
    href: "/rankings",
    blurb: "Every rated vendor, grouped by tier",
    status: RATINGS_LIVE ? "live" : "soon",
  },
  {
    name: "Reviews",
    href: "/reviews",
    blurb: "The write-up behind each rating",
    status: RATINGS_LIVE ? "live" : "soon",
  },
];

/** How the rating is made, and the commitments attached to it. */
export const POLICY_SURFACES: Surface[] = [
  {
    name: "Methodology",
    href: "/methodology",
    blurb: "The four evidence tracks and the tier threshold",
    status: "live",
  },
  {
    name: "Rated-parties policy",
    href: "/policy",
    blurb: "Conflicts, disclosure, and right of reply",
    status: "live",
  },
];

/** Off-property links. */
export const EXTERNAL_LINKS: { name: string; href: string }[] = [
  { name: "Q-Advantage", href: "https://qadvantage.io" },
  { name: "Q-Shield benchmarks", href: "https://qadvantage.io/q-shield" },
  { name: "Contact", href: "https://qadvantage.io/contact" },
];
