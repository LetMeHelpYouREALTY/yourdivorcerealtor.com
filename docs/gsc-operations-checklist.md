# GSC operations checklist — yourdivorcerealtor.com

**Last updated:** 2027-01-02 (PT)  
**Live verify:** `npm run check:seo-all` (www)  
**5xx evidence (optional attachment for Validate fix):** committed snapshot `docs/seo-evidence/sitemap-health-2027-01-02.csv` (**80** URLs, **0×5xx**), or regenerate via `npm run report:sitemap-health`.

## After each `main` SEO pass

1. **Performance** — wait ~14 days, export Search results (3 months), compare CTR/clicks to **0.07%** baseline.
2. **Indexing requests** — URL Inspection → Request indexing for the 12 priority URLs in project doc `gsc-indexing-request-list.md` (same list as Coverage “crawled – not indexed” pass).
3. **Validate fix** (when live checks are green):
   - **Not found (404)** — junk `/$`, `/&`, stale `_next` assets; live paths return **410** or are disallowed.
   - **Server error (5xx)** — after drilldown export + fixes; live sitemap + `probe-legacy-gsc-paths.sh` show **0×5xx**.
   - **Duplicate without user-selected canonical** — after drilldown export; `probe-sitemap-canonicals.sh` passes.

## Exports still needed from Search Console

| Issue | Count (2027-01-01) | Export |
|-------|-------------------|--------|
| Server error (5xx) | 32 | Coverage → drilldown spreadsheet |
| Duplicate without user-selected canonical | 12 | Coverage → drilldown spreadsheet |
| Blocked by robots.txt | 29 | Drilldown (confirm intentional) |

Upload new spreadsheets to Project uploads for agent URL-level fixes.

## Intentional non-index URLs

`robots.ts` disallows `/sign-in`, `/sign-up`, `/dashboard`, `/api/`, `/fr/`, `/_next/`.  
Redirects: apex→www, `/en/*`→clean URLs, `/fr/*`→English, auth→contact/home.