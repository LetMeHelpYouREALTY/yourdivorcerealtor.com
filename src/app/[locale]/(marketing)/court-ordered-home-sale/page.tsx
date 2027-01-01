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
  generateServiceSchema,

} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

type ICourtOrderedProps = {
  params: Promise<{ locale: string }>;
};

const path = '/court-ordered-home-sale';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Court-Ordered Home Sale Divorce | Nevada (2027)',
    description: 'Clark County court-ordered listings need neutral agents and hard deadlines. Call (702) 500-1955 to execute your divorce sale order without delays.',
    keywords: 'court ordered home sale, divorce court order sale, las vegas court ordered sale',
    alternates: { canonical, languages },
  };
}

export default async function CourtOrderedSale(props: ICourtOrderedProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/court-ordered-home-sale';
  const courtSaleFaqs = [
    {
      question: 'What does a court-ordered home sale include in Nevada?',
      answer: 'Orders often name a listing agent, set list-price parameters, reporting deadlines, and how net proceeds are paid into escrow or trust. The broker must document compliance for the family law judge.',
    },
    {
      question: 'Can spouses still reject offers on a court-ordered listing?',
      answer: 'Unless the order says otherwise, reasonable offers within the judge\'s guidelines should be accepted or presented with a documented reason for denial. Your attorney interprets the specific Clark County order.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Court-Ordered Home Sale in Divorce',
    'Expert handling of court-ordered home sales in divorce. We handle court orders with strict compliance and professional service.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(courtSaleFaqs);
  const serviceSchema = generateServiceSchema(
    'Court-Ordered Home Sale Services',
    'Expert handling of court-ordered home sales in divorce. Strict compliance and professional service.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Court-Ordered Home Sale in Divorce"
        heroSubhead="We Handle Court Orders"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="How does a court-ordered home sale work in Las Vegas?">
            <p>
              A family court judge sets listing terms, deadlines, and disbursement rules; the appointed broker markets the home and reports back to counsel. If one spouse stalled the sale, read
              {' '}
              <Link href="/one-spouse-wont-sell-house-divorce" className="text-blue-600 underline hover:text-blue-700">when a spouse won&apos;t sell</Link>
              {' '}
              and call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              so Dr. Jan Duffy fulfills the Clark County order on schedule.
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Understanding Court-Ordered Home Sales</h2>
          <p>
            When courts order home sales as part of divorce proceedings, strict compliance is required. Court orders may specify timelines, pricing requirements, or other conditions that must be followed exactly. Dr. Jan Duffy has extensive experience with court-ordered sales, ensuring all court directives are followed while maximizing your property's value and ensuring timely closings.
          </p>

          <h3>The Importance of Compliance</h3>
          <p>
            Court orders must be followed exactly. Non-compliance can result in legal consequences and delays. Dr. Jan Duffy ensures strict compliance with all court directives while working efficiently to meet requirements.
          </p>

          <h2>Court-Appointed Service</h2>
          <p>
            When court-appointed, Dr. Jan Duffy provides neutral, professional service that ensures court orders are followed exactly. Her experience with court-appointed transactions makes her uniquely qualified for these situations.
          </p>

          <h3>Neutral Representation</h3>
          <p>
            Court-appointed service requires strict neutrality. Dr. Jan Duffy provides equal treatment to all parties, ensuring fair outcomes while maintaining compliance with court directives.
          </p>

          <h3>Compliance and Documentation</h3>
          <p>
            Court-ordered sales require strict compliance and comprehensive documentation. Dr. Jan Duffy ensures all requirements are met and provides detailed documentation that supports compliance and transparency.
          </p>

          <h2>The Court-Ordered Sale Process</h2>
          <p>
            Court-ordered sales follow a structured process designed to ensure compliance while maximizing property value and ensuring timely closings.
          </p>

          <h3>Understanding Court Orders</h3>
          <p>
            Dr. Jan Duffy carefully reviews court orders to understand all requirements, including timelines, pricing, and other conditions. This understanding ensures compliance from the start.
          </p>

          <h3>Coordination with Attorneys</h3>
          <p>
            Court-ordered sales require close coordination with attorneys. Dr. Jan Duffy works seamlessly with legal counsel to ensure the sale process supports compliance with court orders.
          </p>

          <h3>Timeline Management</h3>
          <p>
            Court orders often specify strict timelines. Dr. Jan Duffy manages these timelines carefully, ensuring all deadlines are met while working efficiently to complete the sale.
          </p>

          <h2>Get Court-Ordered Sale Help Today</h2>
          <p>
            Court-ordered sales require specialized expertise and strict compliance. Dr. Jan Duffy provides the experience and professionalism you need to navigate these sales successfully. Schedule a consultation today and learn how she can help you comply with court orders while achieving optimal outcomes.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
