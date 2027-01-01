import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { DivorcePageTemplate } from '@/components/divorce/DivorcePageTemplate';
import { ExtractableAnswerBlock } from '@/components/seo/ExtractableAnswerBlock';
import { StructuredData } from '@/components/seo/StructuredData';
import { CONTENT_LAST_UPDATED, CONTENT_SEO_PASS_2027_01_LEAD, toSchemaDateTime } from '@/lib/content-dates';
import { generateLocaleAlternates, getCanonicalSiteUrl } from '@/lib/metadata';
import {
  generateArticleSchema,
  generateFAQPageSchema,
  generateServiceSchema,

} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

type IAppraisalProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-appraisal-services';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Appraisal Las Vegas | Services & Equity (2027)',
    description: 'Neutral divorce appraisal Las Vegas: licensed comp analysis, condition notes, and buyout equity math. Call (702) 500-1955 before you sign a settlement number.',
    keywords: 'divorce appraisal, property appraisal divorce, las vegas divorce appraisal',
    alternates: { canonical, languages },
  };
}

export default async function AppraisalServices(props: IAppraisalProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/divorce-appraisal-services';
  const appraisalFaqs = [
    {
      question: 'Why order a divorce appraisal instead of using an online estimate?',
      answer: 'Online estimates miss condition, upgrades, and Clark County comp adjustments. A purpose-built valuation supports mediation, buyout math, and testimony if your Las Vegas case needs a documented market value.',
    },
    {
      question: 'Who hires the appraiser in a Nevada divorce sale?',
      answer: 'Spouses may agree on one neutral expert, or each side may retain separate opinions. Dr. Jan Duffy aligns brokerage pricing with the appraisal so listing strategy and equity split use the same facts.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Divorce Appraisal Services Las Vegas',
    'Professional divorce appraisal services in Las Vegas. Accurate property valuations for property division and court proceedings.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(appraisalFaqs);
  const serviceSchema = generateServiceSchema(
    'Divorce Appraisal Services',
    'Professional divorce appraisal services in Las Vegas. Accurate property valuations for property division and court proceedings.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Divorce Appraisal Services Las Vegas"
        heroSubhead="Accurate Valuations for Property Division"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="When do Las Vegas divorces need a professional appraisal?">
            <p>
              Appraisals matter when spouses disagree on value, a buyout needs defensible equity, or a decree references market price instead of an estimate. Start with a
              {' '}
              <Link href="/divorce-home-valuation" className="text-blue-600 underline hover:text-blue-700">prenegotiation home valuation</Link>
              {' '}
              and call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              so Dr. Jan Duffy coordinates comps and listing strategy across Clark County.
            </p>
          </ExtractableAnswerBlock>
        )}
      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Professional Divorce Appraisal Services</h2>
          <p>
            Accurate property appraisals are essential for property division during divorce. Dr. Jan Duffy provides comprehensive appraisal services specifically designed for divorce situations, ensuring you have accurate, defensible valuations that support property division negotiations and court proceedings.
          </p>

          <h3>Why Professional Appraisals Matter</h3>
          <p>
            Professional appraisals provide credible, defensible valuations that support property division negotiations and court proceedings. Dr. Jan Duffy's appraisals are thorough, well-documented, and court-ready.
          </p>

          <h2>Appraisal Process</h2>
          <p>
            Dr. Jan Duffy's appraisal process is comprehensive and designed to provide accurate, defensible valuations. She uses multiple methods and considers all relevant factors to ensure accuracy.
          </p>

          <h2>Get Appraisal Services Today</h2>
          <p>
            Accurate appraisals are essential for fair property division. Schedule a consultation with Dr. Jan Duffy today and get the professional appraisal services you need for your divorce case.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
