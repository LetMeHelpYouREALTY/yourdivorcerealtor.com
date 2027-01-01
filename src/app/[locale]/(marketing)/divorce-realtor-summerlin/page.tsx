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

type ISummerlinProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-realtor-summerlin';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Summerlin Divorce Realtor | Las Vegas (2027)',
    description:
      'Summerlin neutral divorce listing and buyout help—village comps, MLS timing, and equity clarity. Dr. Jan Duffy: (702) 500-1955.',
    keywords: 'divorce realtor Summerlin, Summerlin divorce realtor, Summerlin divorce home sale, divorce real estate Summerlin, divorce realtor Summerlin Las Vegas',
    alternates: { canonical, languages },
  };
}

export default async function Summerlin(props: ISummerlinProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const currentPath = '/divorce-realtor-summerlin';
  const summerlinFaqs = [
    {
      question: 'Do both spouses have to agree to list a Summerlin home during divorce?',
      answer:
        'Nevada community-property rules usually require both titled owners to sign listing and sale documents unless your decree or a court order authorizes one spouse to act. Dr. Jan Duffy coordinates signatures and timelines so MLS marketing does not stall.',
    },
    {
      question: 'How is a Summerlin home valued for property division?',
      answer:
        'Use recent closed sales in the same Summerlin village with similar living area, upgrades, and lot. A neutral CMA or appraisal supports buyout math; Dr. Jan Duffy documents comps for attorneys and mediators.',
    },
  ];
  const localBusinessSchema = generateLocalBusinessSchema('Summerlin');
  const serviceSchema = generateServiceSchema(
    'Summerlin Divorce Real Estate Services',
    'Divorce realtor Summerlin helping divorcing homeowners. Summerlin divorce home sale expert. Property division, home sales, and buyouts in Summerlin, Las Vegas.',
    'Summerlin',
  );
  const articleSchema = generateArticleSchema(
    'Divorce Realtor Summerlin',
    'Divorce realtor services for Summerlin homeowners: valuation, MLS listing, and buyouts during Nevada property division.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(summerlinFaqs);
  return (
    <>
      <StructuredData data={[localBusinessSchema, serviceSchema, articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Divorce Realtor Summerlin"
        heroSubhead="Summerlin Divorce Home Sale Expert"
        showHomeValue
        showCondoListings
        showFamilyHomes
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Who helps with divorce home sales in Summerlin?">
            <p>
              A Summerlin divorce realtor lines up village-level comps, net proceeds, and MLS timing so both sides can choose sell, buyout, or co-own without guesswork. Dr. Jan Duffy works across The Trails, The Paseos, and other villages—pair this page with our
              {' '}
              <Link href="/divorce-summerlin-homes-for-sale" className="text-blue-600 underline hover:text-blue-700">
                Summerlin homes for sale during divorce
              </Link>
              {' '}
              hub or call
              {' '}
              <a href={`tel:${SITE_PHONE_TEL}`} className="text-blue-600 underline hover:text-blue-700">
                {SITE_PHONE_DISPLAY}
              </a>
              {' '}
              for a confidential consult.
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Summerlin Divorce Real Estate Expertise</h2>
          <p>
            Summerlin is one of Las Vegas's premier master-planned communities, known for its quality of life, excellent amenities, and strong real estate values. When you're going through a divorce in Summerlin, you need a real estate professional who understands both the local market and the unique challenges of divorce transactions. Dr. Jan Duffy brings specialized expertise to Summerlin divorcing homeowners, ensuring your property transaction supports your overall divorce resolution.
          </p>

          <h3>Understanding the Summerlin Market</h3>
          <p>
            Summerlin's real estate market has unique characteristics that impact divorce transactions. The community's master-planned nature, amenities, and reputation all influence property values and market dynamics. Dr. Jan Duffy's deep knowledge of the Summerlin market ensures accurate valuations and informed decision-making for divorcing homeowners.
          </p>

          <h2>Summerlin Divorce Real Estate Services</h2>
          <p>
            Dr. Jan Duffy provides comprehensive divorce real estate services specifically tailored for Summerlin homeowners. Whether you're in The Trails, The Hills, The Paseos, or any other Summerlin village, she has the local expertise to guide you through your property transaction.
          </p>

          <h3>Home Valuation in Summerlin</h3>
          <p>
            Accurate home valuation is critical for property division during divorce. Dr. Jan Duffy provides comprehensive market analyses for Summerlin properties, using comparable sales within the community, current market conditions, and Summerlin-specific factors. Her valuations support fair property division negotiations and informed decision-making.
          </p>

          <h3>Summerlin Property Sales</h3>
          <p>
            Selling a home in Summerlin during divorce requires specialized expertise. Dr. Jan Duffy's divorce listing process is customized to address the unique challenges of divorce transactions while maximizing your property's value in the Summerlin market. She understands how to present Summerlin properties effectively, highlighting community amenities and quality of life features that make these properties desirable.
          </p>

          <h2>Why Summerlin Homeowners Choose Dr. Jan Duffy</h2>
          <p>
            Summerlin divorcing homeowners consistently choose Dr. Jan Duffy for her specialized expertise, local market knowledge, and compassionate service. Her approach addresses the unique challenges of divorce transactions while leveraging Summerlin's strong real estate market to achieve optimal outcomes.
          </p>

          <h3>Local Market Expertise</h3>
          <p>
            Dr. Jan Duffy's deep knowledge of the Summerlin real estate market ensures accurate valuations and effective marketing. She understands neighborhood trends, property values, and what makes Summerlin properties desirable to buyers. This local expertise is essential for achieving optimal outcomes in divorce real estate transactions.
          </p>

          <h3>Specialized Divorce Expertise</h3>
          <p>
            Beyond local market knowledge, Dr. Jan Duffy brings specialized expertise in divorce real estate. She understands the legal, financial, and emotional aspects of property division during divorce, ensuring your Summerlin property transaction supports your overall divorce resolution.
          </p>

          <h2>Browse Summerlin homes for sale during divorce</h2>
          <p>
            See live MLS inventory and dual Call/Schedule CTAs on
            {' '}
            <Link href="/divorce-summerlin-homes-for-sale" className="text-blue-600 underline hover:text-blue-700">divorce Summerlin homes for sale</Link>
            , or compare metro-wide
            {' '}
            <Link href="/divorce-las-vegas-homes-for-sale" className="text-blue-600 underline hover:text-blue-700">Las Vegas homes for sale during divorce</Link>
            .
          </p>

          <h2>Get Started with Summerlin Divorce Real Estate</h2>
          <p>
            If you're going through a divorce in Summerlin, don't wait to address your real estate situation. Schedule a confidential consultation with Dr. Jan Duffy today and learn how her specialized expertise can help you navigate property division, home sales, or buyouts in Summerlin. She's here to support you through this challenging time and help you move forward with confidence.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
