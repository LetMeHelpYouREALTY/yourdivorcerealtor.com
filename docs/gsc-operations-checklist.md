# GSC operations checklist — yourdivorcerealtor.com

**Last updated:** 2027-01-02 (PT)  
**Live verify:** `npm run check:seo-all` (www)  
**5xx evidence (optional attachment for Validate fix):** latest `docs/seo-evidence/sitemap-health-*-post-pass30.csv` (**80** URLs, **0×5xx**), or `npm run report:sitemap-health -- https://www.yourdivorcerealtor.com docs/seo-evidence/sitemap-health-$(date +%Y-%m-%d)-post-pass30.csv`.

## After each `main` SEO pass

0. **Production deploy** — confirm www via `curl -s https://www.yourdivorcerealtor.com/api/build-info` matches `origin/main` (or warns only on docs-only lag). **Vercel Ignored Build Step** skips production when the tip commit is docs-only (`*.md`); after doc-only merges, push a small non-markdown change (e.g. `src/lib/content-dates.ts`) so pass code reaches www. **Never** promote production from `cursor/*` branch redeploys. If www lags after many pushes, **one** recovery path: (a) cancel stuck `BUILDING` production jobs in Vercel, (b) trigger a single **main** production deploy at `origin/main` with non-doc diff, (c) when state is `READY`, promote that deployment to `www` (not an older rollback). Then `npm run check:seo-all`. Avoid back-to-back `main` commits until production alias catches up.
1. **Performance** — wait ~14 days, export Search results (3 months), compare CTR/clicks to **0.07%** baseline.
2. **Indexing requests** — URL Inspection → Request indexing for the **14** URLs in `docs/gsc-indexing-request-list.md` (also probed by `probe-gsc-indexing-urls.sh` / `npm run gsc:indexing-batch`).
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

Upload drilldown CSVs to `docs/seo-evidence/` as `gsc-drilldown-5xx-*.csv` / `gsc-drilldown-duplicate-canonical-*.csv` (see `UPLOAD-GSC-DRILLDOWN.md`), then `npm run probe:gsc-drilldown`.

## Intentional non-index URLs

`robots.ts` disallows `/sign-in`, `/sign-up`, `/dashboard`, `/api/`, `/fr/`, `/_next/`.  
Redirects: apex→www, `/en/*`→clean URLs, `/fr/*`→English, auth→contact/home.