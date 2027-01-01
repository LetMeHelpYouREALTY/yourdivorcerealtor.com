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

type IDocumentsProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-real-estate-documents';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Real Estate Documents You Need (2027) | Dr. Jan Duffy',
    description: 'Nevada divorce home sale checklist: deeds, decree, payoff letters, and HOA docs. Call Dr. Jan Duffy at (702) 500-1955 in Las Vegas before you list or close.',
    keywords: 'divorce real estate documents, property division documents, divorce property paperwork',
    alternates: { canonical, languages },
  };
}

export default async function RealEstateDocuments(props: IDocumentsProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/divorce-real-estate-documents';
  const documentFaqs = [
    {
      question: 'What documents do I need to sell a house during divorce in Nevada?',
      answer: 'You typically need the marital deed, current mortgage payoff statement, property tax and insurance records, HOA resale package if applicable, and a signed divorce decree or settlement that authorizes the sale or names a neutral realtor.',
    },
    {
      question: 'Does my attorney or realtor order the payoff letter?',
      answer: 'Your title company usually requests the payoff at escrow, but Dr. Jan Duffy coordinates early payoff estimates and lender contacts in Las Vegas so net proceeds match what your decree expects before you accept an offer.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Divorce Real Estate Documents You Need',
    'Essential documents for divorce real estate transactions in Las Vegas and Clark County. Know what documents you need and why.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(documentFaqs);
  const serviceSchema = generateServiceSchema(
    'Divorce Real Estate Documents Services',
    'Essential documents for divorce real estate transactions. Know what documents you need and why.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Divorce Real Estate Documents You Need"
        heroSubhead="Know What Documents You Need and Why"
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="What divorce real estate documents does a Las Vegas sale need?">
            <p>
              A Clark County sale usually requires deed and title records, lender payoff statements, insurance and tax proof, HOA resale docs when applicable, and a decree or stipulation that permits listing and signing. Start with the
              {' '}
              <Link href="/divorce-real-estate-checklist" className="text-blue-600 underline hover:text-blue-700">divorce real estate checklist</Link>
              {' '}
              and call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              so Dr. Jan Duffy lines up paperwork before your first showing.
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Essential Documents for Divorce Real Estate</h2>
          <p>
            Divorce real estate transactions involve extensive documentation. Understanding what documents you need and why helps ensure the process proceeds smoothly. Dr. Jan Duffy helps you understand required documents and coordinates with attorneys to ensure all documentation is completed correctly.
          </p>

          <h3>Why Documentation Matters</h3>
          <p>
            Proper documentation ensures legal compliance, protects your interests, and supports smooth transactions. Dr. Jan Duffy ensures all required documents are prepared correctly and completed on time.
          </p>

          <h2>Common Documents Needed</h2>
          <p>
            Divorce real estate transactions typically require various documents, depending on your specific situation and chosen path.
          </p>

          <h3>Property Documents</h3>
          <ul>
            <li>Deed to property</li>
            <li>Mortgage statements</li>
            <li>Property tax records</li>
            <li>Homeowners insurance documents</li>
            <li>Homeowners association documents (if applicable)</li>
          </ul>

          <h3>Divorce Documents</h3>
          <ul>
            <li>Divorce decree or settlement agreement</li>
            <li>Court orders (if applicable)</li>
            <li>Property division agreements</li>
          </ul>

          <h3>Transaction Documents</h3>
          <ul>
            <li>Quitclaim deeds (if applicable)</li>
            <li>Refinancing documents (if applicable)</li>
            <li>Sale contracts</li>
            <li>Closing documents</li>
          </ul>

          <h2>Get Document Guidance Today</h2>
          <p>
            Understanding required documents helps ensure smooth transactions. Schedule a consultation with Dr. Jan Duffy today and get expert guidance on the documents you need for your specific situation.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
