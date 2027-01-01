/**
 * Content dates for byline and Article schema (Google byline-date best practices).
 * Use a single stable date so user-visible byline and structured data stay consistent.
 * Update CONTENT_LAST_UPDATED when you do a site-wide content review.
 */

/** Date-only (YYYY-MM-DD) for "last updated" used across article pages. */
export const CONTENT_LAST_UPDATED = '2025-02-16';

/** Date for pages touched in a focused SEO/AEO pass (byline + Article schema). */
export const CONTENT_SEO_PASS_2027_01 = '2027-01-01';
/** CTR title pass — top GSC impression URLs (can-i-sell, how-to-sell). */
export const CONTENT_SEO_PASS_2027_01_CTR = '2027-01-02';
/** Pass 28 — GSC priority extractable lead-answer blocks. */
export const CONTENT_SEO_PASS_2027_01_LEAD = '2027-01-03';
/** Pass 29 — extractable lead blocks on remaining DivorcePageTemplate routes. */
export const CONTENT_SEO_PASS_2027_01_MARKETING_LEAD = '2027-01-04';
/** Pass 30 — homepage + /communities extractable lead blocks. */
export const CONTENT_SEO_PASS_2027_01_HUB_LEAD = '2027-01-05';
/** Pass 34 — /homes + /sell inventory hub extractable leads. */
export const CONTENT_SEO_PASS_2027_01_INVENTORY_LEAD = '2027-01-06';
/** Pass 35 — CDRE / “divorce real estate agent Las Vegas” query-shaped extractables. */
export const CONTENT_SEO_PASS_2027_01_CDRE_QUERY = '2027-01-07';
/** Pass 36 — query landing `/divorce-real-estate-agent-las-vegas` + GBP entity audit (on-site). */
export const CONTENT_SEO_PASS_2027_01_AGENT_LANDING = '2027-01-08';
/** Pass 38 — AEO #7 policy-complete; Google reviews CTA; NAP doc. */
export const CONTENT_SEO_PASS_2027_01_AEO_REVIEWS = '2027-01-09';

/**
 * Format an ISO date string for user-visible byline (e.g. "Feb 16, 2025").
 * Accepts YYYY-MM-DD or full ISO; time/timezone are optional for display.
 */
export function formatBylineDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) {
    return iso;
  }
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Return ISO 8601 string with time and timezone for Article datePublished/dateModified.
 * Uses noon Pacific to avoid DST edge cases; Google recommends time+timezone for precision.
 */
export function toSchemaDateTime(dateOnly: string): string {
  return `${dateOnly}T12:00:00-08:00`;
}

/** Use the newest YYYY-MM-DD stamp when a page was touched in multiple SEO passes. */
export function latestPassDate(...dateOnlyStamps: string[]): string {
  return [...dateOnlyStamps].sort().at(-1)!;
}
