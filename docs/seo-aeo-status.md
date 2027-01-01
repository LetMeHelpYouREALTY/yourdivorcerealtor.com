# SEO / AEO status — yourdivorcerealtor.com

**Updated:** 2027-01-09 (PT) · **Pass 38** — rubric **9/9 policy-complete** · **Production:** `37c792d` verified

## AEO rubric (9 criteria)

| # | Criterion | Status | Notes |
|---|-----------|--------|-------|
| 1 | Server JSON-LD + `@id` | Pass | `src/lib/schema.ts`, layout `StructuredData` |
| 2 | `dateModified` on articles | Pass | `CONTENT_SEO_PASS_2027_01_*` stamps |
| 3 | FAQPage where FAQs exist | Pass | `check:marketing-faq` |
| 4 | robots AI allowlist (≥18 UAs) | Pass | 20 UAs + `Disallow: /_next/` |
| 5 | `llms.txt` live | Pass | `/llms.txt` → 200, one-phone + CDRE positioning |
| 6 | Entity `#website` / `#localbusiness` etc. | Pass | `SCHEMA_IDS` |
| 7 | Reviews / ratings (policy) | **Pass (9/9)** | **No** self-serving `Review` / `AggregateRating` on `LocalBusiness` / `RealEstateAgent` ([Google review-snippet policy](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)). **Visible** Google reviews via `GoogleReviewsCta` + `SITE_GBP_MAPS_URL`. Gates: `npm run check:aeo-review-policy` (source), `probe-aeo-review-policy-live.sh` (www) |
| 8 | Sitemap `lastmod` varied | Pass | `PATH_LASTMOD` |
| 9 | Extractable answers + CTA/NAP | Pass | Passes 28–37; live `probe-extractable-lead-live.sh` |

**Score:** **9/9** — criterion #7 satisfied by documented Google policy compliance + on-page review surfacing, not schema stars.

## NAP / phone (canonical for this domain)

| Source | Phone |
|--------|--------|
| `src/lib/site-contact.ts` | **(702) 500-1955** |
| JSON-LD `telephone` | `+17025001955` |
| Probes / meta gates | `(702) 500-1955` |

Thread goals that cite **702-222-1964** use Janet’s **portfolio default** CTA. **yourdivorcerealtor.com** has a **dedicated GBP tracking line** — **500-1955** is correct here; do not change site-wide to 222-1964 without a GBP + probe update. Off-site cleanup (wrong numbers e.g. **523-2313**): `docs/gbp-entity-audit-checklist.md`.

## Goal completion blockers (operations only)

1. **GSC Performance** — export after ~**2027-01-16** → `docs/gsc-performance-log.md` (baseline **0.07%** CTR).
2. **GSC drilldown CSVs** — `gsc-drilldown-5xx-*.csv`, `gsc-drilldown-duplicate-canonical-*.csv` under `docs/seo-evidence/` (`UPLOAD-GSC-DRILLDOWN.md`); probe skips until uploaded.
3. **Manual indexing** — `npm run gsc:indexing-batch` (**14** URLs).
4. **GBP login** — execute entity audit checklist.

## Verification

```bash
npm run check:aeo-local
npm run check:seo-all   # after production deploy matches main
```