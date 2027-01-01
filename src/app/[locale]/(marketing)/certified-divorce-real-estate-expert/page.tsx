import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { DivorcePageTemplate } from '@/components/divorce/DivorcePageTemplate';
import { ExtractableAnswerBlock } from '@/components/seo/ExtractableAnswerBlock';
import { StructuredData } from '@/components/seo/StructuredData';
import {
  CONTENT_LAST_UPDATED,
  CONTENT_SEO_PASS_2027_01_CDRE_QUERY,
  toSchemaDateTime,
} from '@/lib/content-dates';
import { generateLocaleAlternates, getCanonicalSiteUrl } from '@/lib/metadata';
import {
  generateArticleSchema,
  generateFAQPageSchema,
  generateServiceSchema,

} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

type ICDREProps = {
  params: Promise<{ locale: string }>;
};

const path = '/certified-divorce-real-estate-expert';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Real Estate Agent Las Vegas | CDRE Specialist (2027)',
    description:
      'Las Vegas divorce real estate agent (CDRE-trained): neutral listings, dual-party updates, buyouts, court-ordered sales. Call (702) 500-1955 or book online.',
    keywords: 'real estate divorce specialist, CDRE real estate agent Nevada, certified divorce real estate expert Las Vegas, divorce real estate certification',
    alternates: { canonical, languages },
  };
}

export default async function CDRE(props: ICDREProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/certified-divorce-real-estate-expert';

  const cdreFaqs = [
    {
      question: 'What is a real estate divorce specialist?',
      answer: 'A real estate divorce specialist (often CDRE-certified) coordinates neutral home sales, buyouts, and valuations when spouses disagree. In Las Vegas, Dr. Jan Duffy aligns Realtors, attorneys, and escrow so the marital home settles without taking sides.',
    },
    {
      question: 'Why hire a CDRE instead of a traditional agent?',
      answer: 'Divorce deals need court-order compliance, dual-signature workflows, and equity math traditional agents rarely train for. CDRE coursework covers Nevada community property, buyouts, and timeline escalation.',
    },
    {
      question: 'What should I confirm before hiring a divorce real estate agent in Las Vegas?',
      answer:
        'Get written consent from your divorce attorney before signing a listing agreement, have counsel review the net sheet against the proposed list price, and require written market updates that go to both spouses and their attorneys.',
    },
  ];

  const articleSchema = generateArticleSchema(
    'Divorce Real Estate Specialist Las Vegas | CDRE Expert',
    'Real estate divorce specialist in Las Vegas: CDRE-trained neutral listing, buyouts, and court-ordered sales.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_CDRE_QUERY),
  );
  const faqPageSchema = generateFAQPageSchema(cdreFaqs);
  const serviceSchema = generateServiceSchema(
    'Certified Divorce Real Estate Expert Services',
    'CDRE real estate agent Nevada. Certified Divorce Real Estate Expert (CDRE) services in Las Vegas. Specialized training and expertise for divorce transactions.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Divorce Real Estate Specialist — Las Vegas CDRE"
        heroSubhead="Neutral expertise for property division"
        currentPath={currentPath}
        showHomeValue
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_CDRE_QUERY}
        extractableLead={(
          <ExtractableAnswerBlock heading="Who is a divorce real estate agent in Las Vegas?">
            <p>
              A divorce real estate agent (often CDRE-certified) runs neutral MLS marketing, valuations, and escrow so the marital home sells or buys out per your Nevada settlement—not one spouse&apos;s side. Dr. Jan Duffy is CDRE-trained at Berkshire Hathaway HomeServices Nevada Properties; call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              or see
              {' '}
              <Link href="/how-to-sell-house-during-divorce" className="text-blue-600 underline hover:text-blue-700">how to sell during divorce</Link>
              .
            </p>
            <p className="mt-3 font-medium text-gray-900">Before you hire:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-800">
              <li>Confirm your divorce attorney agrees to the listing agent in writing.</li>
              <li>Review the net sheet with counsel before you sign a listing agreement.</li>
              <li>Require written market updates for both parties and their attorneys.</li>
            </ul>
          </ExtractableAnswerBlock>
        )}
      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>What is a CDRE Real Estate Agent?</h2>
          <p>
            A CDRE (Certified Divorce Real Estate Expert) real estate agent is a professional who has received specialized training in handling real estate transactions during divorce. This certification, offered through the Ilumni® Institute, provides comprehensive education on the legal, financial, and emotional aspects of divorce real estate, ensuring professionals have the expertise needed to handle these complex transactions effectively.
          </p>
          <p>
            CDRE real estate agents in Nevada understand the unique challenges of divorce transactions, including property division laws, court-ordered sales, buyout calculations, and the emotional dynamics that make divorce real estate fundamentally different from traditional transactions.
          </p>

          <h3>CDRE Certification and Specialized Training</h3>
          <p>
            CDRE certification involves comprehensive training on divorce real estate, including property division, court-ordered sales, buyouts, and the unique challenges of divorce transactions. This specialized training ensures CDRE professionals have the expertise needed to handle these complex situations. CDRE real estate agents in Nevada must complete rigorous coursework covering:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Nevada community property laws and property division</li>
            <li>Court-ordered home sales and compliance</li>
            <li>Buyout calculations and refinancing strategies</li>
            <li>Emotional dynamics and neutral representation</li>
            <li>Attorney coordination and legal requirements</li>
            <li>Timeline management and escalation protocols</li>
          </ul>

          <h2>Why CDRE Certification Matters</h2>
          <p>
            Divorce real estate requires specialized expertise that goes beyond standard real estate training. CDRE certification ensures professionals have the knowledge and skills needed to handle these complex transactions effectively, supporting better outcomes for divorcing homeowners.
          </p>

          <h2>Dr. Jan Duffy's CDRE Expertise</h2>
          <p>
            Dr. Jan Duffy brings CDRE-level expertise to every divorce real estate transaction, ensuring you receive specialized service that addresses the unique challenges of divorce transactions. Her expertise supports better outcomes and smoother processes.
          </p>

          <h2>Get CDRE-Level Service Today</h2>
          <p>
            When you work with Dr. Jan Duffy, you receive CDRE-level expertise and specialized service. For the exact query
            {' '}
            <strong>divorce real estate agent Las Vegas</strong>
            , see the dedicated
            {' '}
            <Link href="/divorce-real-estate-agent-las-vegas" className="text-blue-600 underline hover:text-blue-700">Las Vegas divorce real estate agent</Link>
            {' '}
            page. Schedule a consultation today and experience the difference specialized divorce real estate expertise makes.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
