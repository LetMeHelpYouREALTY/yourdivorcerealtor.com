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

type IParadiseProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-realtor-paradise';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Paradise Divorce Realtor | Las Vegas (2027)',
    description:
      'Paradise neutral divorce listing and buyout help—local comps, MLS timing, and equity clarity. Dr. Jan Duffy: (702) 500-1955.',
    keywords: 'Paradise Las Vegas divorce realtor, divorce real estate agent Paradise NV, selling house divorce Paradise, Las Vegas Strip area divorce realtor',
    alternates: { canonical, languages },
  };
}

export default async function Paradise(props: IParadiseProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const currentPath = '/divorce-realtor-paradise';
  const paradiseFaqs = [
    {
      question: 'Is Paradise Las Vegas a separate city for divorce home sales?',
      answer:
        'Paradise is an unincorporated Las Vegas Valley area with its own ZIP codes and MLS submarkets. Comps should match your immediate neighborhood—not only a generic “Las Vegas” median.',
    },
    {
      question: 'Can we coordinate a Paradise listing with hotel-shift work schedules?',
      answer:
        'Showing windows and negotiation timelines can be tailored when one spouse works Strip hours. Dr. Jan Duffy documents availability so marketing does not derail mediation dates.',
    },
  ];
  const localBusinessSchema = generateLocalBusinessSchema('Paradise');
  const serviceSchema = generateServiceSchema(
    'Paradise Divorce Real Estate Services',
    'Paradise Las Vegas divorce realtor providing property division guidance, house sale strategy, and neutral representation for divorcing homeowners.',
    'Paradise',
  );
  const articleSchema = generateArticleSchema(
    'Paradise Las Vegas Divorce Realtor',
    'Divorce real estate guidance for Paradise, Nevada homeowners.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(paradiseFaqs);
  return (
    <>
      <StructuredData data={[localBusinessSchema, serviceSchema, articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Paradise Las Vegas Divorce Realtor"
        heroSubhead="Divorce Real Estate Agent Paradise NV"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Who handles divorce listings in Paradise, Las Vegas?">
            <p>
              Paradise sellers need hyperlocal comps—condos, townhomes, and single-family pockets each trade differently near the resort corridor. Dr. Jan Duffy maps net proceeds and MLS timing; pair with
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

          <h2>Paradise Divorce Real Estate Expertise</h2>
          <p>
            Paradise offers diverse housing options and central Las Vegas location. When going through divorce in Paradise, you need specialized real estate expertise. Dr. Jan Duffy provides comprehensive divorce real estate services for Paradise homeowners.
          </p>

          <h2>Paradise Divorce Services</h2>
          <p>
            Dr. Jan Duffy provides comprehensive divorce real estate services for Paradise homeowners, ensuring your property transaction supports your overall divorce resolution.
          </p>

          <h2>Get Started Today</h2>
          <p>
            Schedule a confidential consultation with Dr. Jan Duffy to discuss your Paradise property.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
