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

type ICentennialHillsProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-realtor-centennial-hills';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Centennial Hills Divorce Realtor | Las Vegas (2027)',
    description:
      'Centennial Hills neutral divorce listing and buyout help—local comps, MLS timing, and equity clarity. Dr. Jan Duffy: (702) 500-1955.',
    keywords: 'Centennial Hills Las Vegas divorce realtor, divorce real estate agent Centennial Hills NV, selling house divorce Centennial Hills, northwest Las Vegas divorce realtor',
    alternates: { canonical, languages },
  };
}

export default async function CentennialHills(props: ICentennialHillsProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const currentPath = '/divorce-realtor-centennial-hills';
  const centennialFaqs = [
    {
      question: 'Are Centennial Hills divorce home values different from Summerlin comps?',
      answer:
        'Yes—buyers pay for village amenities, schools access, and commute patterns. Use closed sales inside Centennial Hills or the same master plan, not mixed northwest averages, when you split equity.',
    },
    {
      question: 'Can we sell a Centennial Hills home before divorce is final?',
      answer:
        'Often yes with both signatures or a court order. Dr. Jan Duffy drafts listing terms that match your settlement deadlines so neither side is surprised at closing.',
    },
  ];
  const localBusinessSchema = generateLocalBusinessSchema('Centennial Hills');
  const serviceSchema = generateServiceSchema(
    'Centennial Hills Divorce Real Estate Services',
    'Centennial Hills Las Vegas divorce realtor helping with home valuations, selling house during divorce, and property division.',
    'Centennial Hills',
  );
  const articleSchema = generateArticleSchema(
    'Centennial Hills Las Vegas Divorce Realtor',
    'Divorce real estate services for Centennial Hills homeowners in northwest Las Vegas.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(centennialFaqs);
  return (
    <>
      <StructuredData data={[localBusinessSchema, serviceSchema, articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Centennial Hills Las Vegas Divorce Realtor"
        heroSubhead="Divorce Real Estate Agent Centennial Hills NV"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Who is the divorce realtor for Centennial Hills?">
            <p>
              Centennial Hills divorces need northwest Las Vegas comps—not blended valley averages—so buyout offers match what buyers actually pay. Dr. Jan Duffy documents net sheets and MLS timing; review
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
              {' '}
              to line up listing steps with your attorney.
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Centennial Hills Divorce Real Estate Expertise</h2>
          <p>
            Centennial Hills offers newer developments and communities in northwest Las Vegas. When going through divorce in Centennial Hills, you need specialized real estate expertise. Dr. Jan Duffy provides comprehensive divorce real estate services for Centennial Hills homeowners.
          </p>

          <h2>Centennial Hills Divorce Services</h2>
          <p>
            Dr. Jan Duffy provides comprehensive divorce real estate services for Centennial Hills homeowners, ensuring your property transaction supports your overall divorce resolution.
          </p>

          <h2>Get Started Today</h2>
          <p>
            Schedule a confidential consultation with Dr. Jan Duffy to discuss your Centennial Hills property.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
