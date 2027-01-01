# SEO / GEO / AEO loop — terminal state (repo exhausted)

**Updated:** 2027-01-09 (PT) · **`main` / Production:** `16352fd` — `smoke:seo` + `check:seo-all` **green** on www (pass **38** + live review-policy probe; 81-url sitemap **0×5xx** — `sitemap-health-2027-01-09-post-pass38-prod.csv`)

**Vercel:** Ignored Build Step skips deploys when the latest commit changes only `**/*.md` — after doc-only merges, ship a non-doc commit (e.g. `content-dates`) so code reaches www.

## Verdict

**No further code, content-template, or gate moves are required** in this repository for the recursive lead loop. Remaining work is **operations-only** (Google surfaces, GBP, time). Re-open the loop only if:

- GBP NAP/phone changes,
- GSC drilldowns reveal new URL-level errors,
- You add new marketing routes, or
- Performance data shows a new underperforming cluster.

## What is done (evidence)

| Area | Proof |
|------|--------|
| Extractable leads | GSC **14** priority URLs, **~73** `DivorcePageTemplate` routes, hub pages `/`, `/communities`, `/homes`, `/sell` — `check:gsc-priority-extractable-lead`, `check:marketing-extractable-lead`, `check:hub-extractable-lead` |
| CTR titles | `(2027)` on homepage + GSC priority — `check:gsc-priority-title-year`, `probe-ctr-hub-titles.sh` |
| NAP / phone | GBP **(702) 500-1955** in meta + body gates — `check:marketing-meta-phone`, `check:marketing-nap` |
| AEO rubric | **9/9 policy-complete** (#7 = visible Google reviews CTA, no self-serving schema — `docs/seo-aeo-status.md`) |
| Query / SERP ABC | `/divorce-real-estate-agent-las-vegas`, CDRE hub refresh, homepage CDRE copy, `llms.txt`, `docs/gbp-entity-audit-checklist.md` |
| Live crawl | Prod sitemap **80** URLs, **0×5xx** — `docs/seo-evidence/sitemap-health-2027-01-01-post-pass36-prod.csv` (re-run after deploy catches `main`) |
| Automation | `npm run smoke:seo` (fast www + subset) · `npm run check:seo-all` (full) · `npm run seo:improve-loop` — see `docs/seo-recursive-improvement-loop.md` |

**NAP:** Canonical on this domain = **(702) 500-1955** (GBP-aligned). Thread-goal **702-222-1964** is the portfolio default elsewhere — **not** this site’s code unless GBP changes.

## Manual-only checklist (do these; no agent passes left)

Run: **`npm run seo:manual-checklist`** · GSC paste list: **`npm run gsc:handoff`**

1. **Vercel** — `npm run seo:manual-checklist` (deploy OK when production SHA is **ancestor** of `origin/main` — docs-only tips do not require redeploy).
2. **GBP + listings** — Execute every box in `docs/gbp-entity-audit-checklist.md` (fixes wrong numbers in AI Overviews).
3. **GSC indexing** — `docs/seo-evidence/gsc-indexing-batch-2027-01-09.txt` (**14** URLs) → URL Inspection → Request indexing.
4. **GSC drilldowns** — Export **5xx** and **duplicate canonical** URL lists → `docs/seo-evidence/gsc-drilldown-*.csv` per `docs/seo-evidence/UPLOAD-GSC-DRILLDOWN.md` → Validate fix.
5. **Performance** — export ≥ **2027-01-23** (PT) → row in `docs/gsc-performance-log.md` (baseline **0.07%** CTR).
6. **AEO #7** — **Done in repo** (9/9 policy path). No further schema work unless Google policy changes.

## When `check:seo-all` is green

Loop is **operationally complete**. Success metrics live in Search Console and GBP, not in git.

See also: `docs/recursive-lead-loop-ydr.md`, `docs/seo-aeo-status.md`, `docs/gsc-operations-checklist.md`.