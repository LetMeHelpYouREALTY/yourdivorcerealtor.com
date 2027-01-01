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

type IEquityCalculatorProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-home-equity-calculator';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Home Equity Calculator | Las Vegas (2027)',
    description: 'Estimate marital equity: value minus mortgage and liens, then split per Nevada rules. Call (702) 500-1955 for a verified valuation before mediation.',
    keywords: 'divorce home equity calculator, home equity calculator divorce, calculate equity divorce',
    alternates: { canonical, languages },
  };
}

export default async function HomeEquityCalculator(props: IEquityCalculatorProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/divorce-home-equity-calculator';
  const equityFaqs = [
    {
      question: 'How is home equity calculated for divorce in Nevada?',
      answer: 'Equity is fair market value minus mortgages, HELOCs, and other liens, then adjusted for reimbursements your decree allows. Community property defaults often start at an equal split of net equity unless a written agreement says otherwise.',
    },
    {
      question: 'Should we use Zillow for divorce equity?',
      answer: 'Automated estimates are a starting point only. Buyouts and court stipulations usually require comps, condition adjustments, and payoff statements from your Las Vegas lender.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Divorce Home Equity Calculator Las Vegas',
    'Calculate your home equity for divorce property division. Understand your equity position with expert Las Vegas guidance.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(equityFaqs);
  const serviceSchema = generateServiceSchema(
    'Home Equity Calculator',
    'Calculate your home equity for divorce property division. Understand your equity position with our calculator and expert guidance.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Divorce Home Equity Calculator Las Vegas"
        currentPath={currentPath}
        heroSubhead="Know Your Equity Position"
        showHomeValue
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="How do you calculate home equity in a Las Vegas divorce?">
            <p>
              Subtract verified loan payoffs and liens from a current market value, then apply Nevada community property rules or your decree for reimbursements. Use the
              {' '}
              <Link href="/divorce-home-equity-split" className="text-blue-600 underline hover:text-blue-700">equity split guide</Link>
              {' '}
              and call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              so Dr. Jan Duffy validates the number before mediation or a buyout.
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Understanding Home Equity in Divorce</h2>
          <p>
            Your home equity is the foundation of property division during divorce. Equity equals your home's value minus outstanding mortgage balance and any liens. Understanding your equity position is essential for making informed decisions about property division, buyouts, and selling. Dr. Jan Duffy helps you calculate your equity accurately and understand what it means for your property division.
          </p>

          <h3>Why Equity Calculation Matters</h3>
          <p>
            Accurate equity calculation is essential for fair property division. Without knowing your equity, you can't make informed decisions about selling, buying out, or dividing assets. Dr. Jan Duffy provides accurate equity calculations that support informed decision-making.
          </p>

          <h2>How to Calculate Home Equity</h2>
          <p>
            Home equity calculation is straightforward: Home Value - Outstanding Mortgage - Liens = Equity. However, getting accurate numbers for each component requires professional expertise. Dr. Jan Duffy provides comprehensive equity calculations that consider all relevant factors.
          </p>

          <h3>Home Value</h3>
          <p>
            Accurate home valuation is the first step in equity calculation. Dr. Jan Duffy provides comprehensive market analyses that determine your home's true value, considering market conditions, comparable sales, and property specifics.
          </p>

          <h3>Outstanding Mortgage</h3>
          <p>
            Your outstanding mortgage balance is the amount you still owe on your home loan. This number comes from your lender and represents your current loan balance.
          </p>

          <h3>Liens and Encumbrances</h3>
          <p>
            Any liens or encumbrances on your property reduce your equity. These might include second mortgages, home equity lines of credit, or other liens. Dr. Jan Duffy helps identify all liens and encumbrances to ensure accurate equity calculation.
          </p>

          <h2>Using Equity for Property Division</h2>
          <p>
            Once you know your equity, you can plan property division, buyouts, and selling strategies. Dr. Jan Duffy helps you understand how equity affects your options and make informed decisions that support your financial future.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
