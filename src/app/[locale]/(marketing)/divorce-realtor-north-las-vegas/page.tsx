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

type INorthLasVegasProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-realtor-north-las-vegas';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'North Las Vegas Divorce Realtor | Las Vegas (2027)',
    description:
      'North Las Vegas neutral divorce listing and buyout help—local comps, MLS timing, and equity clarity. Dr. Jan Duffy: (702) 500-1955.',
    keywords: 'divorce home sale North Las Vegas, North Las Vegas divorce realtor, divorce realtor North Las Vegas, North Las Vegas divorce real estate, divorce real estate agent North Las Vegas',
    alternates: { canonical, languages },
  };
}

export default async function NorthLasVegas(props: INorthLasVegasProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const currentPath = '/divorce-realtor-north-las-vegas';
  const northLasVegasFaqs = [
    {
      question: 'Do North Las Vegas divorce comps differ from Las Vegas city limits?',
      answer:
        'Yes—Aliante, Eldorado, and older North LV pockets trade differently. Match ZIP and housing type when you value the marital home or set a list price.',
    },
    {
      question: 'What if only one spouse wants to sell the North Las Vegas home?',
      answer:
        'Nevada courts can order a sale when spouses deadlock. Document market value and carrying costs early so mediation or motions are based on numbers, not stale Zestimates.',
    },
  ];
  const localBusinessSchema = generateLocalBusinessSchema('North Las Vegas');
  const serviceSchema = generateServiceSchema(
    'North Las Vegas Divorce Real Estate Services',
    'Divorce home sale North Las Vegas expert. North Las Vegas divorce realtor helping divorcing homeowners with property division, home sales, and buyouts.',
    'North Las Vegas',
  );
  const articleSchema = generateArticleSchema(
    'North Las Vegas Divorce Realtor',
    'Divorce real estate services for North Las Vegas homeowners.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(northLasVegasFaqs);
  return (
    <>
      <StructuredData data={[localBusinessSchema, serviceSchema, articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="North Las Vegas Divorce Realtor"
        heroSubhead="Divorce Home Sale North Las Vegas - Expert Guidance"
        showHomeValue
        showFamilyHomes
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Who handles divorce home sales in North Las Vegas?">
            <p>
              North Las Vegas divorces need submarket comps—master plans and legacy neighborhoods do not price alike. Dr. Jan Duffy builds net sheets for buyout talks; see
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

          <h2>North Las Vegas Divorce Real Estate Expertise</h2>
          <p>
            North Las Vegas offers diverse neighborhoods and affordable housing options, making it an attractive area for many families. When you&apos;re going through a divorce in North Las Vegas, you need a real estate professional who understands both the local market and the unique challenges of divorce transactions. Dr. Jan Duffy brings specialized expertise to North Las Vegas divorcing homeowners, ensuring your property transaction supports your overall divorce resolution.
          </p>

          <h3>Understanding the North Las Vegas Market</h3>
          <p>
            North Las Vegas&apos;s real estate market offers diverse options from affordable starter homes to newer developments. Understanding these market dynamics is essential for accurate valuations and effective transactions. Dr. Jan Duffy&apos;s knowledge of the North Las Vegas market ensures you receive accurate information and effective service.
          </p>

          <h2>North Las Vegas Divorce Real Estate Services</h2>
          <p>
            Dr. Jan Duffy provides comprehensive divorce real estate services for North Las Vegas homeowners. Her specialized approach addresses the unique challenges of divorce transactions while leveraging local market knowledge to achieve optimal outcomes.
          </p>

          <h3>Home Valuation in North Las Vegas</h3>
          <p>
            Accurate home valuation is critical for property division during divorce. Dr. Jan Duffy provides comprehensive market analyses for North Las Vegas properties, considering neighborhood factors, market conditions, and property specifics. Her valuations support fair property division negotiations.
          </p>

          <h3>Property Sales in North Las Vegas</h3>
          <p>
            Selling a home in North Las Vegas during divorce requires specialized expertise. Dr. Jan Duffy&apos;s divorce listing process is customized to address divorce transaction challenges while maximizing your property&apos;s value in the North Las Vegas market.
          </p>

          <h2>Why North Las Vegas Homeowners Choose Dr. Jan Duffy</h2>
          <p>
            North Las Vegas divorcing homeowners choose Dr. Jan Duffy for her specialized expertise, local market knowledge, and compassionate service. Her approach ensures your property transaction supports your overall divorce resolution.
          </p>

          <h2>Get Started Today</h2>
          <p>
            If you&apos;re going through a divorce in North Las Vegas, schedule a confidential consultation with Dr. Jan Duffy today and learn how her specialized expertise can help you navigate property division and home sales.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
