import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { StructuredData } from '@/components/seo/StructuredData';
import { communities } from '@/lib/communities';
import { CONTENT_LAST_UPDATED, CONTENT_SEO_PASS_2027_01, toSchemaDateTime } from '@/lib/content-dates';
import { generateLocaleAlternates, getCanonicalSiteUrl, siteUrl } from '@/lib/metadata';
import {
  generateArticleSchema,
  generateCarouselItemListSchema,
  generateFAQPageSchema,
} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

type CommunitiesPageProps = {
  params: Promise<{ locale: string }>;
};

const path = '/communities';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Las Vegas Communities | Divorce Real Estate',
    description:
      'Las Vegas and Henderson communities served for divorce real estate—valuations, MLS sales, and buyouts. Find your area hub and call Dr. Jan Duffy for a confidential consult.',
    alternates: { canonical, languages },
  };
}

export default async function CommunitiesPage(props: CommunitiesPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const communitiesFaqs = [
    {
      question: 'Does Dr. Jan Duffy serve all Las Vegas Valley communities for divorce real estate?',
      answer:
        'Yes. Dr. Jan Duffy provides divorce-focused valuations, listings, and buyout coordination across Las Vegas, Henderson, Summerlin, North Las Vegas, and surrounding Clark County communities.',
    },
    {
      question: 'How do I find divorce real estate help for my neighborhood?',
      answer:
        'Choose your community below for area-specific guidance on Nevada property division, then schedule a consult or call for a neutral home valuation tailored to your situation.',
    },
  ];
  const carouselSchema = generateCarouselItemListSchema(communities, {
    baseUrl: siteUrl,
    priceRange: '$$',
  });
  const articleSchema = generateArticleSchema(
    'Las Vegas Communities | Divorce Real Estate',
    'Divorce real estate help across Las Vegas, Henderson, Summerlin, North Las Vegas, and Nevada communities.',
    getCanonicalSiteUrl(path, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01),
  );
  const faqPageSchema = generateFAQPageSchema(communitiesFaqs);

  return (
    <>
      <StructuredData data={[carouselSchema, articleSchema, faqPageSchema]} />
      <div className="container mx-auto px-4 py-16">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-5xl font-bold text-gray-900">
            Las Vegas Area Communities
          </h1>
          <p className="text-xl text-gray-600">
            Divorce real estate help across Las Vegas, Henderson, and surrounding Nevada communities.
          </p>
        </div>

        <div className="prose prose-lg mx-auto mb-12 max-w-4xl">
          <h2>Divorce real estate by Las Vegas Valley community</h2>
          <p>
            Nevada community-property rules affect every Clark County neighborhood differently on timing, signatures, and net proceeds. Browse area guides for Summerlin, Henderson, and North Las Vegas, then review our
            {' '}
            <Link href="/divorce-real-estate-services" className="text-blue-600 underline hover:text-blue-700">
              divorce real estate services
            </Link>
            {' '}
            or call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">
              {SITE_PHONE_DISPLAY}
            </a>
            {' '}
            to plan valuations and listing strategy.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {communities.map(community => (
            <Link
              key={community.href}
              href={community.href}
              className="group block rounded-lg border border-gray-200 bg-white p-6 shadow-md transition-shadow hover:border-blue-500 hover:shadow-xl"
              prefetch={true}
            >
              <h2 className="mb-2 text-2xl font-bold text-gray-900 group-hover:text-blue-600">
                {community.name}
              </h2>
              <p className="text-gray-600">{community.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
