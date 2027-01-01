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

type ISouthernHighlandsProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-realtor-southern-highlands';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Southern Highlands Divorce Realtor | Las Vegas (2027)',
    description:
      'Southern Highlands neutral divorce listing and buyout help—local comps, MLS timing, and equity clarity. Dr. Jan Duffy: (702) 500-1955.',
    keywords: 'Southern Highlands Las Vegas divorce realtor, divorce real estate agent Southern Highlands NV, luxury divorce realtor Las Vegas, selling house divorce Southern Highlands',
    alternates: { canonical, languages },
  };
}

export default async function SouthernHighlands(props: ISouthernHighlandsProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const currentPath = '/divorce-realtor-southern-highlands';
  const southernHighlandsFaqs = [
    {
      question: 'Do luxury Southern Highlands homes need bespoke comps?',
      answer:
        'Yes—lot size, guard-gated premiums, and custom finishes move value. Use closed sales inside Southern Highlands with similar square footage and view lines, not broad Las Vegas luxury averages.',
    },
    {
      question: 'How do you keep a Southern Highlands divorce listing discreet?',
      answer:
        'Dr. Jan Duffy uses appointment-only showings, secure document handling, and clear signatory rules so marketing does not amplify conflict between spouses.',
    },
  ];
  const localBusinessSchema = generateLocalBusinessSchema('Southern Highlands');
  const serviceSchema = generateServiceSchema(
    'Southern Highlands Divorce Real Estate Services',
    'Southern Highlands Las Vegas divorce realtor specializing in luxury home sales during divorce, fair buyouts, and neutral representation.',
    'Southern Highlands',
  );
  const articleSchema = generateArticleSchema(
    'Southern Highlands Las Vegas Divorce Realtor',
    'Divorce real estate services for Southern Highlands homeowners.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(southernHighlandsFaqs);
  return (
    <>
      <StructuredData data={[localBusinessSchema, serviceSchema, articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Southern Highlands Las Vegas Divorce Realtor"
        heroSubhead="Divorce Real Estate Agent Southern Highlands NV"
        showHomeValue
        showCondoListings
        showFamilyHomes
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Who handles luxury divorce sales in Southern Highlands?">
            <p>
              Southern Highlands marital homes need gated-community comps and tight showing protocols. Dr. Jan Duffy documents value for buyout talks—pair with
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

          <h2>Southern Highlands Divorce Real Estate Expertise</h2>
          <p>
            Southern Highlands is a premier master-planned community known for luxury homes and excellent amenities. When going through divorce in Southern Highlands, you need specialized real estate expertise. Dr. Jan Duffy provides comprehensive divorce real estate services for Southern Highlands homeowners.
          </p>

          <h2>Southern Highlands Divorce Services</h2>
          <p>
            Dr. Jan Duffy provides comprehensive divorce real estate services for Southern Highlands homeowners, ensuring your property transaction supports your overall divorce resolution.
          </p>

          <h2>Get Started Today</h2>
          <p>
            Schedule a confidential consultation with Dr. Jan Duffy to discuss your Southern Highlands property.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
