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

type IMountainsEdgeProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-realtor-mountains-edge';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Mountains Edge Divorce Realtor | Las Vegas (2027)',
    description:
      'Mountains Edge neutral divorce listing and buyout help—local comps, MLS timing, and equity clarity. Dr. Jan Duffy: (702) 500-1955.',
    keywords: 'Mountains Edge Las Vegas divorce realtor, divorce real estate agent Mountains Edge NV, selling house divorce Mountains Edge, southwest Las Vegas divorce agent',
    alternates: { canonical, languages },
  };
}

export default async function MountainsEdge(props: IMountainsEdgeProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const currentPath = '/divorce-realtor-mountains-edge';
  const mountainsEdgeFaqs = [
    {
      question: 'Do newer Mountains Edge builds need different comps than resale homes?',
      answer:
        'Yes—match build year, elevation upgrades, and HOA bundles. New construction nearby can pressure resale pricing; Dr. Jan Duffy tracks both when you set list price or buyout value.',
    },
    {
      question: 'How soon can we close a Mountains Edge sale during divorce?',
      answer:
        'Timeline depends on buyer financing, HOA docs, and whether both spouses sign. Build buffer past mediation dates so a delayed closing does not breach your decree.',
    },
  ];
  const localBusinessSchema = generateLocalBusinessSchema('Mountains Edge');
  const serviceSchema = generateServiceSchema(
    'Mountains Edge Divorce Real Estate Services',
    'Mountains Edge Las Vegas divorce realtor supporting homeowners with valuations, listings, and property division during divorce.',
    'Mountains Edge',
  );
  const articleSchema = generateArticleSchema(
    'Mountains Edge Las Vegas Divorce Realtor',
    'Divorce real estate services for Mountains Edge homeowners.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(mountainsEdgeFaqs);
  return (
    <>
      <StructuredData data={[localBusinessSchema, serviceSchema, articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Mountains Edge Las Vegas Divorce Realtor"
        heroSubhead="Divorce Real Estate Agent Mountains Edge NV"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Who helps with divorce sales in Mountains Edge?">
            <p>
              Mountains Edge sellers need southwest Las Vegas comps with HOA and elevation adjustments. Dr. Jan Duffy prepares net sheets for buyout talks—see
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

          <h2>Mountains Edge Divorce Real Estate Expertise</h2>
          <p>
            Mountains Edge is a master-planned community in southwest Las Vegas offering newer homes and family amenities. When going through divorce in Mountains Edge, you need specialized real estate expertise. Dr. Jan Duffy provides comprehensive divorce real estate services for Mountains Edge homeowners.
          </p>

          <h2>Mountains Edge Divorce Services</h2>
          <p>
            Dr. Jan Duffy provides comprehensive divorce real estate services for Mountains Edge homeowners, ensuring your property transaction supports your overall divorce resolution.
          </p>

          <h2>Get Started Today</h2>
          <p>
            Schedule a confidential consultation with Dr. Jan Duffy to discuss your Mountains Edge property.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
