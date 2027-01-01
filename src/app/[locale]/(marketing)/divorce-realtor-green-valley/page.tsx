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

type IGreenValleyProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-realtor-green-valley';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Green Valley Divorce Realtor | Las Vegas (2027)',
    description:
      'Green Valley neutral divorce listing and buyout help—local comps, MLS timing, and equity clarity. Dr. Jan Duffy: (702) 500-1955.',
    keywords: 'Green Valley Henderson divorce realtor, divorce real estate agent Green Valley NV, selling house divorce Green Valley, Henderson divorce real estate specialist',
    alternates: { canonical, languages },
  };
}

export default async function GreenValley(props: IGreenValleyProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const currentPath = '/divorce-realtor-green-valley';
  const greenValleyFaqs = [
    {
      question: 'How are Green Valley divorce home values calculated?',
      answer:
        'Use closed sales inside Green Valley with similar living area, pool, and lot. Older valley-wide averages can under- or over-state equity for established Henderson neighborhoods.',
    },
    {
      question: 'Can we sell a Green Valley home before the divorce decree is signed?',
      answer:
        'Often yes when both owners sign listing agreements or a court orders the sale. Align marketing dates with your attorney so possession and proceeds match the settlement draft.',
    },
  ];
  const localBusinessSchema = generateLocalBusinessSchema('Green Valley');
  const serviceSchema = generateServiceSchema(
    'Green Valley Divorce Real Estate Services',
    'Green Valley Henderson divorce realtor helping divorcing homeowners sell houses, manage property division, and plan buyouts with local expertise.',
    'Green Valley',
  );
  const articleSchema = generateArticleSchema(
    'Green Valley Henderson Divorce Realtor',
    'Divorce real estate services for Green Valley homeowners.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(greenValleyFaqs);
  return (
    <>
      <StructuredData data={[localBusinessSchema, serviceSchema, articleSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Green Valley Henderson Divorce Realtor"
        heroSubhead="Divorce Real Estate Agent Green Valley NV"
        showHomeValue
        showCondoListings
        showFamilyHomes
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Who helps sell a house during divorce in Green Valley?">
            <p>
              Green Valley sellers need Henderson comps with pool and lot adjustments—not generic valley medians. Dr. Jan Duffy lines up net sheets with your decree timeline; explore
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

          <h2>Green Valley Divorce Real Estate Expertise</h2>
          <p>
            Green Valley is one of Henderson&apos;s most established and desirable communities, known for nearby schools, master-planned neighborhoods, and strong property values. When you&apos;re going through a divorce in Green Valley, you need specialized real estate expertise that understands both the local market and divorce transaction complexities. Dr. Jan Duffy brings this expertise to Green Valley divorcing homeowners.
          </p>

          <h3>Understanding Green Valley&apos;s Market</h3>
          <p>
            Green Valley&apos;s established nature, nearby public schools, and community amenities create unique market dynamics. Dr. Jan Duffy&apos;s deep knowledge of Green Valley ensures accurate valuations and effective transactions that reflect the community&apos;s true value.
          </p>

          <h2>Green Valley Divorce Services</h2>
          <p>
            Dr. Jan Duffy provides comprehensive divorce real estate services for Green Valley homeowners, including accurate valuations, specialized listing processes, and buyout assistance tailored to the Green Valley market.
          </p>

          <h2>Why Choose Dr. Jan Duffy for Green Valley</h2>
          <p>
            Green Valley divorcing homeowners choose Dr. Jan Duffy for her specialized divorce expertise combined with deep local market knowledge. Her approach ensures optimal outcomes for Green Valley property transactions during divorce.
          </p>

          <h2>Get Started Today</h2>
          <p>
            Schedule a confidential consultation with Dr. Jan Duffy to discuss your Green Valley property and learn how specialized divorce real estate expertise can support your situation.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
