# SEO recursive improvement loop (automation)

**Purpose:** Keep the repo and **www** healthy after `docs/seo-loop-terminal-state.md` — **not** to mark GSC CTR/indexing KPIs “complete.” Green probes mean gates pass; Performance data still lives in Search Console.

## Commands

| Command | When | Duration (typical) |
|---------|------|-------------------|
| `npm run smoke:seo` | PR smoke, post-deploy sanity, CI | ~2–5 min |
| `npm run check:seo-all` | After content/SEO ship on `main`, before GSC Validate | ~10–20 min |
| `npm run seo:improve-loop` | Local/agent session: verify → fix → re-verify | Bounded by `MAX_PASSES` |
| `npm run seo:manual-checklist` | Operations-only (deploy vs `main`, GBP reminder) | N/A |
| `npm run gsc:handoff` | Janet: **14** indexing URLs + drilldown upload steps | N/A |

### Environment

```bash
# Production host (default www)
BASE=https://www.yourdivorcerealtor.com npm run smoke:seo

# Full gate inside the loop
SEO_LOOP_MODE=full npm run seo:improve-loop

# Interactive retries (default on a TTY)
MAX_PASSES=3 SEO_LOOP_WAIT=1 npm run seo:improve-loop

# CI / one-shot (fail fast, no stdin wait)
SEO_LOOP_WAIT=0 MAX_PASSES=1 npm run seo:improve-loop
```

## How recursion works

1. **Pass 1** runs `smoke:seo` (default) or `check:seo-all` when `SEO_LOOP_MODE=full`.
2. On failure, the script prints **fix hints** (scripts + docs).
3. If `SEO_LOOP_WAIT=1`, it waits for Enter; you (or an agent) apply fixes and redeploy as needed.
4. **Pass 2…N** re-run the same gate until green or `MAX_PASSES` (default **3**).
5. Exit **0** only when the gate is green; exit **1** on max passes with failures.

**Do not** infinite-loop in CI: use `npm run smoke:seo` alone, or `SEO_LOOP_WAIT=0 MAX_PASSES=1`.

## What smoke includes

- `scripts/probe-production-sha.sh` — `/api/build-info` vs `origin/main`
- Critical URL HTTP **200** (hubs + all GSC priority paths)
- Robots / llms subset, sitemap **sample** + junk **410**
- Source gates: GSC meta, GSC extractable, hub extractable, marketing meta phone
- Live subset: `probe-gsc-priority-live-meta`, `probe-marketing-live-meta-sample`, `probe-extractable-lead-live`, `probe-llms-pass24`

Full `check:seo-all` adds FAQ/NAP/title-year, all marketing extractable, full `verify-seo-aeo` sitemap crawl, canonical/indexing/drilldown/title probes.

## Related docs

- Terminal / manual-only: `docs/seo-loop-terminal-state.md`
- Pass history + gate table: `docs/recursive-lead-loop-ydr.md`
- GSC ops: `docs/gsc-operations-checklist.md`