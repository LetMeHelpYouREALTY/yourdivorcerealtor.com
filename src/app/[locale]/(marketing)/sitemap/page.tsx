import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { DivorcePageTemplate } from '@/components/divorce/DivorcePageTemplate';
import { StructuredData } from '@/components/seo/StructuredData';
import { CONTENT_LAST_UPDATED, CONTENT_SEO_PASS_2027_01, toSchemaDateTime } from '@/lib/content-dates';
import { generateLocaleAlternates, getCanonicalSiteUrl, siteUrl } from '@/lib/metadata';
import { generateArticleSchema, generateFAQPageSchema } from '@/lib/schema';
import {
  BROKERAGE_NAME,
  NAP_ADDRESS_LOCALITY,
  NAP_ADDRESS_REGION,
  NAP_POSTAL_CODE,
  NAP_STREET_LINES,
  REAL_ESTATE_LICENSE_NV,
  SITE_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
} from '@/lib/site-contact';

type PageProps = {
  params: Promise<{ locale: string }>;
};

const path = '/sitemap';

const coreLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Dr. Jan' },
  { href: '/contact', label: 'Contact' },
  { href: '/divorce-real-estate-services', label: 'Divorce real estate services' },
  { href: '/communities', label: 'Communities overview' },
  { href: '/faq', label: 'FAQ' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/sell', label: 'Sell' },
  { href: '/homes', label: 'Homes / search' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/references-and-links', label: 'References & links' },
  { href: '/attorney-resources', label: 'Attorney resources' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Use' },
];

const communityLinks = [
  { href: '/divorce-realtor-henderson', label: 'Henderson' },
  { href: '/divorce-realtor-summerlin', label: 'Summerlin' },
  { href: '/divorce-realtor-north-las-vegas', label: 'North Las Vegas' },
  { href: '/divorce-realtor-green-valley', label: 'Green Valley' },
  { href: '/divorce-realtor-spring-valley', label: 'Spring Valley' },
  { href: '/divorce-realtor-enterprise', label: 'Enterprise' },
  { href: '/divorce-realtor-paradise', label: 'Paradise' },
  { href: '/divorce-realtor-centennial-hills', label: 'Centennial Hills' },
  { href: '/divorce-realtor-southern-highlands', label: 'Southern Highlands' },
  { href: '/divorce-realtor-aliante', label: 'Aliante' },
  { href: '/divorce-realtor-mountains-edge', label: 'Mountains Edge' },
  { href: '/divorce-realtor-inspirada', label: 'Inspirada' },
];

const topicLinks = [
  { href: '/selling-home-during-divorce', label: 'Selling home during divorce' },
  { href: '/buying-home-after-divorce', label: 'Buying after divorce' },
  { href: '/divorce-property-division', label: 'Property division' },
  { href: '/divorce-home-valuation', label: 'Home valuation' },
  { href: '/divorce-buyout-options', label: 'Buyout options' },
  { href: '/court-ordered-home-sale', label: 'Court-ordered sale' },
  { href: '/family-law-attorney-collaboration', label: 'Family law collaboration' },
  { href: '/divorce-mediator-resources', label: 'Mediator resources' },
  { href: '/divorce-las-vegas-homes-for-sale', label: 'Divorce Las Vegas homes for sale' },
  { href: '/divorce-summerlin-homes-for-sale', label: 'Divorce Summerlin homes for sale' },
  { href: '/divorce-henderson-homes-for-sale', label: 'Divorce Henderson homes for sale' },
  { href: '/divorce-las-vegas-homes-for-rent', label: 'Divorce Las Vegas homes for rent' },
  { href: '/divorce-las-vegas-homes-for-sale-by-owner', label: 'Divorce Las Vegas homes for sale by owner' },
  { href: '/divorce-las-vegas-homes-sold', label: 'Divorce Las Vegas homes sold' },
  { href: '/divorce-attorney-las-vegas', label: 'Divorce attorney Las Vegas (realtor support)' },
  { href: '/cheap-divorce-las-vegas', label: 'Cheap divorce Las Vegas — housing costs' },
  { href: '/quick-divorce-las-vegas', label: 'Quick divorce Las Vegas — home timeline' },
  { href: '/divorce-records-las-vegas', label: 'Divorce records Las Vegas' },
];

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'HTML Sitemap | Dr. Jan Duffy — Las Vegas Divorce Real Estate',
    description:
      'Browse main pages on yourdivorcerealtor.com: services, communities, resources, and legal pages. Dr. Jan Duffy, Las Vegas divorce real estate specialist.',
    alternates: { canonical, languages },
    robots: { index: true, follow: true },
  };
}

