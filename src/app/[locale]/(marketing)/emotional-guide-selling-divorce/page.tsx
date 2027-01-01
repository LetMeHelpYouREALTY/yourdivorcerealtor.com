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

const path = '/emotional-guide-selling-divorce';

type IEmotionalGuideProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Emotional Guide to Selling Your Home in Divorce (2027) | Dr. Jan Duffy',
    description:
      'Selling a Las Vegas home during divorce brings grief and logistics together. Dr. Jan Duffy offers compassionate, neutral guidance—call for a confidential consult. Call (702) 500-1955',
    keywords: 'emotional guide divorce, selling home emotions, divorce emotional support',
    alternates: { canonical, languages },
  };
}

export default async function EmotionalGuide(props: IEmotionalGuideProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/emotional-guide-selling-divorce';
  const emotionalFaqs = [
    {
      question: 'Is it normal to feel grief when selling a marital home in divorce?',
      answer:
        'Yes. Many Clark County homeowners grieve memories tied to the property. Dr. Jan Duffy keeps communication neutral and practical so emotions do not derail MLS timelines or negotiations.',
    },
    {
      question: 'How can we reduce conflict during showings and move-out?',
      answer:
        'Agree on showing windows, lockbox rules, and personal property removal in writing with counsel. A divorce-focused realtor coordinates schedules so neither spouse is surprised by market activity.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Emotional Guide to Selling Your Home in Divorce',
    'Emotional support and guidance for selling your home during divorce. Navigate the emotional challenges with compassion and expertise.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(emotionalFaqs);
  const serviceSchema = generateServiceSchema(
    'Emotional Support Services',
    'Emotional support and guidance for selling your home during divorce. Navigate the emotional challenges with compassion and expertise.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Emotional Guide to Selling Your Home in Divorce"
        heroSubhead="Navigating the Emotional Journey"
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        showHomeValue
        showCondoListings
        showFamilyHomes
        extractableLead={(
          <ExtractableAnswerBlock heading="Is it normal to feel grief when selling a marital home in divorce?">
            <p>
              Yes. Many Clark County homeowners grieve memories tied to the property. Dr. Jan Duffy keeps communication neutral and practical so emotions do not derail MLS timelines or negotiations.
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
          <h2>Emotional realities of selling a Nevada marital home</h2>
          <p>
            Listing in Las Vegas or Henderson can surface grief, anger, and fatigue on top of court deadlines. Pair emotional planning with
            {' '}
            <Link href="/selling-home-during-divorce" className="text-blue-600 underline hover:text-blue-700">
              selling during divorce basics
            </Link>
            {' '}
            or call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">
              {SITE_PHONE_DISPLAY}
            </a>
            {' '}
            for compassionate, neutral listing support.
          </p>
          <h2>Understanding the Emotional Journey</h2>
          <p>
            Selling your home during divorce is more than a financial transaction—it's an emotional journey. Your home represents memories, family life, and a chapter that's closing. Understanding and navigating these emotions is essential for moving forward. Dr. Jan Duffy provides compassionate guidance that acknowledges the emotional challenges while helping you make practical decisions.
          </p>

          <h3>Why Emotions Matter</h3>
          <p>
            Emotions are a natural part of divorce and property decisions. Acknowledging and understanding these emotions helps you make balanced decisions that consider both emotional and practical needs.
          </p>

          <h2>The Emotional Stages of Selling During Divorce</h2>
          <p>
            Selling your home during divorce often involves emotional stages similar to grief. Understanding these stages helps you navigate them more effectively.
          </p>

          <h3>Denial and Resistance</h3>
          <p>
            Initially, you may resist the idea of selling, hoping things will work out differently. This is natural, but eventually, accepting the reality helps you move forward.
          </p>

          <h3>Anger and Frustration</h3>
          <p>
            Anger and frustration are common during divorce, especially when it comes to property decisions. Acknowledging these emotions helps you process them and make clearer decisions.
          </p>

          <h3>Sadness and Loss</h3>
          <p>
            Selling your home means letting go of a space filled with memories. This loss is real and deserves acknowledgment. Dr. Jan Duffy provides compassionate support during this challenging time.
          </p>

          <h3>Acceptance and Moving Forward</h3>
          <p>
            Eventually, acceptance allows you to move forward and make practical decisions. This stage involves recognizing that selling is necessary and focusing on your future.
          </p>

          <h2>Coping Strategies</h2>
          <p>
            Several strategies can help you cope with the emotional challenges of selling during divorce.
          </p>

          <h3>Focus on the Future</h3>
          <p>
            While it's important to acknowledge emotions, focusing on your future helps you move forward. Your home sale is a step toward your new beginning.
          </p>

          <h3>Seek Support</h3>
          <p>
            Don't navigate this alone. Seek support from friends, family, therapists, and professionals like Dr. Jan Duffy who understand the emotional challenges.
          </p>

          <h3>Take Care of Yourself</h3>
          <p>
            Self-care is important during this challenging time. Take care of your physical and emotional health as you navigate the process.
          </p>

          <h2>Making Decisions with Emotions in Mind</h2>
          <p>
            Good decisions balance emotional needs with practical considerations. Dr. Jan Duffy helps you understand both aspects and make decisions that support your overall well-being.
          </p>

          <h2>Your Fresh Start Awaits</h2>
          <p>
            While selling your home during divorce is emotionally challenging, it's also a step toward your fresh start. Your new home, new life, and new beginning await. Dr. Jan Duffy is here to support you through this journey and help you move forward with confidence.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
