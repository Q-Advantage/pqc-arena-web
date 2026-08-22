# PQC Arena — public site

The website for **PQC Arena**, an independent rating of post-quantum cryptography vendors published
by [Q-Advantage](https://qadvantage.io). Live at **arena.qadvantage.io**.

## What this repo is

The presentational site and the published evaluation criteria. Next.js 14 App Router, TypeScript,
Tailwind. Static — no database, no API routes, no environment variables.

**No vendor rating lives here.** Ratings are not published yet, and when they are, the assessments
behind them are produced separately. What this repo contains is the standard itself: the ten
dimensions, their itemized requirements, the tier scale, the methodology, and the rated-parties
policy.

That order is deliberate. Criteria published before any verdict are what make a rating a procurement
reference rather than an attack — every vendor gets notice of the bar before it is applied to them,
and a buyer can judge whether the bar is reasonable independently of who eventually ends up where.

## Pages

| Route | |
|---|---|
| `/` | What PQC Arena is, the tier scale, the four evidence tracks, and what it refuses to do |
| `/criteria` | The ten dimensions and their 59 requirements, scoped by vendor category |
| `/criteria/[id]` | One dimension per page, so a finding can cite the exact bar it was judged against |
| `/methodology` | How a rating is made: evidence tracks, the tier threshold, and three states that never collapse |
| `/policy` | Rated-parties policy — conflicts, disclosure, and right of reply |
| `/rankings`, `/reviews` | Pre-launch placeholders. Nothing has been rated yet, and these say so |

## Running it

```bash
npm install
npm run dev          # local development
npm run type-check   # tsc --noEmit
npm run lint         # next lint
npm run build        # production build
```

## The criteria are meant to be taken away

`/criteria` has **Copy as Markdown**, **Download .md**, and **Print**. The Markdown is generated from
the same source the page renders, so the document a vendor is sent is the document they are held to.
Print CSS forces every dimension open, so a printed copy is complete regardless of what was expanded
on screen.

## Citation discipline

Every reference on the criteria pages carries how well it was actually checked:

- **confirmed** — the primary source text was read directly
- **search-corroborated** — consistent across sources, but the primary was not read
- **unverified** — named as a lead and not checked; treat it as a pointer, never as a citation

A reference is never upgraded without someone reading the source. If you spot one that is wrong or
stale, [tell us](https://qadvantage.io/contact).

## Licence

© 2026 Q-Advantage. The content, methodology and criteria are the intellectual property of
Q-Advantage. Company and product names appearing anywhere on the site are used for identification and
commentary only; no affiliation or endorsement is implied.
