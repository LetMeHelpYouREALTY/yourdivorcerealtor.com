import type { Metadata } from 'next';
import type { PageProps } from '@/types';
import fs from 'node:fs';
import path from 'node:path';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { MarkdownContent } from '@/components/content/MarkdownContent';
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

const pagePath = '/what-to-do-with-house-in-divorce';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(pagePath, locale);
  return {
    title: 'What to Do with House in Divorce | Nevada Options (2027)',
    description: 'Sell, buy out, co-own, or refinance the marital home in Nevada—each path changes taxes and credit. Call (702) 500-1955 in Las Vegas to compare before you decide.',
    keywords: 'what to do with house in divorce, divorce house options, property division options divorce, house options during divorce',
    alternates: { canonical, languages },
  };
}

export default async function WhatToDoWithHouseInDivorce(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const contentPath = path.join(process.cwd(), 'src/content/what-to-do-with-house-in-divorce.md');
  const markdownContent = fs.readFileSync(contentPath, 'utf-8');

  const houseOptionsFaqs = [
    {
      question: 'What are the main options for the marital home in a Nevada divorce?',
      answer: 'Most couples sell and divide net proceeds, pursue a buyout with refinance, co-own temporarily under a written agreement, or transfer the property per decree terms. Each option affects mortgage liability and taxes differently.',
    },
    {
      question: 'Should we decide the house before other assets?',
      answer: 'The home often anchors cash flow and credit, so many mediators settle equity and mortgage plans early. A Las Vegas valuation helps you trade other assets from a realistic net-equity number.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'What to Do with House in Divorce: Your Complete Options Guide',
    'What to do with house in divorce? Complete guide to your options: sell, buyout, co-own, refinance. Understand each option and make informed decisions.',
    getCanonicalSiteUrl(pagePath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(houseOptionsFaqs);
  const serviceSchema = generateServiceSchema(
    'Divorce Property Options Services',
    'Complete guide to your options: sell, buyout, co-own, refinance. Understand each option and make informed decisions.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="What to Do with House in Divorce: Your Complete Options Guide"
        heroSubhead="Understand All Your Options and Make Informed Decisions"
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_LEAD}
        showHomeValue
        currentPath={pagePath}
        extractableLead={(
          <ExtractableAnswerBlock heading="What are the main options for the marital home in a Nevada divorce?">
            <p>
              Most couples sell and divide net proceeds, pursue a buyout with refinance, co-own temporarily under a written agreement, or follow decree terms. Each path changes taxes and mortgage liability—compare options with a
              {' '}
              <Link href="/divorce-home-valuation" className="text-blue-600 underline hover:text-blue-700">Las Vegas valuation</Link>
              {' '}
              and call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              before you lock mediation numbers.
            </p>
          </ExtractableAnswerBlock>
        )}
      >
        <MarkdownContent content={markdownContent} />
      </DivorcePageTemplate>
    </>
  );
}
