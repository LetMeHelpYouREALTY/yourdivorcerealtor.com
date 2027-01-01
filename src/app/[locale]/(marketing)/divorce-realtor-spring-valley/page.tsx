import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { DivorcePageTemplate } from '@/components/divorce/DivorcePageTemplate';
import { ExtractableAnswerBlock } from '@/components/seo/ExtractableAnswerBlock';
import { StructuredData } from '@/components/seo/StructuredData';
import { CONTENT_LAST_UPDATED, CONTENT_SEO_PASS_2027_01_MARKETING_LEAD, toSchemaDateTime } from '@/lib/content-dates';

import { generateLocaleAlternates, getCanonicalSiteUrl } from '@/lib/metadata';
import {
  generateArticleSchema,
  generateFAQPageSchema,
  generateLocalBusinessSchema,
  generateServiceSchema,
} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

type ISpringValleyProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-realtor-spring-valley';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Spring Valley Divorce Realtor | Las Vegas (2027)',
    description:
      'Spring Valley neutral divorce listing and buyout help—local comps, MLS timing, and equity clarity. Dr. Jan Duffy: (702) 500-1955.',
    keywords: 'Spring Valley Las Vegas divorce realtor, divorce real estate agent Spring Valley NV, selling house divorce Spring Valley, Las Vegas divorce property division',
    alternates: { canonical, languages },
  };
}

export default async function SpringValley(props: ISpringValleyProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const currentPath = '/divorce-realtor-spring-valley';
  const springValleyFaqs = [
    {
      question: 'Are Spring Valley divorce comps pulled from the whole valley?',
      answer:
        'No—use closed sales near your ZIP and housing type (single-family vs townhome). Blended Las Vegas medians can misstate equity for Spring Valley marital homes.',
    },
    {
      question: 'Can we list a Spring Valley home if one spouse moved out?',
      answer:
        'Occupancy alone does not remove signature requirements. Dr. Jan Duffy coordinates access, staging, and offers so the out-spouse stays informed per your decree.',
    },
  ];
  const localBusinessSchema = generateLocalBusinessSchema('Spring Valley');
  const serviceSchema = generateServiceSchema(
    'Spring Valley Divorce Real Estate Services',
    'Spring Valley Las Vegas divorce realtor helping with property division, selling houses during divorce, and neutral representation.',
    'Spring Valley',
  );
  const articleSchema = generateArticleSchema(
    'Spring Valley Las Vegas Divorce Realtor',
    'Divorce real estate services for Spring Valley homeowners.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(springValleyFaqs);
  return (
    <>
      <StructuredData data={[localBusinessSchema, serviceSchema, articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Spring Valley Las Vegas Divorce Realtor"
        heroSubhead="Divorce Real Estate Agent Spring Valley NV"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Who is the divorce realtor for Spring Valley?">
            <p>
              Spring Valley sellers need tract-level comps and net sheets before they pick sell, buyout, or defer. Dr. Jan Duffy maps MLS timing with your mediation dates—see
              {' '}
              <Link href="/divorce-las-vegas-homes-for-sale" className="text-blue-600 underline hover:text-blue-700">
                Las Vegas homes for sale during divorce
              </Link>
              {' '}
              or call
              {' '}
              <a href={`tel:${SITE_PHONE_TEL}`} className="text-blue-600 underline hover:text-blue-700">
                {SITE_PHONE_DISPLAY}
              </a>
              .
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Spring Valley Divorce Real Estate Expertise</h2>
          <p>
            Spring Valley offers diverse housing options and convenient location within Las Vegas. When going through divorce in Spring Valley, you need specialized real estate expertise. Dr. Jan Duffy provides comprehensive divorce real estate services for Spring Valley homeowners, ensuring your property transaction supports your overall divorce resolution.
          </p>

          <h3>Understanding Spring Valley&apos;s Market</h3>
          <p>
            Spring Valley&apos;s diverse neighborhoods and convenient location create unique market dynamics. Dr. Jan Duffy&apos;s knowledge of Spring Valley ensures accurate valuations and effective transactions.
          </p>

          <h2>Spring Valley Divorce Services</h2>
          <p>
            Dr. Jan Duffy provides comprehensive divorce real estate services for Spring Valley homeowners, including accurate valuations, specialized listing processes, and property division assistance.
          </p>

          <h2>Why Choose Dr. Jan Duffy</h2>
          <p>
            Spring Valley divorcing homeowners choose Dr. Jan Duffy for specialized expertise and local market knowledge. Schedule a consultation today.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
