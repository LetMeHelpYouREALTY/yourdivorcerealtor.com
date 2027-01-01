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

type IExpertWitnessProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-real-estate-expert-witness';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Real Estate Expert Witness Services (2027) | Dr. Jan Duffy',
    description: 'Clark County divorce trials need credible value testimony. Dr. Jan Duffy provides Las Vegas real estate expert witness support—call before your hearing date. Call (702) 500-1955',
    keywords: 'divorce real estate expert witness, expert witness real estate, court testimony real estate',
    alternates: { canonical, languages },
  };
}

export default async function ExpertWitness(props: IExpertWitnessProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/divorce-real-estate-expert-witness';
  const witnessFaqs = [
    {
      question: 'When is a real estate expert witness used in divorce court?',
      answer: 'Attorneys retain experts when spouses dispute market value, days-on-market strategy, or whether a buyout is feasible. Testimony should rely on documented comps and brokerage standards accepted in Clark County family courts.',
    },
    {
      question: 'What should attorneys prepare before expert testimony?',
      answer: 'Share appraisals, CMAs, listing history, inspection reports, and the marital settlement draft. Dr. Jan Duffy reviews Nevada market data and prepares opinions tied to the property\'s actual condition and submarket.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Divorce Real Estate Expert Witness Services',
    'Expert witness services for divorce cases involving real estate in Las Vegas. Professional testimony on property values and market conditions.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(witnessFaqs);
  const serviceSchema = generateServiceSchema(
    'Expert Witness Services',
    'Expert witness services for divorce cases involving real estate. Professional testimony on property values and market conditions.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Divorce Real Estate Expert Witness Services"
        heroSubhead="Professional Testimony for Your Case"
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Who provides real estate expert witness testimony in Las Vegas divorces?">
            <p>
              Licensed brokers with documented valuation methods can testify when property value is contested in Clark County. Coordinate with your attorney and review
              {' '}
              <Link href="/divorce-appraisal-services" className="text-blue-600 underline hover:text-blue-700">divorce appraisal coordination</Link>
              {' '}
              —then call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              to brief Dr. Jan Duffy on your case timeline.
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Expert Witness Services for Divorce Cases</h2>
          <p>
            When court involvement is necessary in divorce cases involving real estate, expert witness testimony can be valuable. Dr. Jan Duffy provides expert witness services, offering professional testimony on property values, market conditions, and transaction feasibility. Her expertise and credibility make her a valuable resource in contested divorce cases, supporting your legal strategy with professional, defensible opinions.
          </p>

          <h3>When Expert Testimony is Needed</h3>
          <p>
            Expert testimony is often needed when property values are contested, when market conditions are questioned, or when transaction feasibility is in dispute. Dr. Jan Duffy's expert testimony provides credible, professional opinions that support your case.
          </p>

          <h2>Expert Witness Qualifications</h2>
          <p>
            Dr. Jan Duffy's specialized expertise, professional experience, and comprehensive knowledge of the Las Vegas real estate market qualify her as an expert witness. Her testimony is credible, defensible, and supports your legal case.
          </p>

          <h2>Get Expert Witness Services</h2>
          <p>
            If you need expert witness testimony for your divorce case, Dr. Jan Duffy is here to help. Contact her today to discuss your case and learn how her expert testimony can support your legal strategy.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
