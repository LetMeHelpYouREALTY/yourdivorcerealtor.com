import type { Metadata } from 'next';
import type { PageProps } from '@/types';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { DivorcePageTemplate } from '@/components/divorce/DivorcePageTemplate';
import { HomesInventoryCta } from '@/components/divorce/HomesInventoryCta';
import { ExtractableAnswerBlock } from '@/components/seo/ExtractableAnswerBlock';
import { StructuredData } from '@/components/seo/StructuredData';
import { CONTENT_SEO_PASS_2027_01_MARKETING_LEAD, toSchemaDateTime } from '@/lib/content-dates';

import { generateLocaleAlternates, getCanonicalSiteUrl } from '@/lib/metadata';
import { GBP_OFFICE_INLINE } from '@/lib/nap-prose';
import {
  generateArticleSchema,
  generateFAQPageSchema,
  generateServiceSchema,
} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

const path = '/divorce-summerlin-homes-for-sale';
const PAGE_UPDATED = '2026-12-01';

const faqs = [
  {
    question: 'How do I search divorce Summerlin homes for sale during a Nevada divorce?',
    answer: 'Filter MLS by Summerlin villages, price band, and living area, then confirm both titled owners can sign if you are selling. Dr. Jan Duffy pairs live listings with a divorce timeline so showings and offers do not conflict with court dates.',
  },
  {
    question: 'Are Summerlin HOA dues and amenities factored into divorce valuations?',
    answer: 'Yes. Comparable sales should match village, lot size, and square footage; HOA dues affect net proceeds and buyer pool. Ask for comps dated within the last 3–6 months inside Summerlin, not metro-wide averages.',
  },
  {
    question: 'Should I buy in Summerlin right after divorce or rent first?',
    answer: 'It depends on equity timing, lender docs, and whether the marital home is still listed. Many clients rent briefly, then buy once proceeds clear. Map both paths against your decree before locking a lease or offer.',
  },
];

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Summerlin Homes for Sale | Listings & Guidance | Dr. Jan Duffy (2027)',
    description:
      'Browse divorce Summerlin homes for sale with MLS inventory, valuation, and discreet listing help. Dr. Jan Duffy guides Summerlin sellers and buyers through Nevada property division. Call (702) 500-1955',
    keywords:
      'divorce summerlin homes for sale, summerlin homes for sale during divorce, summerlin divorce real estate listings',
    alternates: { canonical, languages },
  };
}

export default async function DivorceSummerlinHomesForSalePage(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const articleSchema = generateArticleSchema(
    'Divorce Summerlin Homes for Sale',
    'MLS search and listing guidance for Summerlin homes tied to divorce transitions.',
    getCanonicalSiteUrl(path, locale),
    toSchemaDateTime(PAGE_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const serviceSchema = generateServiceSchema(
    'Divorce Summerlin Homes for Sale',
    'MLS listing and buyer search for Summerlin homes during divorce in Las Vegas.',
    ['Summerlin', 'Las Vegas', 'Henderson'],
  );
  const faqSchema = generateFAQPageSchema(faqs);

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqSchema]} />
      <DivorcePageTemplate
        h1="Divorce Summerlin Homes for Sale"
        heroSubhead="Live Summerlin inventory with pricing tied to your equity and court calendar."
        showHomeValue
        showFamilyHomes
        showCondoListings
        showHeroInventoryCtas
        heroPhoneLocation="keyword_summerlin_homes_hero"
        familyHomesTitle="Summerlin-area single-family homes for sale"
        familyHomesDescription="Scan live MLS listings by price and square footage, then call to narrow by Summerlin village and divorce timeline."
        condoListingsTitle="Condos and townhomes near Summerlin"
        condoListingsDescription="Lower-maintenance options often reviewed after a marital home sale when the next purchase needs a tighter price band."
        currentPath={path}
        datePublished={PAGE_UPDATED}
        dateModified={PAGE_UPDATED}
        extractableLead={(
          <ExtractableAnswerBlock heading="How do I search divorce Summerlin homes for sale during a Nevada divorce?">
            <p>
              Filter MLS by Summerlin villages, price band, and living area, then confirm both titled owners can sign if you are selling. Dr. Jan Duffy pairs live listings with a divorce timeline so showings and offers do not conflict with court dates.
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
          <p>
            Searching
            {' '}
            <strong>divorce Summerlin homes for sale</strong>
            {' '}
            usually means listing a Summerlin marital home under a settlement plan, or buying the next place inside the master-planned villages after separation. Dr. Jan Duffy (S.0197614.LLC) pairs MLS data with clear net sheets—list price, HOA dues, and timing—not vague “Summerlin lifestyle” talk.
          </p>

          <HomesInventoryCta
            phoneLocation="keyword_summerlin_homes_cta"
            heading="See Summerlin homes that fit your divorce timeline"
            body="Call or book 15 minutes. Bring your price ceiling, preferred square footage, and any settlement dates—then browse live listings on this page."
            secondaryHref="#home-value"
            secondaryLabel="Get a private home valuation"
          />

          <h2>Selling a Summerlin home during divorce</h2>
          <p>
            Dr. Jan Duffy lists Summerlin divorce sellers from
            {' '}
            {GBP_OFFICE_INLINE}
            . Call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">{SITE_PHONE_DISPLAY}</a>
            {' '}
            for village comps and listing dates aligned with your decree.
          </p>
          <p>
            Both titled owners typically must sign listing and closing documents unless a court order says otherwise. A divorce-focused Summerlin listing covers village-level comps, showing rules that reduce conflict, and escrow instructions that match your decree. See
            {' '}
            <Link href="/divorce-realtor-summerlin" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">Summerlin divorce realtor</Link>
            {' '}
            and
            {' '}
            <Link href="/selling-home-during-divorce" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">selling a home during divorce</Link>
            —or call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">{SITE_PHONE_DISPLAY}</a>
            .
          </p>

          <h2>Buying in Summerlin after divorce</h2>
          <p>
            Post-divorce buyers often filter by bedroom count, lot size, and commute to employment centers. Compare Summerlin inventory with
            {' '}
            <Link href="/divorce-las-vegas-homes-for-sale" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">Las Vegas homes for sale during divorce</Link>
            {' '}
            and
            {' '}
            <Link href="/divorce-henderson-homes-for-sale" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">Henderson homes for sale during divorce</Link>
            .
          </p>

          <h2>FAQ</h2>
          {faqs.map(faq => (
            <div key={faq.question} className="mb-6">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}

          <HomesInventoryCta
            phoneLocation="keyword_summerlin_homes_cta_bottom"
            heading="Ready to list or buy in Summerlin?"
            body="Schedule a confidential consult, or call now if a court date or listing deadline is already set."
            listingsLabel="Jump to live listings"
            secondaryHref="/divorce-las-vegas-homes-sold"
            secondaryLabel="Review sold comps approach"
          />
        </div>
      </DivorcePageTemplate>
    </>
  );
}
