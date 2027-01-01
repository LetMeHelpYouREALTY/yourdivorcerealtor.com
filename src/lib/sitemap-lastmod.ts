/**
 * Per-path sitemap lastmod (YYYY-MM-DD). Falls back to CONTENT_LAST_UPDATED.
 * Update when a route gets a meaningful SEO/content pass.
 */
/** Only URLs with a verified editorial change get lastmod (Google / Vercel guidance). */
const PATH_LASTMOD: Record<string, string> = {
  '/divorce-home-valuation': '2027-01-02',
  '/can-i-sell-my-house-during-divorce': '2027-01-02',
  '/how-to-sell-house-during-divorce': '2027-01-02',
  '/certified-divorce-real-estate-expert': '2027-01-07',
  '/divorce-real-estate-agent-las-vegas': '2027-01-08',
  '/': '2027-01-07',
  '/community-property-divorce-house': '2027-01-02',
  '/selling-home-during-divorce': '2027-01-02',
  '/divorce-buyout-options': '2027-01-02',
  '/divorce-settlement-options': '2027-01-02',
  '/divorce-real-estate-guide': '2027-01-02',
  '/divorce-real-estate-documents': '2027-01-02',
  '/divorce-home-sale-taxes-nevada': '2027-01-02',
  '/divorce-appraisal-services': '2027-01-02',
  '/one-spouse-wont-sell-house-divorce': '2027-01-02',
  '/divorce-home-equity-calculator': '2027-01-02',
  '/divorce-net-proceeds-calculator': '2027-01-02',
  '/splitting-house-proceeds-divorce': '2027-01-02',
  '/remove-spouse-from-mortgage-after-divorce': '2027-01-02',
  '/divorce-real-estate-expert-witness': '2027-01-02',
  '/what-to-do-with-house-in-divorce': '2027-01-02',
  '/buying-home-after-divorce': '2027-01-02',
  '/selling-house-before-or-after-divorce': '2027-01-02',
  '/court-ordered-home-sale': '2027-01-02',
  '/divorce-property-division': '2027-01-02',
  '/divorce-home-equity-split': '2027-01-02',
  '/capital-gains-tax-divorce-home-sale': '2027-01-02',
  '/divorce-and-mortgage': '2027-01-02',
  '/refinancing-after-divorce': '2027-01-02',
  '/divorce-realtor-summerlin': '2027-01-02',
  '/divorce-realtor-henderson': '2027-01-02',
  '/divorce-realtor-centennial-hills': '2027-01-02',
  '/divorce-realtor-paradise': '2027-01-02',
  '/divorce-realtor-enterprise': '2027-01-02',
  '/quitclaim-deed-divorce': '2027-01-02',
  '/divorce-listing-process': '2027-01-02',
  '/divorce-real-estate-checklist': '2027-01-02',
  '/divorce-home-sale-checklist': '2027-01-02',
  '/divorce-real-estate-timeline': '2027-01-02',
  '/divorce-home-sale-timeline': '2027-01-02',
  '/preparing-home-sale-divorce': '2027-01-02',
  '/home-did-not-sell-during-divorce': '2027-01-02',
  '/attorney-resources': '2027-01-02',
  '/communities': '2027-01-02',
  '/divorce-realtor-aliante': '2027-01-02',
  '/divorce-realtor-green-valley': '2027-01-02',
  '/divorce-realtor-inspirada': '2027-01-02',
  '/divorce-realtor-mountains-edge': '2027-01-02',
  '/divorce-realtor-north-las-vegas': '2027-01-02',
  '/divorce-realtor-southern-highlands': '2027-01-02',
  '/divorce-realtor-spring-valley': '2027-01-02',
  '/references-and-links': '2027-01-02',
  '/selling-house-during-divorce-nevada-guide': '2027-01-02',
  '/testimonials': '2027-01-02',
  '/divorce-real-estate-guide-divorcing-couples': '2027-01-02',
  '/financial-planning-divorce-real-estate': '2027-01-02',
  '/divorce-real-estate-mistakes': '2027-01-02',
  '/family-law-attorney-collaboration': '2027-01-02',
  '/divorce-home-staging': '2027-01-02',
  '/emotional-guide-selling-divorce': '2027-01-02',
  '/divorce-mediator-resources': '2027-01-02',
  '/about': '2027-01-02',
  '/sitemap': '2027-01-01',
  '/privacy': '2027-01-01',
  '/terms': '2027-01-01',
  '/sell': '2027-01-02',
  '/homes': '2027-01-02',
  '/divorce-las-vegas-homes-for-sale': '2027-01-02',
  '/divorce-summerlin-homes-for-sale': '2027-01-02',
  '/divorce-henderson-homes-for-sale': '2027-01-02',
  '/divorce-las-vegas-homes-for-rent': '2027-01-02',
  '/divorce-las-vegas-homes-for-sale-by-owner': '2027-01-02',
  '/divorce-las-vegas-homes-sold': '2027-01-02',
  '/divorce-attorney-las-vegas': '2027-01-02',
  '/divorce-records-las-vegas': '2027-01-02',
  '/portfolio': '2027-01-01',
};

/**
 * Resolve lastmod when we have a content date; otherwise omit (better than a site-wide stamp).
 * @see https://vercel.com/kb/fde/correct-lastmod-nextjs-sitemap
 */
export function lastModifiedForPath(path: string): Date | undefined {
  const dateOnly = PATH_LASTMOD[path];
  if (!dateOnly) {
    return undefined;
  }
  return new Date(`${dateOnly}T12:00:00.000Z`);
}
