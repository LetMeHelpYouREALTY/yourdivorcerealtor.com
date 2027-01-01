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

type IFinancialPlanningProps = {
  params: Promise<{ locale: string }>;
};

const path = '/financial-planning-divorce-real-estate';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Financial Planning for Divorce Real Estate (2027) | Dr. Jan Duffy',
    description:
      'Plan Las Vegas divorce real estate costs, net proceeds, and tax timing before you list or buy out. Call Dr. Jan Duffy at (702) 500-1955 for valuation-backed financial guidance.',
    keywords: 'financial planning divorce, divorce real estate finances, property division finances',
    alternates: { canonical, languages },
  };
}

export default async function FinancialPlanning(props: IFinancialPlanningProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/financial-planning-divorce-real-estate';
  const financialFaqs = [
    {
      question: 'What costs should I budget before selling a home in divorce?',
      answer:
        'Include commissions, Clark County closing costs, repairs, staging, and mortgage payoff when estimating net proceeds. Dr. Jan Duffy provides net sheets spouses and attorneys can use in negotiation.',
    },
    {
      question: 'How does keeping the marital home affect post-divorce cash flow?',
      answer:
        'Retaining the home means mortgage, taxes, insurance, and maintenance on one income. Compare buyout math and rental alternatives with a neutral valuation before you sign settlement terms.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Financial Planning for Divorce Real Estate',
    'Expert financial planning guidance for divorce real estate. Understand financial implications and plan for your future.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(financialFaqs);
  const serviceSchema = generateServiceSchema(
    'Financial Planning Services',
    'Expert financial planning guidance for divorce real estate. Understand financial implications and plan for your future.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Financial Planning for Divorce Real Estate"
        heroSubhead="Plan for Your Financial Future"
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        showHomeValue
        showCondoListings
        showFamilyHomes
        extractableLead={(
          <ExtractableAnswerBlock heading="What costs should I budget before selling a home in divorce?">
            <p>
              Include commissions, Clark County closing costs, repairs, staging, and mortgage payoff when estimating net proceeds. Dr. Jan Duffy provides net sheets spouses and attorneys can use in negotiation.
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
          <h2>Financial planning for Nevada divorce home decisions</h2>
          <p>
            Clark County sales hinge on net proceeds, not list price alone—factor payoff, closing costs, and tax timing before you choose sell or buyout. Pair this overview with
            {' '}
            <Link href="/divorce-net-proceeds-calculator" className="text-blue-600 underline hover:text-blue-700">
              net proceeds planning
            </Link>
            {' '}
            and
            {' '}
            <Link href="/divorce-home-sale-taxes-nevada" className="text-blue-600 underline hover:text-blue-700">
              Nevada sale tax basics
            </Link>
            , or call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">
              {SITE_PHONE_DISPLAY}
            </a>
            {' '}
            for a confidential valuation.
          </p>
          <h2>Financial Planning for Divorce Real Estate</h2>
          <p>
            Divorce real estate decisions have significant financial implications that affect your future. Understanding these implications and planning accordingly is essential for protecting your financial well-being. Dr. Jan Duffy provides financial planning guidance that helps you understand costs, plan for expenses, and make decisions that support your long-term financial health.
          </p>

          <h3>Why Financial Planning Matters</h3>
          <p>
            Good financial planning helps you make informed decisions, avoid costly mistakes, and protect your financial future. Understanding financial implications is essential for successful divorce real estate navigation.
          </p>

          <h2>Understanding Costs and Expenses</h2>
          <p>
            Divorce real estate transactions involve various costs and expenses that must be considered in financial planning. Understanding these costs helps you plan and make informed decisions.
          </p>

          <h3>Transaction Costs</h3>
          <p>
            Transaction costs include commissions, closing costs, repairs, and other expenses. These costs reduce net proceeds and must be considered in financial planning.
          </p>

          <h3>Ongoing Expenses</h3>
          <p>
            If you're keeping the home, ongoing expenses include mortgage, property taxes, insurance, and maintenance. Understanding these ongoing costs is essential for financial planning.
          </p>

          <h2>Tax Implications</h2>
          <p>
            Divorce real estate transactions can have tax implications that affect your financial situation. Understanding these implications helps you plan and make informed decisions.
          </p>

          <h3>Capital Gains Tax</h3>
          <p>
            Selling your home may have capital gains tax implications, though primary residence exclusions often apply. Understanding these implications helps you plan accordingly.
          </p>

          <h3>Property Transfer Taxes</h3>
          <p>
            Property transfers may involve taxes or fees. Understanding these helps you plan for all costs.
          </p>

          <h2>Planning for Your Future</h2>
          <p>
            Financial planning for divorce real estate involves planning for your future financial needs. This includes understanding how property decisions affect your ability to meet future goals.
          </p>

          <h3>Housing Affordability</h3>
          <p>
            Understanding what you can afford after divorce is essential. This includes considering your income, expenses, and financial goals.
          </p>

          <h3>Long-Term Goals</h3>
          <p>
            Property decisions should support your long-term financial goals. Dr. Jan Duffy helps you understand how decisions affect your ability to meet these goals.
          </p>

          <h2>Get Financial Planning Guidance Today</h2>
          <p>
            Financial planning is essential for protecting your financial future during divorce. Schedule a consultation with Dr. Jan Duffy today and get expert financial planning guidance for your divorce real estate decisions.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
