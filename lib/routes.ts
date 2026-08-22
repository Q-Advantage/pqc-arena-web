import { ARENA_CRITERIA } from "./data/arena-criteria";

/**
 * Static params for the dynamic routes.
 *
 * The public site has exactly one dynamic route — a page per dimension. The
 * per-vendor route does not exist here.
 */
export function criteriaStaticParams(): { id: string }[] {
  return ARENA_CRITERIA.map((c) => ({ id: c.id }));
}
