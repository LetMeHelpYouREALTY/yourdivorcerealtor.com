# GSC priority indexing — yourdivorcerealtor.com

**Use when:** Coverage shows *Crawled – currently not indexed* or after a CTR/metadata pass on `main`.  
**How:** Search Console → **URL Inspection** → enter each URL → **Request indexing** (English `www` only).

**Live status checklist:** `npm run gsc:indexing-batch` (prints each URL with current HTTP code).

| # | URL | Why |
|---|-----|-----|
| 1 | https://www.yourdivorcerealtor.com/can-i-sell-my-house-during-divorce | Top GSC impressions (0-click) |
| 2 | https://www.yourdivorcerealtor.com/how-to-sell-house-during-divorce | Top GSC impressions |
| 3 | https://www.yourdivorcerealtor.com/divorce-home-valuation | Query: divorce appraisal Las Vegas |
| 4 | https://www.yourdivorcerealtor.com/certified-divorce-real-estate-expert | CDRE / specialist intent |
| 5 | https://www.yourdivorcerealtor.com/community-property-divorce-house | Nevada community property |
| 6 | https://www.yourdivorcerealtor.com/selling-home-during-divorce | Selling intent cluster |
| 7 | https://www.yourdivorcerealtor.com/divorce-settlement-options | Settlement comparison |
| 8 | https://www.yourdivorcerealtor.com/divorce-buyout-options | Buyout intent |
| 9 | https://www.yourdivorcerealtor.com/what-to-do-with-house-in-divorce | Options / decision page |
| 10 | https://www.yourdivorcerealtor.com/selling-house-during-divorce-nevada-guide | Long-guide citation |
| 11 | https://www.yourdivorcerealtor.com/divorce-real-estate-guide | Hub + internal links |
| 12 | https://www.yourdivorcerealtor.com/divorce-appraisal-services | Appraisal service query |
| 13 | https://www.yourdivorcerealtor.com/divorce-property-division | Who gets the house / division intent (`llms.txt`) |
| 14 | https://www.yourdivorcerealtor.com/divorce-real-estate-agent-las-vegas | Pass B query landing — “divorce real estate agent Las Vegas” |

**Do not request:** apex host, `/en/*`, `/fr/*`, auth paths, or junk probe URLs (`/$`, `/%24`, etc.).

**Re-check:** Pages → coverage after 2–4 weeks; export Performance after ~14 days from last CTR pass on `main`.