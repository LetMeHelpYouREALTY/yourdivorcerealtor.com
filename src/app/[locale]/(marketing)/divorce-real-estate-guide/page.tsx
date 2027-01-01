import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { DivorcePageTemplate } from '@/components/divorce/DivorcePageTemplate';
import { ExtractableAnswerBlock } from '@/components/seo/ExtractableAnswerBlock';
import { StructuredData } from '@/components/seo/StructuredData';
import { CONTENT_LAST_UPDATED, CONTENT_SEO_PASS_2027_01_LEAD, toSchemaDateTime } from '@/lib/content-dates';
import { generateLocaleAlternates, getCanonicalSiteUrl, siteUrl } from '@/lib/metadata';
import {
  generateArticleSchema,
  generateFAQPageSchema,
  generateServiceSchema,
  generateUrlItemListSchema,
} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

const path = '/divorce-real-estate-guide';

type IGuideProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Real Estate Guide Las Vegas (2027) | Sell, Buyout, Split',
    description: 'Las Vegas divorce real estate hub: valuation, selling during divorce, buyouts, and Nevada property division. Start here or call (702) 500-1955.',
    keywords: 'divorce real estate guide, complete guide divorce property, las vegas divorce guide',
    alternates: { canonical, languages },
  };
}

export default async function CompleteGuide(props: IGuideProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/divorce-real-estate-guide';
  const articleSchema = generateArticleSchema(
    'Complete Guide to Divorce Real Estate Las Vegas',
    'Comprehensive guide to divorce real estate in Las Vegas. Everything you need to know about property division, home sales, and fresh starts.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_LEAD),
  );
  const guideFaqs = [
    {
      question: 'Where do I start with divorce real estate in Las Vegas?',
      answer: 'Start with a confidential consult, a neutral home valuation, and clarity on whether you will sell, buy out, or co-own. Then align with your attorney on timing, signatures, and how proceeds or equity will be divided under Nevada law.',
    },
    {
      question: 'Do I need a divorce real estate specialist?',
      answer: 'Divorce transactions need dual approvals, court-order compliance, and neutral communication. A specialist like Dr. Jan Duffy reduces friction between spouses, lenders, and counsel while keeping the MLS process on track.',
    },
  ];
  const faqPageSchema = generateFAQPageSchema(guideFaqs);
  const topGuidesListSchema = generateUrlItemListSchema('Top Las Vegas divorce real estate guides', [
    { name: 'Can I sell my house during divorce?', url: `${siteUrl}/can-i-sell-my-house-during-divorce` },
    { name: 'How to sell a house during divorce', url: `${siteUrl}/how-to-sell-house-during-divorce` },
    { name: 'Divorce home valuation', url: `${siteUrl}/divorce-home-valuation` },
    { name: 'Divorce buyout options', url: `${siteUrl}/divorce-buyout-options` },
    { name: 'Nevada community property and the marital home', url: `${siteUrl}/community-property-divorce-house` },
    { name: 'What to do with the house in divorce', url: `${siteUrl}/what-to-do-with-house-in-divorce` },
    { name: 'Selling during divorce — Nevada guide', url: `${siteUrl}/selling-house-during-divorce-nevada-guide` },
    { name: 'Divorce appraisal services', url: `${siteUrl}/divorce-appraisal-services` },
    { name: 'Who gets the house in a Nevada divorce', url: `${siteUrl}/divorce-property-division` },
  ]);
  const serviceSchema = generateServiceSchema(
    'Divorce Real Estate Guide Services',
    'Comprehensive guide to divorce real estate in Las Vegas. Everything you need to know about property division, home sales, and fresh starts.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema, topGuidesListSchema]} />
      <DivorcePageTemplate
        h1="Complete Guide to Divorce Real Estate Las Vegas"
        heroSubhead="Everything You Need to Know"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Divorce real estate guide for Las Vegas homeowners">
            <p>
              This hub walks through valuation, listing, buyouts, and Nevada property division—linking to detailed pages on
              {' '}
              <Link href="/can-i-sell-my-house-during-divorce" className="text-blue-600 underline hover:text-blue-700">can I sell during divorce</Link>
              ,
              {' '}
              <Link href="/how-to-sell-house-during-divorce" className="text-blue-600 underline hover:text-blue-700">how to sell the house</Link>
              ,
              {' '}
              <Link href="/divorce-home-valuation" className="text-blue-600 underline hover:text-blue-700">divorce home valuation</Link>
              ,
              {' '}
              <Link href="/divorce-buyout-options" className="text-blue-600 underline hover:text-blue-700">buyouts</Link>
              , and
              {' '}
              <Link href="/divorce-settlement-options" className="text-blue-600 underline hover:text-blue-700">settlement options</Link>
              ,
              {' '}
              <Link href="/certified-divorce-real-estate-expert" className="text-blue-600 underline hover:text-blue-700">divorce real estate specialist (CDRE)</Link>
              , and
              {' '}
              <Link href="/community-property-divorce-house" className="text-blue-600 underline hover:text-blue-700">Nevada community property and your home</Link>
              , or see
              {' '}
              <Link href="/divorce-property-division" className="text-blue-600 underline hover:text-blue-700">who gets the house in a Nevada divorce</Link>
              . Questions? Call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              .
            </p>
          </ExtractableAnswerBlock>
        )}
      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Your Comprehensive Divorce Real Estate Guide</h2>
          <p>
            Divorce real estate is complex, involving legal, financial, and emotional considerations. This comprehensive guide covers everything you need to know about handling real estate during divorce in Las Vegas. Whether you're just beginning to consider divorce or you're ready to move forward with a property transaction, this guide provides the information you need to make informed decisions.
          </p>

          <h3>Why This Guide Matters</h3>
          <p>
            Understanding divorce real estate helps you make informed decisions, avoid costly mistakes, and navigate the process with confidence. This guide provides comprehensive information to support your decision-making.
          </p>

          <h2>Understanding Divorce Real Estate</h2>
          <p>
            Divorce real estate is fundamentally different from traditional real estate transactions. It involves emotional dynamics, legal considerations, financial complexities, and often requires coordination with attorneys and court orders. Understanding these differences is essential for successful navigation.
          </p>

          <h3>Why Specialization Matters</h3>
          <p>
            Traditional real estate processes don't work for divorce transactions. Non-specialized realtors apply traditional processes to divorce situations, and that doesn't work. Specialized divorce real estate expertise addresses these unique challenges, ensuring better outcomes.
          </p>

          <h2>Your Property Options</h2>
          <p>
            When it comes to real estate during divorce, you have several options. Understanding all options helps you make informed decisions that support your goals.
          </p>

          <h3>Option 1: Sell and Split Proceeds</h3>
          <p>
            Selling the home and splitting proceeds provides a clean break and gives both parties cash to start fresh. This option works well when neither party wants to keep the home or when keeping it isn't financially feasible.
          </p>

          <h3>Option 2: One Spouse Buys Out the Other</h3>
          <p>
            If one spouse wants to keep the home, they can buy out the other's share. This involves valuation, buyout calculation, and refinancing. This option works well when one party has strong reasons to keep the home.
          </p>

          <h3>Option 3: Co-Own Temporarily</h3>
          <p>
            Some couples choose to co-own temporarily, often to allow children to finish school. This requires clear agreements about expenses, maintenance, and eventual sale.
          </p>

          <h3>Option 4: Refinance to Remove Spouse</h3>
          <p>
            Refinancing removes one spouse from the mortgage, protecting both parties' credit. This requires the remaining spouse to qualify for a new mortgage based on their income alone.
          </p>

          <h2>The Divorce Real Estate Process</h2>
          <p>
            Understanding the process helps you know what to expect and reduces stress. Dr. Jan Duffy's specialized process addresses divorce-specific challenges while ensuring smooth execution.
          </p>

          <h3>Step 1: Consultation and Valuation</h3>
          <p>
            The process begins with a consultation where you learn about your options and get an accurate home valuation. This valuation is essential for property division negotiations.
          </p>

          <h3>Step 2: Decision Making</h3>
          <p>
            Once you understand your options, you'll make decisions about how to handle your property. Dr. Jan Duffy helps you evaluate options and choose the path that makes the most sense.
          </p>

          <h3>Step 3: Execution</h3>
          <p>
            Once decisions are made, Dr. Jan Duffy executes the plan, coordinating with attorneys, lenders, and other professionals to ensure smooth execution.
          </p>

          <h3>Step 4: Closing and Transition</h3>
          <p>
            The final step involves closing the transaction and transitioning to your next chapter. Dr. Jan Duffy guides you through this process, ensuring smooth transitions.
          </p>

          <h2>Key Considerations</h2>
          <p>
            Several key considerations impact divorce real estate decisions. Understanding these considerations helps you make informed choices.
          </p>

          <h3>Financial Considerations</h3>
          <p>
            Financial considerations include equity, mortgage obligations, ongoing expenses, and tax implications. Understanding these helps you make financially sound decisions.
          </p>

          <h3>Legal Considerations</h3>
          <p>
            Legal considerations include property division laws, court orders, and documentation requirements. Dr. Jan Duffy works with attorneys to ensure legal compliance.
          </p>

          <h3>Emotional Considerations</h3>
          <p>
            Divorce is emotionally challenging, and property decisions have emotional components. Dr. Jan Duffy provides compassionate service that acknowledges these challenges.
          </p>

          <h2>Common Mistakes to Avoid</h2>
          <p>
            Understanding common mistakes helps you avoid them. This guide covers mistakes to avoid and how to navigate successfully.
          </p>

          <h3>Waiting Too Long</h3>
          <p>
            Waiting too long to address real estate can complicate divorce and delay your ability to move forward. Early planning supports better outcomes.
          </p>

          <h3>Not Getting Professional Help</h3>
          <p>
            Divorce real estate requires specialized expertise. Not getting professional help can lead to costly mistakes and poor outcomes.
          </p>

          <h3>Emotional Decision Making</h3>
          <p>
            Making decisions based solely on emotion can lead to poor financial outcomes. Balancing emotional and practical considerations is important.
          </p>

          <h2>Get Expert Guidance</h2>
          <p>
            This guide provides comprehensive information, but every situation is unique. Schedule a consultation with Dr. Jan Duffy today and get personalized guidance for your specific situation. Her specialized expertise ensures you receive the support you need to navigate divorce real estate successfully.
          </p>
          <p>
            You are not obligated to disclose divorce to buyers; your agent handles that discreetly. For a full checklist including living in the home during the sale, keeping divorce private, deferred sales, and multiple properties, see our
            {' '}
            <Link href="/divorce-real-estate-guide-divorcing-couples" className="text-blue-600 underline hover:text-blue-700">Real Estate Guide for Divorcing Couples</Link>
            .
          </p>

          <h2>Further Reading</h2>
          <p>
            Expert perspectives from other divorce real estate specialists:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <a
                href="https://jeffmarples.com/blog/real-estate-guide-for-divorcing-couples"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-700"
              >
                Avoid These Mistakes When Selling a Property As a Result of Divorce
              </a>
              {' '}
              — Jeff Marples (San Francisco & Marin)
            </li>
          </ul>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
