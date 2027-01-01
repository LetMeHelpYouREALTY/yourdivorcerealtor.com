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

type IMediatorProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-mediator-resources';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Mediator Real Estate Resources (2027) | Dr. Jan Duffy',
    description:
      'Neutral Las Vegas home valuations and market data for divorce mediators. Dr. Jan Duffy supports Clark County mediation with documented comps and transaction feasibility. Call (702) 500-1955',
    keywords: 'divorce mediator resources, mediator real estate, divorce mediation property',
    alternates: { canonical, languages },
  };
}

export default async function MediatorResources(props: IMediatorProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/divorce-mediator-resources';
  const mediatorFaqs = [
    {
      question: 'What real estate information helps divorce mediation in Nevada?',
      answer:
        'Neutral home valuations, net proceeds worksheets, and MLS feasibility notes give parties shared facts for sell-versus-buyout decisions. Dr. Jan Duffy provides documented comps mediators can circulate.',
    },
    {
      question: 'Can a mediator request a joint valuation session?',
      answer:
        'Yes. Dr. Jan Duffy can meet with both parties and counsel to review market data, timelines, and listing requirements without advocating for either spouse.',
    },
  ];
  const serviceSchema = generateServiceSchema(
    'Divorce Mediator Resources Services',
    'Resources for divorce mediators working on cases involving real estate. Property information and analysis for productive mediation.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );
  const articleSchema = generateArticleSchema(
    'Divorce Mediator Real Estate Resources',
    'Real estate resources for divorce mediators in Las Vegas and Clark County.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(mediatorFaqs);

  return (
    <>
      <StructuredData data={[serviceSchema, articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Divorce Mediator Real Estate Resources"
        heroSubhead="Supporting Productive Mediation"
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="What real estate information helps divorce mediation in Nevada?">
            <p>
              Neutral home valuations, net proceeds worksheets, and MLS feasibility notes give parties shared facts for sell-versus-buyout decisions. Dr. Jan Duffy provides documented comps mediators can circulate.
              {' '}
              Call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              .
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">
          <h2>Real estate data for Nevada divorce mediators</h2>
          <p>
            Mediation stalls when spouses argue over value instead of options. Supply neutral comps and net sheets from
            {' '}
            <Link href="/divorce-home-valuation" className="text-blue-600 underline hover:text-blue-700">
              divorce home valuation
            </Link>
            {' '}
            services or call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">
              {SITE_PHONE_DISPLAY}
            </a>
            {' '}
            to coordinate a joint market review for your Clark County case.
          </p>
          <h2>Supporting Divorce Mediation</h2>
          <p>
            For cases involving mediation, Dr. Jan Duffy provides real estate expertise that supports productive mediation sessions. She can provide valuations, market analyses, and transaction information that helps parties make informed decisions during mediation, supporting your mediation process and helping parties reach agreements.
          </p>

          <h3>Mediation Support Services</h3>
          <p>
            Dr. Jan Duffy provides property valuations, market analyses, and transaction information that supports productive mediation. Her expertise helps parties understand their options and make informed decisions.
          </p>

          <h2>Get Mediation Support</h2>
          <p>
            If you&apos;re a divorce mediator working on cases involving real estate, Dr. Jan Duffy can provide the expertise and information you need to support productive mediation sessions. Contact her today.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
