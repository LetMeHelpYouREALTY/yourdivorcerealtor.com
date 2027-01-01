# Recursive SEO / GEO / AEO lead loop — yourdivorcerealtor.com

**NAP:** `(702) 500-1955` — must match GBP (`src/lib/site-contact.ts`).

## Recent passes

| Pass | `main` | Notes |
|------|--------|--------|
| 22 | `9438910` | 28 routes meta phone + `check:marketing-meta-phone`; homepage/guide CTR |
| 23 | `66c0fbe` | GSC Validate fix CSV `sitemap-health-2027-01-02-post-pass22.csv` |
| 24 | `148f5f7` | `llms.txt` about/checklist links; live probes for marketing phone + hub `(2027)` titles |
| 25 | `3923510` | `/api/build-info` + `probe-production-sha.sh` (starts `check:seo-all`) |
| 26 | `6337296` | SHA probe FAIL if prod is branch redeploy or older than pass 24; checklist §0 main-only promote |
| 27 | `5968b66` | `(2027)` in `<title>` on `/` + all 13 GSC paths; `check:gsc-priority-title-year` + expanded `probe-ctr-hub-titles.sh` |
| 27b | `0f4be8c` | Pin Node **22.x** (Vercel + `package.json`); deploy recovery docs |
| 28 | `90a1506` | `ExtractableAnswerBlock` + `extractableLead` on all 13 GSC paths; `check:gsc-priority-extractable-lead` |
| 29 | `7da9c39` | Extractable lead on all **DivorcePageTemplate** marketing routes (~72); `check:marketing-extractable-lead` |
| 30 | `4649967` | Homepage + `/communities` `ExtractableAnswerBlock`; `check:hub-extractable-lead` |
| 31 | `667a161` | `probe-extractable-lead-live.sh` + post-pass30 sitemap-health CSV for GSC Validate |
| 32 | `3d81e70` | Full GSC extractable live probe + `probe-gsc-priority-canonical.sh` + optional drilldown CSV gate |
| 33 | `f408075` | Doc sync + `print-gsc-indexing-batch.sh`; prod SHA aligned |
| 34 | `55ae7df` | `/homes` + `/sell` extractable leads; hub gate covers 4 standalone layouts |
| 35 | `3f2134a` | CDRE query extractable + homepage CDRE copy (pass C on-site) |
| 36 | `c46d402` | Pass A GBP audit doc + llms entity; Pass B agent landing; llms probe |
| 37 | `5729d11` | GSC priority **14** URLs; shared meta gate; post-pass36 prod sitemap CSV |
| 38 | `7190100` → prod **`37c792d`** | AEO **9/9** review policy; GoogleReviewsCta; remove self-serving Review JSON-LD |
| 38b | prod **`16352fd`** | Deploy bump + live `probe-aeo-review-policy-live.sh`; `check:seo-all` green on www |
| ops | `47ae1dc` | `npm run gsc:handoff` + drilldown CSV `.example` templates |
| — | pass 38+ | **Repo exhausted** — `docs/seo-loop-terminal-state.md` · `npm run seo:manual-checklist` |

## Each pass on `main`

1. **Ship** — CTR title/description, extractable H2 answers, internal links, `lastmod` when content changes.
2. **Verify locally** — `npm run check:aeo-local`
3. **Verify production** — `npm run check:seo-all` (after Vercel deploy)
4. **Evidence** — attach `docs/seo-evidence/sitemap-health-*.csv` for GSC Validate fix when relevant
5. **GSC ops** — `docs/gsc-indexing-request-list.md` (**14** URLs) + `docs/gsc-operations-checklist.md`
6. **Stop condition** — When `docs/seo-loop-terminal-state.md` applies, run manual checklist only; do not add passes without new GSC/GBP evidence.

## Gates (automated)

| Script | What |
|--------|------|
| `check:marketing-faq` | FAQPage on 79 marketing routes |
| `check:marketing-phone` | GBP phone in page body |
| `check:marketing-nap` | No hardcoded street in pages |
| `check:gsc-priority-meta` | Phone in meta description on 13 priority URLs |
| `check:gsc-priority-extractable-lead` | `extractableLead` + `CONTENT_SEO_PASS_2027_01_LEAD` on 13 paths — **pass 28** |
| `check:marketing-extractable-lead` | `extractableLead` on all DivorcePageTemplate routes (excl. legal/utility) — **pass 29** |
| `check:hub-extractable-lead` | `ExtractableAnswerBlock` on `/` and `/communities` — **pass 30** |
| `check:marketing-meta-phone` | Phone in meta on all marketing routes (excl. legal/utility) — **pass 22** |
| `check:seo-aeo` | robots, llms, junk 410, sitemap 200 |
| `probe-*` | Canonicals, legacy paths, indexing URLs, **live** phone on priority HTML |

## Rubric

`docs/seo-aeo-status.md` — **9/9 policy-complete** (#7 = visible Google reviews + no self-serving Review/AggregateRating schema).

## Goal completion (requires external evidence)

- GSC **Performance** CTR/clicks above **0.07%** baseline
- Coverage drilldowns for **5xx** and **duplicate canonical** URL lists
- Indexing movement on priority URLs