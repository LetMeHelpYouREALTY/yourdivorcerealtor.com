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

type IAlianteProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-realtor-aliante';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Aliante Divorce Realtor | Las Vegas (2027)',
    description:
      'Aliante neutral divorce listing and buyout help—local comps, MLS timing, and equity clarity. Dr. Jan Duffy: (702) 500-1955.',
    keywords: 'Aliante North Las Vegas divorce realtor, divorce real estate agent Aliante NV, selling house divorce Aliante, North Las Vegas divorce property specialist',
    alternates: { canonical, languages },
  };
}

export default async function Aliante(props: IAlianteProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const currentPath = '/divorce-realtor-aliante';
  const alianteFaqs = [
    {
      question: 'Do Aliante village amenities affect divorce list price?',
      answer:
        'Pool, golf, and HOA dues change what buyers pay net of fees. Dr. Jan Duffy models carrying costs so buyout math matches what each spouse would actually net at closing.',
    },
    {
      question: 'Can we market an Aliante home while divorce is pending?',
      answer:
        'Often yes with both signatures or a court order. Listing paperwork should mirror settlement deadlines so neither side is surprised by possession dates.',
    },
  ];
  const localBusinessSchema = generateLocalBusinessSchema('Aliante');
  const serviceSchema = generateServiceSchema(
    'Aliante Divorce Real Estate Services',
    'Aliante North Las Vegas divorce realtor guiding homeowners through property division, buyouts, and home sales during divorce.',
    'Aliante',
  );
  const articleSchema = generateArticleSchema(
    'Aliante North Las Vegas Divorce Realtor',
    'Divorce real estate services for Aliante homeowners.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(alianteFaqs);
  return (
    <>
      <StructuredData data={[localBusinessSchema, serviceSchema, articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Aliante North Las Vegas Divorce Realtor"
        heroSubhead="Divorce Real Estate Agent Aliante NV"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Who handles divorce listings in Aliante?">
            <p>
              Aliante divorces need North Las Vegas master-plan comps—not older North LV pockets miles away. Dr. Jan Duffy documents net proceeds for both attorneys; browse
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

          <h2>Aliante Divorce Real Estate Expertise</h2>
          <p>
            Aliante is a master-planned community in North Las Vegas offering neighborhoods. When going through divorce in Aliante, you need specialized real estate expertise. Dr. Jan Duffy provides comprehensive divorce real estate services for Aliante homeowners.
          </p>

          <h2>Aliante Divorce Services</h2>
          <p>
            Dr. Jan Duffy provides comprehensive divorce real estate services for Aliante homeowners, ensuring your property transaction supports your overall divorce resolution.
          </p>

          <h2>Get Started Today</h2>
          <p>
            Schedule a confidential consultation with Dr. Jan Duffy to discuss your Aliante property.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
