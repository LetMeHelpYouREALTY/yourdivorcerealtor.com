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

type IPreparingProps = {
  params: Promise<{ locale: string }>;
};

const path = '/preparing-home-sale-divorce';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Preparing Your Home for Sale During Divorce (2027) | Dr. Jan Duffy',
    description: 'Prep and neutral staging for Clark County divorce listings without escalating conflict. Call Dr. Jan Duffy at (702) 500-1955 before photos and showings start.',
    keywords: 'preparing home sale divorce, home staging divorce, divorce home preparation',
    alternates: { canonical, languages },
  };
}

export default async function PreparingHomeSale(props: IPreparingProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/preparing-home-sale-divorce';
  const prepFaqs = [
    {
      question: 'How do you prepare a home for sale during divorce?',
      answer: 'Agree on repairs, decluttering, and who funds pre-list work. Neutral schedules for vendors and photos reduce conflict while keeping the home market-ready for Las Vegas buyers.',
    },
    {
      question: 'Should we stage before listing in a divorce sale?',
      answer: 'Light staging and clean repairs often shorten days on market. Dr. Jan Duffy recommends fixes with clear ROI and documents who pays so escrow credits stay predictable.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Preparing Your Home for Sale During Divorce',
    'Expert guidance for preparing your home for sale during divorce in Las Vegas.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(prepFaqs);
  const serviceSchema = generateServiceSchema(
    'Home Preparation Services',
    'Expert guidance for preparing your home for sale during divorce. Maximize value while respecting the emotional dynamics.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Preparing Your Home for Sale During Divorce"
        heroSubhead="Maximize Value While Respecting Emotions"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="How should you prepare a Las Vegas home for a divorce sale?">
            <p>
              Align on repairs, cleaning, and showing access in writing, then schedule vendors on neutral windows so both spouses stay informed. See
              {' '}
              <Link href="/divorce-home-staging" className="text-blue-600 underline hover:text-blue-700">divorce home staging</Link>
              {' '}
              tips and call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              so Dr. Jan Duffy coordinates prep before MLS photos.
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Preparing Your Home for Sale During Divorce</h2>
          <p>
            Preparing a home for sale during divorce requires balancing practical considerations with emotional sensitivity. You want to maximize your property's value while respecting the emotional dynamics of the situation. Dr. Jan Duffy helps coordinate property preparation, ensuring your home is presented in its best light while being sensitive to the divorce context.
          </p>

          <h3>The Emotional Component</h3>
          <p>
            Preparing a home for sale during divorce can be emotionally challenging. It means letting go of a space filled with memories. Dr. Jan Duffy understands this emotional component and helps coordinate preparation with sensitivity.
          </p>

          <h2>Property Preparation Steps</h2>
          <p>
            Effective preparation involves cleaning, decluttering, minor repairs, and sometimes staging. Dr. Jan Duffy helps prioritize preparation tasks that provide the best return on investment while respecting your situation and timeline.
          </p>

          <h2>Get Preparation Guidance Today</h2>
          <p>
            Proper preparation maximizes your property's value and helps your home sell faster. Schedule a consultation with Dr. Jan Duffy today and get expert guidance for preparing your home for sale during divorce.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
