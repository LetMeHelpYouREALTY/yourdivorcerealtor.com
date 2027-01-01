# SEO / AEO status — yourdivorcerealtor.com

**Updated:** 2027-01-01 (PT)  
**Production `build-info`:** check live — was **behind** `origin/main` after passes 35–36 (`e30281d`); promote latest **main** on Vercel then re-run `npm run check:seo-all`.

## AEO rubric (9 criteria)

| # | Criterion | Status | Notes |
|---|-----------|--------|-------|
| 1 | Server JSON-LD + `@id` | Pass | `src/lib/schema.ts`, layout `StructuredData` |
| 2 | `dateModified` on articles | Pass | Pass stamps through `CONTENT_SEO_PASS_2027_01_*` (incl. `CDRE_QUERY`, `AGENT_LANDING`, `INVENTORY_LEAD`) |
| 3 | FAQPage where FAQs exist | Pass | `check:marketing-faq` — 79+ routes |
| 4 | robots AI allowlist (≥18 UAs) | Pass | 20 UAs + `Disallow: /_next/` |
| 5 | `llms.txt` live | Pass | CDRE-first + agent landing citation (pass 36+) |
| 6 | Entity `#website` / `#localbusiness` etc. | Pass | `SCHEMA_IDS` |
| 7 | AggregateRating in schema | **Policy skip** | No fabricated stars (`Testimonials.tsx`). Effective **8/9** until GBP-verified third-party rating without JSON-LD fabrication. |
| 8 | Sitemap `lastmod` varied | Pass | `PATH_LASTMOD` in `sitemap-lastmod.ts` |
| 9 | Extractable answers + CTA/NAP | Pass | Passes 28–36: GSC priority (14 URLs), marketing template, hub/inventory standalone pages; `probe-extractable-lead-live.sh` |

**Effective score:** 8/9 + documented waiver on #7.

## Recent passes (on `main`)

| Pass | Focus |
|------|--------|
| 34 | `/homes`, `/sell` extractable leads |
| 35–36 | SERP ABC: GBP audit doc, `/divorce-real-estate-agent-las-vegas`, CDRE/homepage extractables, `llms.txt` entity |
| 37 | GSC priority **14 URLs** (agent landing in `gsc-priority-paths.sh`); meta check uses shared path list |

## Goal completion blockers (cannot close loop without)

1. **GSC Performance export** after deploy + ~14 days — prove CTR/clicks off **0.07%** (`docs/gsc-performance-baseline.md`, log in `docs/gsc-performance-log.md`).
2. **Coverage drilldown CSVs** for historical **32×5xx** and **12 duplicate canonical** — attach under `docs/seo-evidence/` per `UPLOAD-GSC-DRILLDOWN.md`.
3. **Manual indexing** — **14** URLs: `npm run gsc:indexing-batch` + `docs/gsc-indexing-request-list.md`.
4. **Pass A execution** — `docs/gbp-entity-audit-checklist.md` on GBP and listings (fix wrong AI phone drift).
5. **AEO #7** — policy waiver unless verified third-party rating strategy is approved.

## Live crawl evidence

- Latest prod sitemap CSV: `docs/seo-evidence/sitemap-health-2027-01-01-post-pass36-prod.csv` (regenerate after each major deploy).
- Historical GSC 5xx row count != live crawl 5xx; use drilldown + Validate fix for historical reconciliation.

## NAP

Visible and schema phone: **(702) 500-1955** — align with GBP (`src/lib/site-contact.ts`). Thread goal text may cite **702-222-1964**; **do not change site/GBP without an explicit GBP update.**