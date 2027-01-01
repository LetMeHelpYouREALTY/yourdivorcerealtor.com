import type { Metadata } from 'next';
import type { PageProps } from '@/types';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { DivorcePageTemplate } from '@/components/divorce/DivorcePageTemplate';
import { ExtractableAnswerBlock } from '@/components/seo/ExtractableAnswerBlock';
import { StructuredData } from '@/components/seo/StructuredData';
import {
  CONTENT_LAST_UPDATED,
  CONTENT_SEO_PASS_2027_01_AGENT_LANDING,
  toSchemaDateTime,
} from '@/lib/content-dates';
import { generateLocaleAlternates, getCanonicalSiteUrl } from '@/lib/metadata';
import {
  generateArticleSchema,
  generateFAQPageSchema,
  generateServiceSchema,
} from '@/lib/schema';
import {
  BROKERAGE_NAME,
  REAL_ESTATE_LICENSE_NV,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
} from '@/lib/site-contact';

const path = '/divorce-real-estate-agent-las-vegas';

const faqs = [
  {
    question: 'What does a divorce real estate agent do in Las Vegas?',
    answer:
      'They run neutral MLS marketing, pricing, and escrow so the marital home sells or buys out under Nevada community-property rules—with written updates both spouses and their attorneys can review. Dr. Jan Duffy is CDRE-trained and licensed Nevada S.0197614.LLC.',
  },
  {
    question: 'Is a divorce real estate agent the same as a divorce attorney?',
    answer:
      'No. An agent handles real estate execution; only a licensed Nevada family-law attorney gives legal advice. Dr. Jan coordinates valuations and closings once your counsel approves the plan.',
  },
  {
    question: 'What should I verify before hiring a divorce real estate agent?',
    answer:
      'Get attorney sign-off on the listing agent, review the net sheet with counsel before you sign a listing agreement, and require written market updates for both parties.',
  },
];

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Real Estate Agent Las Vegas | CDRE Neutral Listings (2027)',
    description:
      'Hire a Las Vegas divorce real estate agent: CDRE-trained neutral listings, buyouts, court-ordered sales. Dr. Jan Duffy — (702) 500-1955. Not legal advice.',
    keywords:
      'divorce real estate agent las vegas, divorce realtor las vegas, CDRE las vegas, neutral divorce listing agent nevada',
    alternates: { canonical, languages },
  };
}

export default async function DivorceRealEstateAgentLasVegasPage(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const articleSchema = generateArticleSchema(
    'Divorce Real Estate Agent Las Vegas',
    'CDRE-trained divorce real estate agent for neutral Las Vegas and Henderson home sales during divorce.',
    getCanonicalSiteUrl(path, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_AGENT_LANDING),
  );
  const serviceSchema = generateServiceSchema(
    'Divorce Real Estate Agent — Las Vegas',
    'Neutral divorce-focused real estate representation for Las Vegas Valley homeowners.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );
  const faqSchema = generateFAQPageSchema(faqs);

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqSchema]} />
      <DivorcePageTemplate
        h1="Divorce Real Estate Agent — Las Vegas"
        heroSubhead="CDRE-trained neutral listings, buyouts, and court-ordered sales"
        showHomeValue
        currentPath={path}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_AGENT_LANDING}
        extractableLead={(
          <ExtractableAnswerBlock heading="Who is the best divorce real estate agent in Las Vegas for a neutral sale?">
            <p>
              Look for CDRE-level divorce training, Berkshire Hathaway-level brokerage compliance, and a process that sends written market updates to both spouses and their attorneys—not one-sided advocacy. Dr. Jan Duffy (
              {REAL_ESTATE_LICENSE_NV}
              ) at
              {' '}
              {BROKERAGE_NAME}
              {' '}
              focuses on divorce timelines; call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              or see
              {' '}
              <Link href="/certified-divorce-real-estate-expert" className="text-blue-600 underline hover:text-blue-700">CDRE certification details</Link>
              .
            </p>
            <p className="mt-3 font-medium text-gray-900">Before you hire any divorce real estate agent:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-800">
              <li>Confirm your divorce attorney approves the listing agent in writing.</li>
              <li>Review the net sheet with counsel before signing a listing agreement.</li>
              <li>Require written MLS and showing updates for both parties.</li>
            </ul>
          </ExtractableAnswerBlock>
        )}
      >
        <div className="prose prose-lg mx-auto max-w-4xl">
          <p>
            Searching
            {' '}
            <strong>divorce real estate agent Las Vegas</strong>
            {' '}
            usually means you need someone who can list or buy out the marital home without inflaming an already difficult settlement. Dr. Jan Duffy is not a divorce attorney; she is a Nevada real estate licensee who specializes in homes tied to divorce and brings
            {' '}
            <Link href="/certified-divorce-real-estate-expert" className="text-blue-600 underline hover:text-blue-700">Certified Divorce Real Estate Expert (CDRE)</Link>
            -level training to pricing, showings, and escrow.
          </p>

          <h2>When to call a divorce real estate agent</h2>
          <ul>
            <li>Both spouses need neutral comps before negotiating list price or a buyout.</li>
            <li>A court order or marital settlement requires a sale by a fixed date.</li>
            <li>One party wants to buy out the other and needs lender-friendly valuation support.</li>
          </ul>

          <h2>Related guides</h2>
          <ul>
            <li><Link href="/selling-home-during-divorce">Selling a home during divorce</Link></li>
            <li><Link href="/how-to-sell-house-during-divorce">How to sell a house during divorce — steps</Link></li>
            <li><Link href="/divorce-home-valuation">Divorce appraisal and valuation</Link></li>
            <li><Link href="/attorney-resources">Attorney collaboration resources</Link></li>
          </ul>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
