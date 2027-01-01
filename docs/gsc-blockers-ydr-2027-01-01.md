# GSC coverage blockers — snapshot 2027-01-01

Exported counts from Search Console Coverage (row dated 2026-12-27). **URL lists** for 5xx and duplicate canonical were not in the uploaded drilldown (404-only rows).

## Live remediation evidence (2027-01-01 PT — pass 37)

| Check | Result |
|-------|--------|
| `npm run report:sitemap-health` | **80** URLs, **0×5xx** on prod → `sitemap-health-2027-01-01-post-pass36-prod.csv` (81 rows incl. header) |
| `probe-gsc-priority-canonical.sh` | **14** GSC priority URLs → canonical + no **5xx** (after deploy) |
| `probe-extractable-lead-live.sh` | `/`, `/communities`, `/homes`, `/sell`, agent + CDRE paths (after deploy) |
| `probe-legacy-gsc-paths.sh` | No **5xx** on legacy auth/API/junk paths |
| `probe-canonical-variants.sh` | `/en`, `/fr` samples → **www** canonical; apex → **www** |
| Junk paths `/$`, `/%24`, `/&`, `/%26` | **410** via `/api/seo-junk-gone` |

## Issue counts (GSC UI)

| Issue | Pages | Agent action |
|-------|-------|----------------|
| Server error (5xx) | 32 | Validate fix + attach sitemap health CSV; upload **5xx drilldown** when available |
| Duplicate without user-selected canonical | 12 | Upload drilldown; live canonical probes green on samples |
| Blocked by robots.txt | 29 | Mostly intentional (`/api/`, `/dashboard`, `/_next/`, `/fr/`) — confirm per URL in drilldown |
| Crawled – currently not indexed | — | Request indexing: `gsc-indexing-request-list.md` |
| Not found (404) | — | Junk + stale assets → **410** / disallow; Validate fix |

## Intentional robots / redirects

See `src/app/robots.ts`, `next.config.ts`, `src/proxy.ts` (`isGscJunkPath`).