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

type IStagingProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-home-staging';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Home Staging Tips Las Vegas (2027) | Dr. Jan Duffy',
    description:
      'Las Vegas divorce home staging that respects both spouses while improving MLS appeal. Call Dr. Jan Duffy at (702) 500-1955 for listing strategy and stager referrals.',
    keywords: 'divorce home staging, home staging divorce, staging tips divorce',
    alternates: { canonical, languages },
  };
}

export default async function HomeStaging(props: IStagingProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/divorce-home-staging';
  const stagingFaqs = [
    {
      question: 'Should we stage a Las Vegas home before listing during divorce?',
      answer:
        'Staging often shortens days on market and can improve offers when both spouses agree on budget and access. Dr. Jan Duffy coordinates timing with your listing plan and neutral showing rules.',
    },
    {
      question: 'Who pays for staging in a Nevada divorce sale?',
      answer:
        'Cost sharing follows your settlement or temporary orders; many couples split marketing expenses from net proceeds. Document agreements with counsel before booking staging work.',
    },
  ];
  const serviceSchema = generateServiceSchema(
    'Home Staging Services',
    'Expert home staging tips for selling during divorce. Maximize appeal and value with professional staging guidance.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );
  const articleSchema = generateArticleSchema(
    'Divorce Home Staging Tips Las Vegas',
    'Expert home staging tips for selling during divorce in Las Vegas and Henderson.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(stagingFaqs);

  return (
    <>
      <StructuredData data={[serviceSchema, articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Divorce Home Staging Tips Las Vegas"
        heroSubhead="Maximize Appeal and Value"
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        showHomeValue
        extractableLead={(
          <ExtractableAnswerBlock heading="Should we stage a Las Vegas home before listing during divorce?">
            <p>
              Staging often shortens days on market and can improve offers when both spouses agree on budget and access. Dr. Jan Duffy coordinates timing with your listing plan and neutral showing rules.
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
          <h2>Staging a Clark County home during divorce</h2>
          <p>
            Neutral depersonalizing and curb appeal help Las Vegas listings show well without reopening conflict over belongings. Align staging spend with
            {' '}
            <Link href="/preparing-home-sale-divorce" className="text-blue-600 underline hover:text-blue-700">
              preparing for a divorce sale
            </Link>
            {' '}
            or call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">
              {SITE_PHONE_DISPLAY}
            </a>
            {' '}
            to plan showing logistics with both spouses.
          </p>
          <h2>Home Staging for Divorce Sales</h2>
          <p>
            Professional home staging can significantly increase your home's appeal and value, helping it sell faster and for more money. During divorce, staging requires sensitivity to the emotional dynamics while maximizing practical appeal. Dr. Jan Duffy provides staging guidance and can recommend staging professionals who understand the divorce context.
          </p>

          <h3>Why Staging Matters</h3>
          <p>
            Staged homes typically sell faster and for higher prices than unstaged homes. Professional staging helps buyers envision themselves in the space, increasing appeal and value.
          </p>

          <h2>Staging Tips for Divorce Sales</h2>
          <p>
            Effective staging during divorce balances maximizing appeal with respecting the emotional context. Here are key tips for staging your home during divorce.
          </p>

          <h3>Depersonalize</h3>
          <p>
            Removing personal items helps buyers envision themselves in the home. This can be emotionally challenging during divorce but is important for maximizing appeal.
          </p>

          <h3>Neutralize</h3>
          <p>
            Neutral colors and decor appeal to the widest range of buyers. This helps maximize appeal and value.
          </p>

          <h3>Highlight Strengths</h3>
          <p>
            Professional staging highlights your home's strengths while minimizing weaknesses. This helps maximize value and appeal.
          </p>

          <h2>Living in the Home While It&apos;s on the Market</h2>
          <p>
            The decision of whether one or both spouses stay in the property during the sale depends on finances and what you can afford. Vacated and staged homes often sell faster and for more money. If someone must stay, remove all personal items—family photos, children&apos;s belongings—so buyers can visualize themselves in the space. The person who stays should keep the home clean and ready to show at a moment&apos;s notice. Having one person remain can help with housing costs if you cannot afford mortgage plus separate rent. See our
            {' '}
            <Link href="/divorce-real-estate-guide-divorcing-couples" className="text-blue-600 underline hover:text-blue-700">Real Estate Guide for Divorcing Couples</Link>
            {' '}
            for more on this topic.
          </p>

          <h2>Get Staging Guidance Today</h2>
          <p>
            Professional staging can significantly impact your sale. Schedule a consultation with Dr. Jan Duffy today and get expert staging guidance for your divorce home sale.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
