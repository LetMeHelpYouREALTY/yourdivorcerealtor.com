import type { Metadata } from 'next';
import type { PageProps } from '@/types';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { CalendlyLink } from '@/components/calendly/CalendlyLink';
import { DivorcePageTemplate } from '@/components/divorce/DivorcePageTemplate';
import { ExtractableAnswerBlock } from '@/components/seo/ExtractableAnswerBlock';
import { StructuredData } from '@/components/seo/StructuredData';
import {
  CONTENT_LAST_UPDATED,
  CONTENT_SEO_PASS_2027_01_CTR,
  CONTENT_SEO_PASS_2027_01_LEAD,
  latestPassDate,
  toSchemaDateTime,
} from '@/lib/content-dates';
import { generateLocaleAlternates, getCanonicalSiteUrl } from '@/lib/metadata';
import {
  generateArticleSchema,
  generateFAQPageSchema,
  generateServiceSchema,

} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

const path = '/can-i-sell-my-house-during-divorce';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Selling House During Divorce? Can I Sell in Nevada (2027)',
    description: 'Yes—most Nevada divorces let you sell the marital home with both signatures or a court order. Las Vegas checklist for title, timing, proceeds, and (702) 500-1955.',
    keywords: 'can I sell my house during divorce, selling house during divorce, selling house during divorce legal, divorce home sale requirements, sell house before divorce final',
    alternates: { canonical, languages },
  };
}

