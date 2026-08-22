import {
  ARENA_CRITERIA,
  ARENA_TIERS,
  METHODOLOGY_VERSION,
  VENDOR_CATEGORIES,
  appliesToCategory,
  requirementCount,
  type VendorCategory,
} from "./data/arena-criteria";

/**
 * The criteria, as Markdown.
 *
 * This is the vendor-outreach artifact. The methodology names advance notice
 * of the criteria as part of the method, which means a vendor has to be able
 * to take the whole bar away in a form they can circulate internally — not
 * screenshot a web page.
 *
 * Generated from the same source the pages render, so the document a vendor is
 * held to and the document they were sent cannot drift apart. That is the
 * entire reason this is a function and not a maintained .md file.
 */
export function criteriaMarkdown(category?: VendorCategory): string {
  const scoped = category ? VENDOR_CATEGORIES.find((c) => c.id === category) : undefined;
  const lines: string[] = [];

  lines.push("# PQC Arena — evaluation criteria");
  lines.push("");
  lines.push(`Methodology version ${METHODOLOGY_VERSION}. Published by Q-Advantage.`);
  lines.push("");

  if (scoped) {
    lines.push(
      `Scoped to **${scoped.label}** vendors — ${scoped.blurb} Requirements that do not apply to this ` +
        "category are omitted below, and are never counted against a vendor in it.",
    );
  } else {
    lines.push(
      `${ARENA_CRITERIA.length} dimensions, ${requirementCount()} requirements. Requirements tagged with a ` +
        "vendor category apply only to that category.",
    );
  }
  lines.push("");
  lines.push(
    "These criteria are published before any vendor is rated. That is deliberate: criteria published " +
      "in advance are what make a rating a procurement reference rather than an attack, and they give " +
      "every vendor notice of the bar before it is applied.",
  );
  lines.push("");

  // --- tiers
  lines.push("## Tiers");
  lines.push("");
  for (const t of ARENA_TIERS) {
    const rank = t.rank === null ? "not a position on the scale" : `rank ${t.rank}`;
    lines.push(`- **${t.label}** (${rank}) — ${t.summary}`);
  }
  lines.push("");
  lines.push(
    "Ratings are relative, not points-weighted. A vendor is compared against its peer set on each " +
      "dimension rather than scored out of a total, because several dimensions are irreducibly " +
      "qualitative and a 1–100 figure would invite false precision.",
  );
  lines.push("");

  // --- dimensions
  lines.push("## Dimensions");
  lines.push("");

  for (const c of ARENA_CRITERIA) {
    const reqs = category ? c.requirements.filter((r) => appliesToCategory(r, category)) : c.requirements;
    if (reqs.length === 0) continue;

    lines.push(`### ${c.number}. ${c.name}`);
    lines.push("");
    lines.push(c.definition);
    lines.push("");

    if (c.conformanceGate) {
      lines.push(`> **CONFORMANCE GATE.** ${c.conformanceGate}`);
      lines.push("");
    }

    lines.push("**Requirements**");
    lines.push("");
    for (const r of reqs) {
      const tags =
        !category && r.appliesTo
          ? ` _[${r.appliesTo
              .map((a) => VENDOR_CATEGORIES.find((v) => v.id === a)?.label ?? a)
              .join(", ")}]_`
          : "";
      lines.push(`- ${r.text}${tags}`);
      for (const sub of r.subPoints ?? []) {
        lines.push(`  - ${sub}`);
      }
    }
    lines.push("");
    lines.push(`**Evidence source.** ${c.dataSource}`);
    lines.push("");

    // Requirement-level references are folded in with the criterion's own, so
    // a reader gets one citation list per dimension rather than three.
    const refs = [...c.references, ...reqs.flatMap((r) => r.references ?? [])];
    const seen = new Set<string>();
    const unique = refs.filter((r) => {
      const key = r.label + r.url;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    if (unique.length > 0) {
      lines.push("**References**");
      lines.push("");
      for (const r of unique) {
        const where = r.url ? `<${r.url}>` : "no public URL";
        const when = r.retrieved ? `, retrieved ${r.retrieved}` : "";
        lines.push(`- ${r.label} — ${where} (${r.verification}${when})`);
        if (r.note) lines.push(`  - ${r.note}`);
      }
      lines.push("");
    }
  }

  lines.push("---");
  lines.push("");
  lines.push(
    "Citation discipline: `confirmed` means the primary source text was read directly; " +
      "`search-corroborated` means it was consistent across sources but the primary was not read; " +
      "`unverified` means it is named as a lead and has not been checked. A reference is never " +
      "upgraded without reading the source.",
  );
  lines.push("");
  lines.push("https://arena.qadvantage.io/criteria");

  return lines.join("\n");
}
