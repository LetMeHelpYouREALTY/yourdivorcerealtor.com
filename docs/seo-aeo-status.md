# SEO / AEO status — yourdivorcerealtor.com

**Updated:** 2027-01-05 (PT)  
**Production checks:** `npm run check:seo-all` on **`origin/main`** — run after deploy. Target SHA **`3d81e70`** (passes 31–32: live extractable probe all 13 GSC URLs, priority canonical probe, optional drilldown CSV gate). Pass **30** hub / **29** template / **28** GSC lead blocks.

## AEO rubric (9 criteria)

| # | Criterion | Status | Notes |
|---|-----------|--------|-------|
| 1 | Server JSON-LD + `@id` | Pass | `src/lib/schema.ts`, layout `StructuredData` |
| 2 | `dateModified` on articles | Pass | Pass stamps `LEAD` / `MARKETING_LEAD` / `HUB_LEAD` (2027-01-03–05) |
| 3 | FAQPage where FAQs exist | Pass | `check:marketing-faq` — 79 routes |
| 4 | robots AI allowlist (≥18 UAs) | Pass | 20 UAs + `Disallow: /_next/` |
| 5 | `llms.txt` live | Pass | `/llms.txt` → 200 |
| 6 | Entity `#website` / `#localbusiness` etc. | Pass | `SCHEME_IDS` |
| 7 | AggregateRating in schema | **Policy skip** | No self-serving review stars (`Testimonials.tsx`). Path to 9/9: cite verified third-party/Google ratings in visible copy only (no fabricated JSON-LD), or keep waiver documented here. |
| 8 | Sitemap `lastmod` varied | Pass | `PATH_LASTMOD` in `sitemap-lastmod.ts` |
| 9 | Extractable answers + CTA/NAP | Pass | Passes 28–30 lead blocks + `probe-extractable-lead-live.sh`; NAP/meta gates |

**Effective score:** 8/9 + documented waiver on #7.

## Goal completion blockers (cannot close loop without)

1. **GSC Performance export** after ~14 days on `main` — prove CTR/clicks moved off **0.07%** baseline (`docs/gsc-performance-baseline.md`).
2. **Coverage drilldown spreadsheets** for Server error (5xx) and Duplicate canonical — URL-level fixes or Validate fix confirmation.
3. **Manual indexing** — see `docs/gsc-indexing-request-list.md`.
4. **AEO #7** — AggregateRating omitted by policy (Google self-serving review markup); effective **8/9** unless GBP-verified third-party rating is added without fabrication.

## GSC (export 2027-01-01)

- CTR baseline **0.07%**; passes 8–22 on `main` (`9438910`): GSC priority URLs + **28-route marketing meta phone** gate (`check:marketing-meta-phone`) (sell/how-to, valuation, CDRE, community property, settlement) + `lastmod`; re-export Performance ~14 days after deploy.
- **32×5xx:** live sitemap + latest `docs/seo-evidence/sitemap-health-*-post-pass30.csv` (regenerate after pass 30+); **0×5xx** on crawl. GSC historical drilldown still needed; attach CSV for Validate fix.
- **12 duplicate canonical / 29 robots blocked:** need drilldown export; intentional blocks in `docs/gsc-blockers-ydr-2027-01-01.md`.

## NAP

Visible and schema phone: **(702) 500-1955** — align with GBP (`src/lib/site-contact.ts`). Do not change without GBP update.