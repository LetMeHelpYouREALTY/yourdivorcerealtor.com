# Upload GSC coverage drilldowns

When Search Console shows **Server error (5xx)** or **Duplicate without user-selected canonical**, export the URL spreadsheet from the issue drilldown and save it here with a fixed prefix so agents can probe live status:

| Save as | Issue |
|---------|--------|
| `gsc-drilldown-5xx-YYYY-MM-DD.csv` | Server error (5xx) |
| `gsc-drilldown-duplicate-canonical-YYYY-MM-DD.csv` | Duplicate without user-selected canonical |

**CSV format:** first column `url` (header row allowed). One absolute or path URL per row. Copy naming from `gsc-drilldown-5xx-TEMPLATE.csv.example` / `gsc-drilldown-duplicate-canonical-TEMPLATE.csv.example` (rename with date; do not commit empty templates as real drilldowns).

**One-command handoff (Janet):** `npm run gsc:handoff`

**Verify after upload:**

```bash
npm run probe:gsc-drilldown -- https://www.yourdivorcerealtor.com
```

Included in `check:seo-all` once files exist. Until then the probe **skips** (no failure).

**Validate fix (5xx):** attach `sitemap-health-*-post-pass30.csv` plus this drilldown re-probe output in your GSC notes.