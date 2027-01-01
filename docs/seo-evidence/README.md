# SEO crawl evidence

Snapshots for **Google Search Console → Validate fix** when live crawls show clean status before GSC counts refresh.

| File | Generated | Result |
|------|-----------|--------|
| `sitemap-health-2027-01-02.csv` | 2027-01-02 (PT) | **80** sitemap URLs, **0×5xx** |
| `sitemap-health-2027-01-02-post-pass19.csv` | 2027-01-02 after pass 19 | **80** URLs, **0×5xx** (re-crawl) |
| `sitemap-health-2027-01-02-post-pass22.csv` | 2027-01-02 after pass 22 | **80** URLs, **0×5xx** (marketing meta phone gate) |
| `sitemap-health-2027-01-05-post-pass30.csv` | 2027-01-05 after pass 30 | **80** URLs, **0×5xx** (extractable lead passes 28–30) |
| `sitemap-health-2027-01-01-post-pass36-prod.csv` | 2027-01-01 pass 36 | **80** URLs, **0×5xx** (pre–81st URL deploy) |
| `sitemap-health-2027-01-01-post-pass37-prod-81urls.csv` | 2027-01-01 pass 37 | **81** URLs, **0×5xx** (includes agent landing) |
| `sitemap-health-2027-01-09-post-pass38-prod.csv` | 2027-01-09 pass 38 on **`37c792d`** | **81** URLs, **0×5xx** (AEO 9/9 live) |
| `gsc-indexing-batch-2027-01-01.txt` | 2027-01-01 | **14** priority URLs, all HTTP **200** — manual indexing checklist |
| `gsc-indexing-batch-2027-01-09.txt` | 2027-01-09 | **14** URLs re-verified on prod `16352fd` — paste into GSC URL Inspection |

Regenerate: `npm run report:sitemap-health -- https://www.yourdivorcerealtor.com docs/seo-evidence/sitemap-health-$(date +%Y-%m-%d).csv`

**Drilldown placeholders (required for historical GSC 5xx / duplicate canonical close):** no `gsc-drilldown-*.csv` committed until exported from Search Console — see `UPLOAD-GSC-DRILLDOWN.md`. `npm run probe:gsc-drilldown` **SKIP**s until files exist (not a failure).