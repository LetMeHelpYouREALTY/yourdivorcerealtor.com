# SEO / AEO status — yourdivorcerealtor.com

**Updated:** 2027-01-02 (PT)  
**Production checks:** `npm run check:seo-all` — **green on www** (2027-01-02 PT). Live alias at `/api/build-info` **`3923510`** (pass 25 `build-info`); `origin/main` **`6337296`** (pass 26: hardened `probe-production-sha.sh` rejects branch rollback / pre–pass-24 SHAs). Promote latest **main** production only (`docs/gsc-operations-checklist.md` §0).

## AEO rubric (9 criteria)

| # | Criterion | Status | Notes |
|---|-----------|--------|-------|
| 1 | Server JSON-LD + `@id` | Pass | `src/lib/schema.ts`, layout `StructuredData` |
| 2 | `dateModified` on articles | Pass | `CONTENT_SEO_PASS_2027_01` on marketing articles |
| 3 | FAQPage where FAQs exist | Pass | `check:marketing-faq` — 79 routes |
| 4 | robots AI allowlist (≥18 UAs) | Pass | 20 UAs + `Disallow: /_next/` |
| 5 | `llms.txt` live | Pass | `/llms.txt` → 200 |
| 6 | Entity `#website` / `#localbusiness` etc. | Pass | `SCHEME_IDS` |
| 7 | AggregateRating in schema | **Policy skip** | No self-serving review stars (`Testimonials.tsx`). Path to 9/9: cite verified third-party/Google ratings in visible copy only (no fabricated JSON-LD), or keep waiver documented here. |
| 8 | Sitemap `lastmod` varied | Pass | `PATH_LASTMOD` in `sitemap-lastmod.ts` |
| 9 | Extractable answers + CTA/NAP | Pass | `check:marketing-phone` (body NAP) + `check:marketing-meta-phone` (GBP in meta desc., pass 22) |

**Effective score:** 8/9 + documented waiver on #7.

## Goal completion blockers (cannot close loop without)

1. **GSC Performance export** after ~14 days on `main` — prove CTR/clicks moved off **0.07%** baseline (`docs/gsc-performance-baseline.md`).
2. **Coverage drilldown spreadsheets** for Server error (5xx) and Duplicate canonical — URL-level fixes or Validate fix confirmation.
3. **Manual indexing** — see `docs/gsc-indexing-request-list.md`.
4. **AEO #7** — AggregateRating omitted by policy (Google self-serving review markup); effective **8/9** unless GBP-verified third-party rating is added without fabrication.

## GSC (export 2027-01-01)

- CTR baseline **0.07%**; passes 8–22 on `main` (`9438910`): GSC priority URLs + **28-route marketing meta phone** gate (`check:marketing-meta-phone`) (sell/how-to, valuation, CDRE, community property, settlement) + `lastmod`; re-export Performance ~14 days after deploy.
- **32×5xx:** live sitemap + `docs/seo-evidence/sitemap-health-2027-01-02.csv` → **80** URLs, **0×5xx**; `probe-canonical-variants` includes apex → www. URL-level GSC list still needed for historical rows; use Validate fix with attached CSV.
- **12 duplicate canonical / 29 robots blocked:** need drilldown export; intentional blocks in `docs/gsc-blockers-ydr-2027-01-01.md`.

## NAP

Visible and schema phone: **(702) 500-1955** — align with GBP (`src/lib/site-contact.ts`). Do not change without GBP update.