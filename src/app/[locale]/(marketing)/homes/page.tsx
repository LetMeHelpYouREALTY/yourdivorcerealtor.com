import type { Metadata } from 'next';
import type { PageProps } from '@/types';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { CalendlyLink } from '@/components/calendly/CalendlyLink';
import { ExtractableAnswerBlock } from '@/components/seo/ExtractableAnswerBlock';
import { StructuredData } from '@/components/seo/StructuredData';
import { VisibleNapBlock } from '@/components/seo/VisibleNapBlock';
import {
  CONTENT_LAST_UPDATED,
  CONTENT_SEO_PASS_2027_01_INVENTORY_LEAD,
  toSchemaDateTime,
} from '@/lib/content-dates';
import { generateLocaleAlternates, getCanonicalSiteUrl } from '@/lib/metadata';
import { generateArticleSchema, generateFAQPageSchema, generateServiceSchema } from '@/lib/schema';
import {
  BROKERAGE_NAME,
  REAL_ESTATE_LICENSE_NV,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
} from '@/lib/site-contact';

const path = '/homes';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Browse Homes & Listings | Las Vegas Divorce Real Estate (2027)',
    description:
      'Explore active listing tools from the yourdivorcerealtor.com home page, or talk with Dr. Jan Duffy about divorce-related buying and selling in Las Vegas and Henderson. Call (702) 500-1955',
    alternates: { canonical, languages },
  };
}

export default async function HomesPage(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const homesFaqs = [
    {
      question: 'Where are the live MLS search widgets?',
      answer:
        'Interactive RealScout search and valuation tools are on the homepage. This hub links divorce-specific inventory guides by city.',
    },
    {
      question: 'Can Dr. Jan Duffy set up a divorce-timed home search?',
      answer: `Yes—call ${SITE_PHONE_DISPLAY} to align MLS alerts with settlement dates, budget after equity split, and lender pre-approval.`,
    },
  ];
  const faqPageSchema = generateFAQPageSchema(homesFaqs);
  const articleSchema = generateArticleSchema(
    'Homes for Sale — Las Vegas Area Divorce Real Estate',
    'Browse divorce-focused home search resources and MLS tools for Las Vegas Valley clients.',
    getCanonicalSiteUrl(path, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_INVENTORY_LEAD),
  );
  const serviceSchema = generateServiceSchema(
    'Homes Search During Divorce',
    'Divorce-focused home search resources for Las Vegas Valley clients.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <ExtractableAnswerBlock heading="Where do I search homes during a Las Vegas divorce?">
            <p>
              Use the homepage widgets for live MLS data, then these city guides for divorce timing and equity context—or call
              {' '}
              <a href={SITE_PHONE_TEL} className="font-semibold text-blue-600 hover:underline">
                {SITE_PHONE_DISPLAY}
              </a>
              {' '}
              for a curated search aligned with your settlement timeline.
            </p>
          </ExtractableAnswerBlock>
          <h1 className="mt-8 mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Homes for Sale — Las Vegas Area
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-pretty text-gray-700">
            Featured MLS-powered search widgets and listing sections live on the
            {' '}
            <Link href="/" className="font-semibold text-blue-600 hover:underline">
              homepage
            </Link>
            . Dr. Jan Duffy focuses on divorce-related real estate—if you need a curated search tied to your timeline,
            equity questions, or court orders, start with a consultation rather than anonymous listing data alone.
          </p>

          <div className="rounded-2xl border border-blue-100 bg-blue-50/80 p-8">
            <h2 className="mb-3 text-xl font-semibold text-gray-900">Divorce inventory guides</h2>
            <ul className="mb-6 list-inside list-disc space-y-2 text-gray-700">
              <li>
                <Link href="/divorce-las-vegas-homes-for-sale" className="font-semibold text-blue-600 hover:underline">
                  Las Vegas homes for sale during divorce
                </Link>
              </li>
              <li>
                <Link href="/divorce-summerlin-homes-for-sale" className="font-semibold text-blue-600 hover:underline">
                  Summerlin homes for sale during divorce
                </Link>
              </li>
              <li>
                <Link href="/divorce-henderson-homes-for-sale" className="font-semibold text-blue-600 hover:underline">
                  Henderson homes for sale during divorce
                </Link>
              </li>
              <li>
                <Link href="/divorce-las-vegas-homes-sold" className="font-semibold text-blue-600 hover:underline">
                  Divorce Las Vegas homes sold
                </Link>
                {' '}
                ·
                {' '}
                <Link href="/divorce-las-vegas-homes-for-rent" className="font-semibold text-blue-600 hover:underline">
                  renting during divorce
                </Link>
                {' '}
                ·
                {' '}
                <Link href="/divorce-las-vegas-homes-for-sale-by-owner" className="font-semibold text-blue-600 hover:underline">
                  FSBO during divorce
                </Link>
              </li>
              <li>
                Review
                {' '}
                <Link href="/buying-home-after-divorce" className="font-semibold text-blue-600 hover:underline">
                  buying after divorce
                </Link>
                {' '}
                or
                {' '}
                <Link href="/selling-home-during-divorce" className="font-semibold text-blue-600 hover:underline">
                  selling during divorce
                </Link>
                .
              </li>
            </ul>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <CalendlyLink className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700">
                Schedule a call
              </CalendlyLink>
              <a href={SITE_PHONE_TEL} className="text-center font-semibold text-blue-700 hover:underline sm:text-left">
                {SITE_PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <p className="mt-8 text-sm text-gray-600">
            MLS data is subject to change. Dr. Jan Duffy, license #
            {REAL_ESTATE_LICENSE_NV}
            ,
            {' '}
            {BROKERAGE_NAME}
            .
          </p>

          <VisibleNapBlock className="mt-10" />
        </div>
      </div>
    </>
  );
}
