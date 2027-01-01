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

type IAttorneyCollabProps = {
  params: Promise<{ locale: string }>;
};

const path = '/family-law-attorney-collaboration';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Family Law Real Estate Specialist | Collaborative Divorce Real Estate | Dr. Jan Duffy (2027)',
    description:
      'Collaborative divorce real estate for Nevada family law practices—neutral valuations, MLS coordination, and expert witness support. Contact Dr. Jan Duffy for referrals. Call (702) 500-1955',
    keywords: 'family law real estate specialist, collaborative divorce real estate, real estate expert family law, divorce attorney collaboration, family law attorney real estate coordination',
    alternates: { canonical, languages },
  };
}

export default async function AttorneyCollaboration(props: IAttorneyCollabProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/family-law-attorney-collaboration';
  const collabFaqs = [
    {
      question: 'How does Dr. Jan Duffy collaborate with family law attorneys?',
      answer:
        'She delivers court-ready valuations, transaction timelines, and neutral listing coordination that align with your legal strategy and keep Clark County divorce clients informed.',
    },
    {
      question: 'Can attorneys refer clients for collaborative divorce real estate?',
      answer:
        'Yes. Referrals include valuations, buyout support, court-ordered sales, and expert witness testimony with documented communication to counsel throughout the process.',
    },
  ];
  const serviceSchema = generateServiceSchema(
    'Family Law Attorney Collaboration Services',
    'Family law real estate specialist collaborating with attorneys. Collaborative divorce real estate services. Expert coordination, property valuations, and transaction support for family law cases.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );
  const articleSchema = generateArticleSchema(
    'Working with Family Law Attorneys on Divorce Property',
    'Collaborative divorce real estate coordination for Nevada family law attorneys.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(collabFaqs);

  return (
    <>
      <StructuredData data={[serviceSchema, articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Working with Family Law Attorneys on Divorce Property"
        heroSubhead="Professional Collaboration for Your Clients"
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="How does Dr. Jan Duffy collaborate with family law attorneys?">
            <p>
              She delivers court-ready valuations, transaction timelines, and neutral listing coordination that align with your legal strategy and keep Clark County divorce clients informed.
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
          <h2>Collaborative real estate support for Nevada family law counsel</h2>
          <p>
            Clark County divorce files move faster when home values, listing dates, and signatures are documented for both parties. Partner through
            {' '}
            <Link href="/attorney-resources" className="text-blue-600 underline hover:text-blue-700">
              attorney resources
            </Link>
            {' '}
            and
            {' '}
            <Link href="/divorce-real-estate-expert-witness" className="text-blue-600 underline hover:text-blue-700">
              expert witness services
            </Link>
            , or call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">
              {SITE_PHONE_DISPLAY}
            </a>
            {' '}
            to discuss a client referral.
          </p>
          <h2>Professional Collaboration with Family Law Attorneys</h2>
          <p>
            Divorce cases involving real estate require collaboration between family law attorneys and real estate professionals. Dr. Jan Duffy works seamlessly with family law attorneys throughout Las Vegas, providing property valuations, market analyses, and transaction coordination that supports your legal strategy and ensures comprehensive support for your clients.
          </p>

          <h3>Why Collaboration Matters</h3>
          <p>
            Effective collaboration ensures your clients receive comprehensive support during divorce. Real estate expertise complements legal representation, ensuring property transactions support overall divorce resolution and legal strategies.
          </p>

          <h2>Services for Attorneys</h2>
          <p>
            Dr. Jan Duffy provides a range of services specifically designed to support family law attorneys and their clients during divorce proceedings involving real estate.
          </p>

          <h3>Property Valuations</h3>
          <p>
            Accurate property valuations are essential for property division negotiations and court proceedings. Dr. Jan Duffy provides comprehensive, court-ready valuations that support your legal strategy.
          </p>

          <h3>Expert Witness Services</h3>
          <p>
            When court involvement is necessary, Dr. Jan Duffy can serve as an expert witness, providing professional testimony on property values and market conditions.
          </p>

          <h3>Transaction Coordination</h3>
          <p>
            When property transactions are part of divorce settlements, coordination is essential. Dr. Jan Duffy ensures compliance with court orders or settlement agreements and maintains communication with all parties.
          </p>

          <h2>Contact Dr. Jan Duffy</h2>
          <p>
            If you&apos;re a family law attorney working on divorce cases involving real estate, Dr. Jan Duffy is here to help. Schedule a consultation to learn how her specialized expertise can support your clients and your legal practice.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
