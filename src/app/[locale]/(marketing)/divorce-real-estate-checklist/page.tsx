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

type IChecklistProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-real-estate-checklist';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Real Estate Checklist for Las Vegas (2027) | Dr. Jan Duffy',
    description: 'From valuation to closing: Clark County divorce real estate steps in order. Call Dr. Jan Duffy at (702) 500-1955 before you list or sign a buyout.',
    keywords: 'divorce real estate checklist, divorce property checklist, selling home divorce checklist',
    alternates: { canonical, languages },
  };
}

export default async function RealEstateChecklist(props: IChecklistProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/divorce-real-estate-checklist';
  const checklistFaqs = [
    {
      question: 'What should be on a divorce real estate checklist?',
      answer: 'Start with valuation, equity math, lender payoff letters, and attorney approval to list or transfer. Add HOA packages, staging plan, neutral showing rules, and escrow disbursement instructions tied to your decree.',
    },
    {
      question: 'When should we start the checklist?',
      answer: 'As soon as you know the marital home is in dispute or listed in pleadings. Early prep prevents expired court deadlines on Las Vegas sales.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Divorce Real Estate Checklist for Las Vegas',
    'Comprehensive checklist for divorce real estate in Las Vegas. Know what to do and when during your divorce property transaction.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(checklistFaqs);
  const serviceSchema = generateServiceSchema(
    'Divorce Real Estate Checklist Services',
    'Comprehensive checklist for divorce real estate in Las Vegas. Know what to do and when during your divorce property transaction.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Divorce Real Estate Checklist for Las Vegas"
        heroSubhead="Know What to Do and When"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="What belongs on a Las Vegas divorce real estate checklist?">
            <p>
              Order valuation, document payoffs, secure listing authority, prep the home, then close with decree-aligned disbursements. Cross-check
              {' '}
              <Link href="/divorce-real-estate-documents" className="text-blue-600 underline hover:text-blue-700">required documents</Link>
              {' '}
              and call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              to walk the list with Dr. Jan Duffy.
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Your Divorce Real Estate Checklist</h2>
          <p>
            Navigating divorce real estate involves many steps and considerations. This comprehensive checklist helps you stay organized and ensures you don't miss important steps. Dr. Jan Duffy can help you work through this checklist and ensure everything is handled correctly.
          </p>

          <h3>Early Stage Checklist</h3>
          <ul>
            <li>Schedule consultation with divorce real estate specialist</li>
            <li>Get home valuation</li>
            <li>Calculate equity position</li>
            <li>Understand all property options</li>
            <li>Coordinate with attorney</li>
          </ul>

          <h3>Listing Stage Checklist</h3>
          <ul>
            <li>Prepare home for sale</li>
            <li>Complete required disclosures</li>
            <li>Set pricing strategy</li>
            <li>Coordinate showing access</li>
            <li>Review offers with attorney</li>
          </ul>

          <h3>Closing Stage Checklist</h3>
          <ul>
            <li>Review settlement statement</li>
            <li>Confirm disbursement instructions</li>
            <li>Complete required signings</li>
            <li>Ensure mortgage payoff</li>
            <li>Distribute proceeds per agreement</li>
          </ul>

          <h2>Get Checklist Guidance Today</h2>
          <p>
            This checklist provides a framework for navigating divorce real estate. Schedule a consultation with Dr. Jan Duffy today and get personalized guidance for your specific situation.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
