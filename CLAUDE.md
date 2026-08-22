# PQC Arena — public site

This repo is **public**. Everything committed here is world-readable, permanently, including
anything later deleted — git history is not a private space.

It holds the presentational site and the published evaluation criteria. It deliberately holds no
vendor rating, no assessment, and no candidate pool.

## The rule that matters most

**Never add a named company to this repo.** Not in code, not in a comment, not in a test fixture, not
in a commit message. Scope is described by category — "HSM vendors", "PKI/CA vendors" — never by
name. If a change seems to need a vendor name, it belongs in the private repo instead; stop and say
so rather than working around it.

The same applies to anything describing internal legal or commercial posture: the status of any
external review, what is awaiting outside sign-off, or what commercial relationships exist. None of
that belongs in a public repo — and note that such a statement names no company, so a search for
vendor names will not catch it. Judge it by what it discloses, not by whether it mentions anyone.

## What else stays out

- Rating data of any kind, including placeholder or example ratings with invented vendors — a
  realistic-looking fake is worse than nothing, because it can be mistaken for a real one.
- Scoring, eligibility, or validation logic for ratings.
- Internal notes, TODOs, or planning documents about unpublished work.

## Sourcing standard

Every technical claim on the criteria pages is cited or explicitly flagged. `verification` is
`"confirmed"` only when the primary source text was read directly, `"search-corroborated"` when
consistent across sources but unread, and `"unverified"` for a named lead that was never checked.
**Never upgrade a `verification` value without reading the source.** An uncited claim on a page whose
whole purpose is to be checkable is the failure mode this product exists to avoid.

## Testing

`npm run type-check`, `npm run lint`, `npm run build` must all pass before a PR.

Verify a claim about what the site serves against build output or the live URL, never the dev server.

## Lifecycle

Branch, PR, human merge. Never push to `main`, never force-push, never merge your own PR.
Conventional-commit messages (`feat:`, `fix:`, `chore:`, `docs:`). Small, reviewable PRs.
