import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { DivorcePageTemplate } from '@/components/divorce/DivorcePageTemplate';
import { ExtractableAnswerBlock } from '@/components/seo/ExtractableAnswerBlock';
import { StructuredData } from '@/components/seo/StructuredData';
import { RealScoutCondoListings } from '@/components/widgets/RealScoutCondoListings';
import { RealScoutFamilyHomes } from '@/components/widgets/RealScoutFamilyHomes';
import { CONTENT_LAST_UPDATED, CONTENT_SEO_PASS_2027_01_MARKETING_LEAD, toSchemaDateTime } from '@/lib/content-dates';

import { generateLocaleAlternates, getCanonicalSiteUrl } from '@/lib/metadata';
import {
  generateArticleSchema,
  generateFAQPageSchema,
  generateServiceSchema,

} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

type IRefinancingProps = {
  params: Promise<{ locale: string }>;
};

const path = '/refinancing-after-divorce';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Refinance After Divorce | Las Vegas (2027)',
    description: 'Refinance to drop your ex from the note and protect both credit scores. Call (702) 500-1955 to line up sale or buyout timing with your lender.',
    keywords: 'refinancing after divorce, remove spouse from mortgage, divorce refinancing',
    alternates: { canonical, languages },
  };
}

export default async function RefinancingAfterDivorce(props: IRefinancingProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/refinancing-after-divorce';
  const refinanceFaqs = [
    {
      question: 'How soon can I refinance after divorce in Nevada?',
      answer: 'Lenders want a final decree, stable income, and updated credit. Many orders give 60–90 days to close a refinance after the divorce judgment—verify your document and lender overlays.',
    },
    {
      question: 'Do I need a quitclaim deed before refinancing?',
      answer: 'Lenders typically require title vesting to match the borrower. Attorneys often record the quitclaim at or before closing so the remaining spouse is sole owner on title and the new loan.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Refinancing Your Home After Divorce',
    'Expert guidance for refinancing your home after divorce. Remove your ex from the mortgage and protect your credit.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(refinanceFaqs);
  const serviceSchema = generateServiceSchema(
    'Post-Divorce Refinancing Services',
    'Expert guidance for refinancing your home after divorce. Remove your ex from the mortgage and protect your credit.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Refinancing Your Home After Divorce"
        heroSubhead="Remove Your Ex from the Mortgage"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Why refinance after divorce in Las Vegas?">
            <p>
              A new loan in one name pays off the marital mortgage and releases your ex from liability—critical even when the decree assigns the payment. Review
              {' '}
              <Link href="/quitclaim-deed-divorce" className="text-blue-600 underline hover:text-blue-700">quitclaim deeds in divorce</Link>
              {' '}
              with counsel and call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              so Dr. Jan Duffy syncs appraisal and listing plans with your refinance date.
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Why Refinancing After Divorce Matters</h2>
          <p>
            If you're keeping the home after divorce, refinancing removes your ex-spouse from the mortgage, protecting both your credit and theirs. This is essential even if your divorce decree says you're responsible for the mortgage—without refinancing, both names remain on the loan, and both credit scores are affected by payment history. Dr. Jan Duffy helps coordinate the refinancing process, ensuring it supports your property division agreement and protects your financial future.
          </p>

          <h3>The Credit Protection Issue</h3>
          <p>
            Without refinancing, both spouses remain legally responsible for the mortgage, even if only one is making payments. This means both credit scores are affected by payment history, and both are at risk if payments are missed. Refinancing removes this risk and protects both parties' credit.
          </p>

          <h2>The Refinancing Process</h2>
          <p>
            Refinancing after divorce involves qualifying for a new mortgage based on your income alone, which can be challenging but is often achievable with proper planning. Dr. Jan Duffy helps coordinate with lenders and ensures the process supports your property division agreement.
          </p>

          <h3>Qualification Requirements</h3>
          <p>
            Refinancing requires qualifying for a new mortgage based on your income alone. Lenders will evaluate your income, credit, debt-to-income ratio, and the property's value. Dr. Jan Duffy helps you understand these requirements and coordinate with lenders.
          </p>

          <h3>Lender Coordination</h3>
          <p>
            Dr. Jan Duffy works with lenders to ensure the refinancing process proceeds smoothly. She helps coordinate documentation, appraisals, and closing, ensuring everything aligns with your property division agreement.
          </p>

          <h2>Financial Considerations</h2>
          <p>
            Refinancing has financial implications that must be carefully considered. Understanding these implications helps you make informed decisions and plan accordingly.
          </p>

          <h3>Interest Rates</h3>
          <p>
            Current interest rates affect your new mortgage payment. Dr. Jan Duffy helps you understand how rates impact your payment and whether refinancing makes financial sense.
          </p>

          <h3>Closing Costs</h3>
          <p>
            Refinancing involves closing costs that must be paid. Dr. Jan Duffy helps you understand these costs and plan for them.
          </p>

          <h2>Get Refinancing Help Today</h2>
          <p>
            Refinancing after divorce is important for protecting your credit and financial future. Dr. Jan Duffy provides the expertise and coordination you need to navigate this process successfully. Schedule a consultation today and learn how she can help you refinance and protect your financial future.
          </p>
        </div>
      </DivorcePageTemplate>
      <RealScoutCondoListings />
      <RealScoutFamilyHomes />
    </>
  );
}
