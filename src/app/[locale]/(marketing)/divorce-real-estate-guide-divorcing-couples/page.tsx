import type { Metadata } from 'next';
import fs from 'node:fs';
import path from 'node:path';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { MarkdownContent } from '@/components/content/MarkdownContent';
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

const pagePath = '/divorce-real-estate-guide-divorcing-couples';

type IGuideProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(pagePath, locale);
  return {
    title: 'Real Estate Guide for Divorcing Couples Nevada (2027) | Dr. Jan Duffy',
    description:
      'Nevada divorcing couples: compare selling, buyouts, and co-ownership with Clark County comps and privacy-aware marketing. Call Dr. Jan Duffy at (702) 500-1955 for a confidential valuation consult.',
    keywords: 'divorce real estate guide, divorcing couples real estate, nevada divorce property guide, las vegas divorce home sale',
    alternates: { canonical, languages },
  };
}

export default async function DivorcingCouplesGuide(props: IGuideProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const contentPath = path.join(process.cwd(), 'src/content/divorce-real-estate-guide-divorcing-couples.md');
  const markdownContent = fs.readFileSync(contentPath, 'utf-8');

  const guideFaqs = [
    {
      question: 'What real estate choices do Nevada divorcing couples face first?',
      answer:
        'Most couples start by comparing sell, buyout, and co-ownership using a neutral home valuation and net proceeds worksheet. Dr. Jan Duffy documents comps for Clark County mediators and attorneys.',
    },
    {
      question: 'How can we keep divorce home marketing private in Las Vegas?',
      answer:
        'Coordinate showing schedules, lockbox access, and digital marketing approvals with both spouses and counsel. Dr. Jan Duffy uses neutral communication so listings stay on track without surprise showings.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Real Estate Guide for Divorcing Couples in Nevada',
    'Complete guide for divorcing couples in Las Vegas and Nevada. Property division, selling vs. keeping the home, privacy during marketing, and professional team advice.',
    getCanonicalSiteUrl(pagePath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(guideFaqs);
  const serviceSchema = generateServiceSchema(
    'Divorcing Couples Real Estate Guide Services',
    'Complete guide for divorcing couples in Las Vegas and Nevada. Property division, selling vs. keeping the home, privacy during marketing.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Real Estate Guide for Divorcing Couples"
        heroSubhead="Nevada Community Property, Your Options, and Protecting Your Privacy"
        currentPath={pagePath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        showHomeValue
        showCondoListings
        showFamilyHomes
        extractableLead={(
          <ExtractableAnswerBlock heading="What real estate choices do Nevada divorcing couples face first?">
            <p>
              Most couples start by comparing sell, buyout, and co-ownership using a neutral home valuation and net proceeds worksheet. Dr. Jan Duffy documents comps for Clark County mediators and attorneys.
              {' '}
              Call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              .
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto mb-8 max-w-4xl">
          <h2>Real estate choices for divorcing couples in Nevada</h2>
          <p>
            Community property law in Clark County means your marital home often needs a documented value before mediation or trial. Use this guide with our
            {' '}
            <Link href="/divorce-real-estate-guide" className="text-blue-600 underline hover:text-blue-700">
              complete divorce real estate hub
            </Link>
            {' '}
            or call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">
              {SITE_PHONE_DISPLAY}
            </a>
            {' '}
            to compare sell, buyout, and co-ownership paths in Las Vegas and Henderson.
          </p>
        </div>
        <MarkdownContent content={markdownContent} />
      </DivorcePageTemplate>
    </>
  );
}
