import { CONTENT_LAST_UPDATED } from '@/lib/content-dates';

/**
 * Per-path sitemap lastmod (YYYY-MM-DD). Falls back to CONTENT_LAST_UPDATED.
 * Update when a route gets a meaningful SEO/content pass.
 */
const PATH_LASTMOD: Record<string, string> = {
  '/': CONTENT_LAST_UPDATED,
  '/divorce-home-valuation': '2027-01-01',
  '/can-i-sell-my-house-during-divorce': '2027-01-01',
  '/how-to-sell-house-during-divorce': '2027-01-01',
};

/** Resolve lastmod for sitemap entries — avoids uniform frozen dates across all URLs. */
export function lastModifiedForPath(path: string): Date {
  const dateOnly = PATH_LASTMOD[path] ?? CONTENT_LAST_UPDATED;
  return new Date(`${dateOnly}T12:00:00.000Z`);
}
