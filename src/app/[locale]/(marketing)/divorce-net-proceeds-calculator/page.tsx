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

type INetProceedsProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-net-proceeds-calculator';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Net Proceeds Calculator | Las Vegas (2027)',
    description: 'Net proceeds after mortgage, commissions, and closing costs—not list price. Call (702) 500-1955 to model your divorce sale before you sign.',
    keywords: 'divorce net proceeds, net proceeds calculator, selling home net proceeds',
    alternates: { canonical, languages },
  };
}

export default async function NetProceedsCalculator(props: INetProceedsProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/divorce-net-proceeds-calculator';
  const netProceedsFaqs = [
    {
      question: 'What costs reduce net proceeds on a divorce home sale?',
      answer: 'Expect mortgage payoff, title and escrow fees, transfer taxes where applicable, agreed repairs or credits, and listing commissions. Clark County HOA demands and delinquent assessments also come out of proceeds at closing.',
    },
    {
      question: 'When do spouses receive their share of net proceeds?',
      answer: 'Escrow disburses funds per your divorce decree, stipulation, or court order—often in equal shares after liens clear. Your attorney should approve the settlement statement before signing.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Calculate Your Divorce Net Proceeds',
    'Calculate your net proceeds from selling your home during divorce. Understand what you\'ll actually receive after all costs.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(netProceedsFaqs);
  const serviceSchema = generateServiceSchema(
    'Net Proceeds Calculator',
    'Calculate your net proceeds from selling your home during divorce. Understand what you\'ll actually receive after all costs.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Calculate Your Divorce Net Proceeds"
        heroSubhead="Know What You'll Actually Receive"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="What are net proceeds in a Las Vegas divorce sale?">
            <p>
              Net proceeds are sale price minus payoffs, commissions, escrow charges, and negotiated credits—the cash your decree divides. Pair estimates with
              {' '}
              <Link href="/splitting-house-proceeds-divorce" className="text-blue-600 underline hover:text-blue-700">how proceeds are split</Link>
              {' '}
              and call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              so Dr. Jan Duffy stress-tests your settlement against real closing costs.
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Understanding Net Proceeds in Divorce</h2>
          <p>
            When selling your home during divorce, understanding net proceeds—what you'll actually receive after all costs—is essential for property division planning. Net proceeds equal sale price minus mortgage payoff, closing costs, commissions, and other expenses. Dr. Jan Duffy helps you calculate net proceeds accurately, ensuring you understand what you'll actually receive from the sale.
          </p>

          <h3>Why Net Proceeds Matter</h3>
          <p>
            The sale price isn't what you'll receive. Net proceeds represent what's actually available for property division after all costs are paid. Understanding net proceeds helps you plan property division and make informed decisions.
          </p>

          <h2>Calculating Net Proceeds</h2>
          <p>
            Net proceeds calculation involves subtracting all costs from the sale price. Dr. Jan Duffy provides comprehensive calculations that consider all relevant costs, ensuring you have accurate expectations.
          </p>

          <h3>Sale Price</h3>
          <p>
            The sale price is what the buyer pays for your home. This is determined through market analysis and negotiation.
          </p>

          <h3>Mortgage Payoff</h3>
          <p>
            Your outstanding mortgage balance must be paid off from sale proceeds. This reduces the amount available for division.
          </p>

          <h3>Closing Costs</h3>
          <p>
            Closing costs include various fees and expenses associated with the sale. These reduce net proceeds and must be considered in calculations.
          </p>

          <h3>Commissions and Fees</h3>
          <p>
            Real estate commissions and other professional fees reduce net proceeds. Dr. Jan Duffy helps you understand these costs and how they affect your final distribution.
          </p>

          <h2>Get Accurate Net Proceeds Estimates</h2>
          <p>
            Accurate net proceeds estimates support fair property division. Schedule a consultation with Dr. Jan Duffy today and get expert guidance on calculating what you'll actually receive from your divorce home sale.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
