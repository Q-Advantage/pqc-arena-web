/**
 * The published scale — the parts of the rating model that are themselves
 * public statements.
 *
 * WHY THIS FILE EXISTS SEPARATELY.
 *
 * The rating model splits cleanly along a line that matters: some of it is
 * *published methodology* a reader is meant to see, and the rest is *machinery*
 * that only means anything once there are vendors to run it over.
 *
 * Everything here is already stated in prose on /methodology — the ten
 * dimensions, the seven-of-ten threshold, and the standing vocabulary with its
 * three-states-that-never-collapse rule. Publishing the constants alongside the
 * prose is not a leak; it is the same claim, in a form that cannot drift from
 * the page describing it.
 *
 * The other half stays private: the shape of a VendorRating,
 * and the eligibility and validation logic that decides whether one may carry a
 * tier. That machinery is only meaningful next to the assessments it guards, so
 * it lives with them.
 *
 * This file is part of the public site. The machinery half is not.
 */

/**
 * How many of the ten dimensions must carry a real assessment before a tier
 * may be assigned at all.
 *
 * CONFIRMED BY THE FOUNDER, 2026-08-17. The spec established only that 2 of 10
 * is far too few; 7 was this build's proposal and is now ratified. It stays a
 * named constant rather than being buried in review logic, because it is the
 * single number that decides whether Arena is allowed to have an opinion —
 * changing it should require changing this line and the methodology page
 * together, in one visible diff.
 */
export const MIN_ASSESSED_DIMENSIONS = 7;

/** Total dimensions in the rubric. */
export const TOTAL_DIMENSIONS = 10;

/**
 * Relative standing on one dimension. Deliberately not a number: Arena compares
 * a vendor against its peer set rather than scoring it out of a total, because
 * several dimensions are irreducibly qualitative and a 1–100 figure would
 * invite false precision.
 *
 * "not-assessed" is a first-class value, distinct from "trails". Not assessed,
 * unavailable, and scored badly are three different statements and must never
 * collapse into each other.
 */
export type AssessmentStanding = "leads" | "adequate" | "trails" | "non-conformant" | "not-assessed";

export const STANDING_LABEL: Record<AssessmentStanding, string> = {
  leads: "Leads",
  adequate: "Adequate",
  trails: "Trails",
  "non-conformant": "Conformance failure",
  "not-assessed": "Not assessed",
};
