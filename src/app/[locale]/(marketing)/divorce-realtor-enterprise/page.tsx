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

type IEnterpriseProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-realtor-enterprise';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Enterprise Divorce Realtor | Las Vegas (2027)',
    description:
      'Enterprise neutral divorce listing and buyout help—local comps, MLS timing, and equity clarity. Dr. Jan Duffy: (702) 500-1955.',
    keywords: 'Enterprise Las Vegas divorce realtor, divorce real estate agent Enterprise NV, selling house divorce Enterprise, Las Vegas divorce property division expert',
    alternates: { canonical, languages },
  };
}

export default async function Enterprise(props: IEnterpriseProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const currentPath = '/divorce-realtor-enterprise';
  const enterpriseFaqs = [
    {
      question: 'How fast are Enterprise divorce homes selling right now?',
      answer:
        'Days on market shift with interest rates and new construction nearby. Dr. Jan Duffy pulls live MLS stats for your Enterprise tract before you commit to a list price or buyout.',
    },
    {
      question: 'Can one spouse buy out the other and keep an Enterprise home?',
      answer:
        'Buyouts need a defensible value, lender approval, and quitclaim or refinancing steps. Start with documented comps and a net sheet both attorneys can approve.',
    },
  ];
  const localBusinessSchema = generateLocalBusinessSchema('Enterprise');
  const serviceSchema = generateServiceSchema(
    'Enterprise Divorce Real Estate Services',
    'Enterprise Las Vegas divorce realtor helping divorcing homeowners sell houses, negotiate buyouts, and manage property division.',
    'Enterprise',
  );
  const articleSchema = generateArticleSchema(
    'Enterprise Las Vegas Divorce Realtor',
    'Divorce real estate services for Enterprise, Nevada homeowners.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(enterpriseFaqs);
  return (
    <>
      <StructuredData data={[localBusinessSchema, serviceSchema, articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Enterprise Las Vegas Divorce Realtor"
        heroSubhead="Divorce Real Estate Agent Enterprise NV"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Who is the divorce realtor for Enterprise, Nevada?">
            <p>
              Enterprise divorces often weigh newer master-planned inventory against resale homes—both need tract-level comps, not valley-wide guesses. Dr. Jan Duffy builds net sheets and listing calendars; see
              {' '}
              <Link href="/divorce-las-vegas-homes-for-sale" className="text-blue-600 underline hover:text-blue-700">
                Las Vegas homes for sale during divorce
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

          <h2>Enterprise Divorce Real Estate Expertise</h2>
          <p>
            Enterprise offers growing neighborhoods and master-planned communities. When going through divorce in Enterprise, you need specialized real estate expertise. Dr. Jan Duffy provides comprehensive divorce real estate services for Enterprise homeowners.
          </p>

          <h2>Enterprise Divorce Services</h2>
          <p>
            Dr. Jan Duffy provides comprehensive divorce real estate services for Enterprise homeowners, ensuring your property transaction supports your overall divorce resolution.
          </p>

          <h2>Get Started Today</h2>
          <p>
            Schedule a confidential consultation with Dr. Jan Duffy to discuss your Enterprise property and learn how specialized divorce real estate expertise can support your situation.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
