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

type IMortgageProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-and-mortgage';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce and Mortgage | Las Vegas Options (2027)',
    description: 'Both names stay on the note until refinance or sale. Call (702) 500-1955 to map mortgage options before your decree is final.',
    keywords: 'divorce and mortgage, mortgage during divorce, divorce mortgage options',
    alternates: { canonical, languages },
  };
}

export default async function DivorceAndMortgage(props: IMortgageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/divorce-and-mortgage';
  const mortgageFaqs = [
    {
      question: 'Who pays the mortgage during a Nevada divorce?',
      answer: 'Until the court or agreement assigns responsibility, both borrowers remain liable to the lender. Temporary orders often specify who writes the check while the case is open.',
    },
    {
      question: 'Does the divorce decree remove someone from the loan?',
      answer: 'No—the decree can obligate a spouse to pay, but only the lender releases liability through payoff, assumption if allowed, or refinance.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Divorce and Your Mortgage in Las Vegas',
    'Expert guidance for handling your mortgage during divorce. Understand your options and protect your credit.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(mortgageFaqs);
  const serviceSchema = generateServiceSchema(
    'Divorce Mortgage Services',
    'Expert guidance for handling your mortgage during divorce. Understand your options and protect your credit.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Divorce and Your Mortgage in Las Vegas"
        heroSubhead="Untangle the Financial Web"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="How is the mortgage handled during divorce in Las Vegas?">
            <p>
              Keep paying the lender while you choose to sell, refinance, or buy out—both borrowers stay on the note until the bank releases liability. See
              {' '}
              <Link href="/remove-spouse-from-mortgage-after-divorce" className="text-blue-600 underline hover:text-blue-700">removing a spouse from the mortgage</Link>
              {' '}
              and call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              so Dr. Jan Duffy coordinates timing with your Clark County counsel.
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Understanding Mortgage Implications During Divorce</h2>
          <p>
            Your mortgage is one of the most important financial considerations during divorce. How it's handled affects your credit, financial obligations, and ability to move forward. Dr. Jan Duffy helps you understand your mortgage options and navigate the complexities of mortgage handling during divorce.
          </p>

          <h3>The Credit Protection Issue</h3>
          <p>
            Both spouses remain legally responsible for the mortgage until it's paid off or refinanced, regardless of who's making payments or what your divorce decree says. This means both credit scores are affected by payment history, and both are at risk if payments are missed.
          </p>

          <h2>Mortgage Options During Divorce</h2>
          <p>
            You have several options for handling your mortgage during divorce, each with different implications. Understanding these options helps you make informed decisions.
          </p>

          <h3>Option 1: Refinance to Remove Spouse</h3>
          <p>
            Refinancing removes one spouse from the mortgage, protecting both parties' credit. This requires the remaining spouse to qualify for a new mortgage based on their income alone.
          </p>

          <h3>Option 2: Sell and Pay Off Mortgage</h3>
          <p>
            Selling the home pays off the mortgage, eliminating the obligation for both parties. This provides a clean break and protects both credit scores.
          </p>

          <h3>Option 3: Continue Joint Mortgage</h3>
          <p>
            Continuing with a joint mortgage is risky because both parties remain responsible, and both credit scores are affected by payment history. This option should be temporary and include clear agreements about payments and eventual resolution.
          </p>

          <h2>Protecting Your Credit</h2>
          <p>
            Protecting your credit during divorce is essential for your financial future. Dr. Jan Duffy helps you understand how mortgage handling affects your credit and ensures actions are taken to protect it.
          </p>

          <h2>Get Mortgage Guidance Today</h2>
          <p>
            Understanding your mortgage options is essential for protecting your credit and financial future. Schedule a consultation with Dr. Jan Duffy today and learn how she can help you navigate mortgage handling during divorce.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
