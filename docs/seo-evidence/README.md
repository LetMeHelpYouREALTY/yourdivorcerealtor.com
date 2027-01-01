# SEO crawl evidence

Snapshots for **Google Search Console → Validate fix** when live crawls show clean status before GSC counts refresh.

| File | Generated | Result |
|------|-----------|--------|
| `sitemap-health-2027-01-02.csv` | 2027-01-02 (PT) | **80** sitemap URLs, **0×5xx** |
| `sitemap-health-2027-01-02-post-pass19.csv` | 2027-01-02 after pass 19 | **80** URLs, **0×5xx** (re-crawl) |
| `sitemap-health-2027-01-02-post-pass22.csv` | 2027-01-02 after pass 22 | **80** URLs, **0×5xx** (marketing meta phone gate) |
| `sitemap-health-2027-01-05-post-pass30.csv` | 2027-01-05 after pass 30 | **80** URLs, **0×5xx** (extractable lead passes 28–30) |

Regenerate: `npm run report:sitemap-health -- https://www.yourdivorcerealtor.com docs/seo-evidence/sitemap-health-$(date +%Y-%m-%d).csv`