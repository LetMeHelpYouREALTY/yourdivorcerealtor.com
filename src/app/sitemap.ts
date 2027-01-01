import type { MetadataRoute } from 'next';
import { lastModifiedForPath } from '@/lib/sitemap-lastmod';

const baseUrl = 'https://www.yourdivorcerealtor.com';

/**
 * Dynamic sitemap for all 46 divorce-focused pages
 * Includes all marketing pages with appropriate priorities and change frequencies
 */
export default function sitemap(): MetadataRoute.Sitemap {
  type Freq = 'daily' | 'weekly' | 'monthly' | 'yearly';

  const corePageDefs: Array<{ path: string; changeFrequency: Freq; priority: number }> = [
    { path: '/', changeFrequency: 'daily', priority: 1.0 },
    { path: '/about', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/communities', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/divorce-real-estate-services', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/testimonials', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/faq', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/sell', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/homes', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/portfolio', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/privacy', changeFrequency: 'yearly', priority: 0.35 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.35 },
    { path: '/sitemap', changeFrequency: 'monthly', priority: 0.3 },
  ];

  const withOptionalLastMod = (
    path: string,
    entry: { changeFrequency: Freq; priority: number },
  ) => {
    const lastModified = lastModifiedForPath(path);
    return {
      url: `${baseUrl}${path}`,
      ...entry,
      ...(lastModified ? { lastModified } : {}),
    };
  };

  const corePages = corePageDefs.map(({ path, changeFrequency, priority }) =>
    withOptionalLastMod(path, { changeFrequency, priority }),
  );

  // Process pages (high priority)
  const processPages = [
    '/selling-home-during-divorce',
    '/buying-home-after-divorce',
    '/divorce-property-division',
    '/divorce-home-valuation',
    '/divorce-real-estate-timeline',
    '/divorce-settlement-options',
    '/divorce-buyout-options',
    '/refinancing-after-divorce',
    '/divorce-and-mortgage',
    '/quitclaim-deed-divorce',
    '/divorce-listing-process',
    '/court-ordered-home-sale',
    '/home-did-not-sell-during-divorce',
    // New long-tail content pages
    '/how-to-sell-house-during-divorce',
    '/can-i-sell-my-house-during-divorce',
    '/what-to-do-with-house-in-divorce',
    '/selling-house-before-or-after-divorce',
    '/one-spouse-wont-sell-house-divorce',
    '/remove-spouse-from-mortgage-after-divorce',
    '/divorce-home-equity-split',
    '/splitting-house-proceeds-divorce',
    '/community-property-divorce-house',
    '/capital-gains-tax-divorce-home-sale',
    '/divorce-home-sale-taxes-nevada',
    // Yahoo / related-search keyword landings
    '/divorce-las-vegas-homes-for-sale',
    '/divorce-summerlin-homes-for-sale',
    '/divorce-henderson-homes-for-sale',
    '/divorce-las-vegas-homes-for-rent',
    '/divorce-las-vegas-homes-for-sale-by-owner',
    '/divorce-las-vegas-homes-sold',
    '/divorce-attorney-las-vegas',
    '/cheap-divorce-las-vegas',
    '/quick-divorce-las-vegas',
    '/divorce-records-las-vegas',
  ];

  // Community pages (medium-high priority)
  const communityPages = [
    '/divorce-realtor-henderson',
    '/divorce-realtor-summerlin',
    '/divorce-realtor-north-las-vegas',
    '/divorce-realtor-green-valley',
    '/divorce-realtor-spring-valley',
    '/divorce-realtor-enterprise',
    '/divorce-realtor-paradise',
    '/divorce-realtor-centennial-hills',
    '/divorce-realtor-southern-highlands',
    '/divorce-realtor-aliante',
    '/divorce-realtor-mountains-edge',
    '/divorce-realtor-inspirada',
  ];

  // Attorney/Professional resource pages (medium priority)
  const attorneyPages = [
    '/attorney-resources',
    '/references-and-links',
    '/family-law-attorney-collaboration',
    '/divorce-mediator-resources',
    '/certified-divorce-real-estate-expert',
    '/divorce-real-estate-agent-las-vegas',
    '/divorce-real-estate-expert-witness',
    '/divorce-appraisal-services',
  ];

  // Homeowner resource pages (medium priority)
  const resourcePages = [
    '/divorce-home-equity-calculator',
    '/divorce-net-proceeds-calculator',
    '/divorce-real-estate-checklist',
    '/divorce-home-sale-checklist',
    '/divorce-home-sale-timeline',
    '/preparing-home-sale-divorce',
    '/divorce-real-estate-documents',
    '/divorce-home-staging',
  ];

  // Educational guide pages (medium priority)
  const guidePages = [
    '/divorce-real-estate-guide',
    '/divorce-real-estate-guide-divorcing-couples',
    '/selling-house-during-divorce-nevada-guide',
    '/divorce-real-estate-mistakes',
    '/emotional-guide-selling-divorce',
    '/financial-planning-divorce-real-estate',
  ];

  // Helper function to create sitemap entries
  const createEntries = (
    paths: string[],
    priority: number,
    changeFrequency: Freq = 'weekly',
  ) =>
    paths.map(path => withOptionalLastMod(path, { changeFrequency, priority }));

  return [
    ...corePages,
    ...createEntries(processPages, 0.8, 'weekly'),
    ...createEntries(communityPages, 0.7, 'monthly'),
    ...createEntries(attorneyPages, 0.7, 'monthly'),
    ...createEntries(resourcePages, 0.7, 'monthly'),
    ...createEntries(guidePages, 0.7, 'monthly'),
  ];
}
