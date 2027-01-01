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
  generateLocalBusinessSchema,
  generateServiceSchema,
} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

type IInspiradaProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-realtor-inspirada';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Inspirada Divorce Realtor | Las Vegas (2027)',
    description:
      'Inspirada neutral divorce listing and buyout help—local comps, MLS timing, and equity clarity. Dr. Jan Duffy: (702) 500-1955.',
    keywords: 'Inspirada Henderson divorce realtor, divorce real estate agent Inspirada NV, selling house divorce Inspirada, Henderson master planned divorce realtor',
    alternates: { canonical, languages },
  };
}

export default async function Inspirada(props: IInspiradaProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const currentPath = '/divorce-realtor-inspirada';
  const inspiradaFaqs = [
    {
      question: 'Should Inspirada divorce comps include nearby Henderson villages?',
      answer:
        'Start inside Inspirada and comparable Henderson master plans. Crossing into older valley inventory without adjustment can skew a 50/50 equity split.',
    },
    {
      question: 'Can one spouse keep an Inspirada home through refinance buyout?',
      answer:
        'Often yes if the lender qualifies one borrower and the decree assigns the asset. Begin with a written value and net sheet before you promise a buyout number in mediation.',
    },
  ];
  const localBusinessSchema = generateLocalBusinessSchema('Inspirada');
  const serviceSchema = generateServiceSchema(
    'Inspirada Divorce Real Estate Services',
    'Inspirada Henderson divorce realtor assisting with valuations, listings, and buyouts for divorcing homeowners.',
    'Inspirada',
  );
  const articleSchema = generateArticleSchema(
    'Inspirada Henderson Divorce Realtor',
    'Divorce real estate services for Inspirada homeowners.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(inspiradaFaqs);
  return (
    <>
      <StructuredData data={[localBusinessSchema, serviceSchema, articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Inspirada Henderson Divorce Realtor"
        heroSubhead="Divorce Real Estate Agent Inspirada NV"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Who is the divorce realtor for Inspirada?">
            <p>
              Inspirada divorces need Henderson master-plan comps and HOA-aware net sheets. Dr. Jan Duffy coordinates listing steps with your attorney—browse
              {' '}
              <Link href="/divorce-henderson-homes-for-sale" className="text-blue-600 underline hover:text-blue-700">
                divorce Henderson homes for sale
              </Link>
              {' '}
              or call
              {' '}
              <a href={`tel:${SITE_PHONE_TEL}`} className="text-blue-600 underline hover:text-blue-700">
                {SITE_PHONE_DISPLAY}
              </a>
              .
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Inspirada Divorce Real Estate Expertise</h2>
          <p>
            Inspirada is a master-planned community in Henderson offering newer homes and excellent amenities. When going through divorce in Inspirada, you need specialized real estate expertise. Dr. Jan Duffy provides comprehensive divorce real estate services for Inspirada homeowners.
          </p>

          <h2>Inspirada Divorce Services</h2>
          <p>
            Dr. Jan Duffy provides comprehensive divorce real estate services for Inspirada homeowners, ensuring your property transaction supports your overall divorce resolution.
          </p>

          <h2>Get Started Today</h2>
          <p>
            Schedule a confidential consultation with Dr. Jan Duffy to discuss your Inspirada property.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