function LinkList({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul className="list-none space-y-2 pl-0">
      {items.map(item => (
        <li key={item.href}>
          <Link href={item.href} className="text-blue-700 hover:underline" prefetch={true}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function SitemapHtmlPage(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const xmlUrl = `${siteUrl}/sitemap.xml`;
  const sitemapFaqs = [
    {
      question: 'Where is the XML sitemap for this site?',
      answer: `Search engines should use ${xmlUrl}. This HTML page is a human-readable index of core divorce real estate topics and community pages.`,
    },
    {
      question: 'How do I contact Dr. Jan Duffy from this sitemap?',
      answer: `Call ${SITE_PHONE_DISPLAY} or use the contact page for a confidential Las Vegas divorce real estate consultation.`,
    },
  ];
  const articleSchema = generateArticleSchema(
    'HTML Sitemap',
    'Human-readable sitemap for yourdivorcerealtor.com',
    getCanonicalSiteUrl(path, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01),
  );
  const faqPageSchema = generateFAQPageSchema(sitemapFaqs);

  return (
    <>
      <StructuredData data={[articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Site map"
        heroSubhead="Quick links to key pages on this site. For search engines, use the XML sitemap."
        currentPath={path}
        showHomeValue={false}
        showRelatedLinks={false}
      >
        <div className="prose prose-lg mx-auto max-w-4xl">
          <h2>How do I browse divorce real estate pages on this site?</h2>
          <p>
            Use the core links and community lists below for Las Vegas Valley divorce listing help, or open the XML sitemap for crawlers. Call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">
              {SITE_PHONE_DISPLAY}
            </a>
            {' '}
            if you need a page you do not see here.
          </p>
          <p>
            <strong>XML sitemap (for Google and other crawlers):</strong>
            {' '}
            <a href={xmlUrl} className="font-semibold text-blue-700 hover:underline">
              {xmlUrl}
            </a>
          </p>

          <h2 className="text-xl font-bold text-gray-900">Business (NAP)</h2>
          <address className="text-gray-800 not-italic">
            <p className="font-semibold">Dr. Jan Duffy</p>
            <p>{BROKERAGE_NAME}</p>
            <p>
              License #
              {REAL_ESTATE_LICENSE_NV}
            </p>
            {NAP_STREET_LINES.map(line => (
              <p key={line}>{line}</p>
            ))}
            <p>
              {NAP_ADDRESS_LOCALITY}
              ,
              {NAP_ADDRESS_REGION}
              {' '}
              {NAP_POSTAL_CODE}
            </p>
            <p>
              <a href={SITE_PHONE_TEL}>{SITE_PHONE_DISPLAY}</a>
            </p>
            <p>
              <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
            </p>
          </address>

          <h2 className="mt-10 text-xl font-bold text-gray-900">Core pages</h2>
          <LinkList items={coreLinks} />

          <h2 className="mt-10 text-xl font-bold text-gray-900">Las Vegas area communities</h2>
          <LinkList items={communityLinks} />

          <h2 className="mt-10 text-xl font-bold text-gray-900">Popular topics</h2>
          <LinkList items={topicLinks} />

          <p className="mt-10 text-sm text-gray-600">
            Additional long-form guides and calculators are included in the
            {' '}
            <a href={xmlUrl} className="text-blue-700 hover:underline">
              XML sitemap
            </a>
            .
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