export default async function CanISellMyHouseDuringDivorce(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/can-i-sell-my-house-during-divorce';

  const canSellFaqs = [
    {
      question: 'Can I sell my house during divorce in Nevada?',
      answer: 'Usually yes, if both spouses agree or a court orders the sale. Nevada is a community-property state, so marital equity is normally divided after liens are paid. Dr. Jan Duffy coordinates signatures, attorneys, and listing steps so the sale complies with your decree or pending case.',
    },
    {
      question: 'Do both spouses have to agree to sell the house in a divorce?',
      answer: 'If both names are on title, both typically must consent unless a judge signs a court-ordered sale. When one spouse refuses, your attorney can request court intervention while a neutral realtor keeps the property show-ready.',
    },
    {
      question: 'Can I sell my house before the divorce is final?',
      answer: 'Many Las Vegas homeowners sell before the divorce is final to divide cash instead of debating occupancy. You still need agreement or court approval, and capital-gains rules can differ—confirm timing with your tax advisor and attorney.',
    },
  ];

  const dateModified = latestPassDate(CONTENT_SEO_PASS_2027_01_CTR, CONTENT_SEO_PASS_2027_01_LEAD);

  const articleSchema = generateArticleSchema(
    'Can I Sell My House During Divorce? Nevada Guide',
    'Yes—in most Nevada divorces you can sell the marital home with agreement or court approval. Learn requirements and next steps for Las Vegas homeowners.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(dateModified),
  );
  const faqPageSchema = generateFAQPageSchema(canSellFaqs);
  const serviceSchema = generateServiceSchema(
    'Divorce Home Sale Legal Services',
    'Yes, you can sell your house during divorce. Learn when you can sell, legal requirements, spouse approval, and how to proceed.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Can I Sell My House During Divorce in Nevada?"
        heroSubhead="Your rights, timing, and next steps in Las Vegas"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={dateModified}
        extractableLead={(
          <ExtractableAnswerBlock heading="Can I sell my house during divorce?">
            <p>
              Yes—you can sell your house during divorce when both spouses agree or a Nevada court orders the sale. You will need clear title, a signed listing agreement, and a plan for paying off the mortgage and splitting net proceeds per your settlement or community-property rules. Dr. Jan Duffy helps Las Vegas homeowners coordinate attorneys, signatures, and showings—call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              or use the
              {' '}
              <Link href="/how-to-sell-house-during-divorce" className="text-blue-600 underline hover:text-blue-700">step-by-step sell-during-divorce guide</Link>
              .
            </p>
          </ExtractableAnswerBlock>
        )}
      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Yes, You Can Sell Your House During Divorce</h2>
          <p>
            The short answer is yes—you can sell your house during divorce. However, the process and requirements depend on your specific situation, state laws, and whether both spouses agree. This guide explains when you can sell, what's required, and how to proceed.
          </p>

          <h2>When You Can Sell During Divorce</h2>
          <h3>Scenario 1: Both Spouses Agree</h3>
          <p>
            If both spouses agree to sell, you can proceed with the sale. This is the simplest scenario and allows you to move forward quickly. You'll need to coordinate on listing, pricing, and proceeds distribution.
          </p>

          <h3>Scenario 2: Before Divorce is Final</h3>
          <p>
            You can sell before your divorce is final, but you typically need both spouses' agreement or court approval. Selling before divorce finalization may have tax advantages (higher exclusion amount if filing jointly).
          </p>

          <h3>Scenario 3: After Divorce is Final</h3>
          <p>
            After divorce, the sale may be specified in your divorce decree. If the decree orders the sale, you must proceed according to its terms. If not specified, you may still need both parties' cooperation if both names are on the title.
          </p>

          <h3>Scenario 4: Court-Ordered Sale</h3>
          <p>
            If spouses can't agree, the court can order the sale. This is called a "partition sale" or "forced sale." The court may appoint a neutral real estate agent to handle the transaction.
          </p>
          <p className="mt-4">
            Learn more:
            {' '}
            <Link href="/court-ordered-home-sale" className="text-blue-600 underline hover:text-blue-700">Court-Ordered Home Sale</Link>
          </p>

          <h2>Legal Requirements</h2>
          <h3>Both Spouses' Signatures</h3>
          <p>
            If both spouses are on the title, you typically need both signatures to sell. This is true even if only one spouse wants to sell. However, court orders can override this requirement.
          </p>

          <h3>Court Approval</h3>
          <p>
            Depending on your situation and state laws, you may need court approval to sell during divorce. Your attorney can advise on whether court approval is required in your case.
          </p>

          <h3>Settlement Agreement</h3>
          <p>
            If you have a settlement agreement, it may specify sale terms, timeline, and proceeds distribution. You must follow these terms when selling.
          </p>

          <h2>Nevada-Specific Considerations</h2>
          <p>
            In Nevada, a community property state:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Both spouses typically have equal rights to community property</li>
            <li>Both signatures usually required if both on title</li>
            <li>Court can order sale if spouses can't agree</li>
            <li>Proceeds typically divided 50/50 unless otherwise specified</li>
          </ul>

          <h2>What If One Spouse Won't Agree?</h2>
          <p>
            If one spouse refuses to sell, you have options:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Mediation:</strong>
              {' '}
              Work with a mediator to reach agreement
            </li>
            <li>
              <strong>Court order:</strong>
              {' '}
              Petition court to order the sale
            </li>
            <li>
              <strong>Buyout:</strong>
              {' '}
              One spouse buys out the other's share
            </li>
            <li>
              <strong>Wait:</strong>
              {' '}
              Delay sale until agreement is reached or court orders it
            </li>
          </ul>
          <p className="mt-4">
            Learn more:
            {' '}
            <Link href="/one-spouse-wont-sell-house-divorce" className="text-blue-600 underline hover:text-blue-700">One Spouse Won't Sell</Link>
          </p>

          <h2>Tax Implications</h2>
          <p>
            When you sell affects taxes:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Before divorce (filing jointly):</strong>
              {' '}
              Up to $500,000 exclusion
            </li>
            <li>
              <strong>After divorce:</strong>
              {' '}
              Each spouse can exclude up to $250,000
            </li>
          </ul>
          <p className="mt-4">
            Learn more:
            {' '}
            <Link href="/capital-gains-tax-divorce-home-sale" className="text-blue-600 underline hover:text-blue-700">Capital Gains Tax Guide</Link>
          </p>

          <h2>How to Proceed</h2>
          <p>
            If you want to sell your house during divorce:
          </p>
          <ol className="list-decimal space-y-2 pl-6">
            <li>
              <strong>Consult with attorney:</strong>
              {' '}
              Understand legal requirements
            </li>
            <li>
              <strong>Get home valuation:</strong>
              {' '}
              Know your home's value for property division
            </li>
            <li>
              <strong>Discuss with spouse:</strong>
              {' '}
              Try to reach agreement
            </li>
            <li>
              <strong>Choose divorce real estate specialist:</strong>
              {' '}
              Work with someone who understands divorce sales
            </li>
            <li>
              <strong>Obtain necessary approvals:</strong>
              {' '}
              Court approval or spouse agreement
            </li>
            <li>
              <strong>List and sell:</strong>
              {' '}
              Proceed with sale according to agreement/order
            </li>
          </ol>

          <h2>Get Expert Help</h2>
          <p>
            Selling during divorce is possible, but it requires understanding legal requirements and coordinating with your spouse and attorney. Dr. Jan Duffy helps you navigate this process, ensuring all requirements are met and the sale proceeds smoothly.
          </p>
          <div className="my-8 border-l-4 border-blue-600 bg-blue-50 p-6">
            <h3 className="mb-2 text-xl font-semibold">Ready to Sell Your House During Divorce?</h3>
            <p className="mb-4">
              Schedule a confidential consultation with Dr. Jan Duffy to discuss your situation and learn how to proceed with selling your house during divorce.
            </p>
            <CalendlyLink
              className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Schedule Your Consultation
            </CalendlyLink>
          </div>

          <h2>Related Resources</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li><Link href="/selling-home-during-divorce" className="text-blue-600 underline hover:text-blue-700">Selling Home During Divorce</Link></li>
            <li><Link href="/how-to-sell-house-during-divorce" className="text-blue-600 underline hover:text-blue-700">How to Sell House During Divorce</Link></li>
            <li><Link href="/one-spouse-wont-sell-house-divorce" className="text-blue-600 underline hover:text-blue-700">One Spouse Won't Sell</Link></li>
            <li><Link href="/court-ordered-home-sale" className="text-blue-600 underline hover:text-blue-700">Court-Ordered Sales</Link></li>
          </ul>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
