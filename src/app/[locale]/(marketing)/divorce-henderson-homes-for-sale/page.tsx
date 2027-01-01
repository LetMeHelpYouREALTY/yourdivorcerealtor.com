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
import { AGENT_LICENSE_INLINE, GBP_OFFICE_INLINE } from '@/lib/nap-prose';
import {
  generateArticleSchema,
  generateFAQPageSchema,
  generateServiceSchema,
} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

const path = '/divorce-henderson-homes-for-sale';
const PAGE_UPDATED = '2026-12-01';

const faqs = [
  {
    question: 'How do I find divorce Henderson homes for sale that match my equity split?',
    answer: 'Start with a defendable value on the marital home, then shop Henderson listings in a price band that fits your share of proceeds and lender guidelines. Dr. Jan Duffy aligns MLS search with your settlement dates so you are not bidding blind.',
  },
  {
    question: 'Do Green Valley and Anthem comps mix with other Henderson villages?',
    answer: 'Prefer same-community comps with similar living area and lot size. Mixing villages without adjustment can overstate or understate equity. Ask for sale date and price per square foot on every comp.',
  },
  {
    question: 'Can we list a Henderson home before the divorce is final?',
    answer: 'Yes when both owners agree or a court order allows it. Nevada community-property rules usually require both titled owners to sign. Coordinate listing terms with your attorney before going live on MLS.',
  },
];

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Henderson Homes for Sale | Listings & Guidance | Dr. Jan Duffy (2027)',
    description:
      'Browse divorce Henderson homes for sale with MLS inventory, valuation, and discreet listing help. Dr. Jan Duffy guides Henderson sellers and buyers through Nevada property division. Call (702) 500-1955',
    keywords:
      'divorce henderson homes for sale, henderson homes for sale during divorce, henderson divorce real estate listings',
    alternates: { canonical, languages },
  };
}

export default async function DivorceHendersonHomesForSalePage(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const articleSchema = generateArticleSchema(
    'Divorce Henderson Homes for Sale',
    'MLS search and listing guidance for Henderson homes tied to divorce transitions.',
    getCanonicalSiteUrl(path, locale),
    toSchemaDateTime(PAGE_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const serviceSchema = generateServiceSchema(
    'Divorce Henderson Homes for Sale',
    'MLS listing and buyer search for Henderson homes during divorce.',
    ['Henderson', 'Green Valley', 'Las Vegas'],
  );
  const faqSchema = generateFAQPageSchema(faqs);

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqSchema]} />
      <DivorcePageTemplate
        h1="Divorce Henderson Homes for Sale"
        heroSubhead="Henderson MLS inventory with net proceeds and timing spelled out."
        showHomeValue
        showFamilyHomes
        showCondoListings
        showHeroInventoryCtas
        heroPhoneLocation="keyword_henderson_homes_hero"
        familyHomesTitle="Henderson-area single-family homes for sale"
        familyHomesDescription="Browse live MLS listings by price and square footage—then call to filter by Henderson community and divorce timeline."
        condoListingsTitle="Henderson condos and townhomes for sale"
        condoListingsDescription="Lower-maintenance inventory often compared after a marital home sale when the next purchase needs a tighter budget."
        currentPath={path}
        datePublished={PAGE_UPDATED}
        dateModified={PAGE_UPDATED}
        extractableLead={(
          <ExtractableAnswerBlock heading="How do I find divorce Henderson homes for sale that match my equity split?">
            <p>
              Start with a defendable value on the marital home, then shop Henderson listings in a price band that fits your share of proceeds and lender guidelines. Dr. Jan Duffy aligns MLS search with your settlement dates so you are not bidding blind.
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
            <strong>divorce Henderson homes for sale</strong>
            {' '}
            is usually about selling a Henderson marital home under a settlement plan, or buying the next place in Green Valley, Anthem, Inspirada, or nearby communities after separation. Dr. Jan Duffy (S.0197614.LLC) leads with numbers—comps, net sheet, and dates—so both sides can decide without guessing.
          </p>

          <HomesInventoryCta
            phoneLocation="keyword_henderson_homes_cta"
            heading="See Henderson homes that fit your divorce timeline"
            body="Call or book 15 minutes. Bring your price ceiling, preferred square footage, and any court or settlement dates—then browse live listings below."
            secondaryHref="#home-value"
            secondaryLabel="Get a private home valuation"
          />

          <h2>Selling a Henderson home during divorce</h2>
          <p>
            {AGENT_LICENSE_INLINE}
            {' '}
            serves Henderson and Las Vegas from
            {' '}
            {GBP_OFFICE_INLINE}
            . Call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">{SITE_PHONE_DISPLAY}</a>
            {' '}
            for listing dates, comps, and escrow steps that match your decree.
          </p>
          <p>
            Dual signatures, showing access, and escrow holdbacks matter as much as list price. Work through
            {' '}
            <Link href="/divorce-realtor-henderson" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">Henderson divorce realtor</Link>
            {' '}
            guidance and the
            {' '}
            <Link href="/divorce-listing-process" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">divorce listing process</Link>
            .
          </p>

          <h2>Buying in Henderson after divorce</h2>
          <p>
            Compare Henderson inventory with
            {' '}
            <Link href="/divorce-las-vegas-homes-for-sale" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">Las Vegas homes for sale during divorce</Link>
            {' '}
            and
            {' '}
            <Link href="/divorce-summerlin-homes-for-sale" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">Summerlin homes for sale during divorce</Link>
            . Use sold comps before you stretch a bid—see
            {' '}
            <Link href="/divorce-las-vegas-homes-sold" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">divorce Las Vegas homes sold</Link>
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
            phoneLocation="keyword_henderson_homes_cta_bottom"
            heading="Ready to list or buy in Henderson?"
            body="Schedule a confidential consult, or call now if mediation or a listing deadline is already on the calendar."
            listingsLabel="Jump to live listings"
            secondaryHref="/buying-home-after-divorce"
            secondaryLabel="Read buying after divorce"
          />
        </div>
      </DivorcePageTemplate>
    </>
  );
}
