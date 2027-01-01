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

const path = '/divorce-las-vegas-homes-for-sale';
const PAGE_UPDATED = '2026-12-01';

const faqs = [
  {
    question: 'Can I list divorce Las Vegas homes for sale before the decree is final?',
    answer: 'Yes, when both spouses agree or a court order allows it. Nevada community-property rules usually require both titled owners to sign. Dr. Jan Duffy coordinates listing terms with your attorney so the sale matches your settlement plan.',
  },
  {
    question: 'How do I search divorce Las Vegas homes for sale as a buyer after separation?',
    answer: 'Start with a confidential consultation, then use MLS search filtered to your price band, square footage, and communities such as Summerlin, Henderson, or Green Valley. Financing after divorce often needs updated income documentation.',
  },
  {
    question: 'Who gets the proceeds when a divorce home sells in Las Vegas?',
    answer: 'Proceeds follow the divorce decree or written settlement—often a 50/50 split of community equity after costs, but your order controls. Escrow can hold and distribute funds per written instructions.',
  },
];

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Las Vegas Homes for Sale | Listings & Guidance | Dr. Jan Duffy (2027)',
    description:
      'Find divorce Las Vegas homes for sale with discreet MLS search, valuation, and listing strategy. Dr. Jan Duffy helps sellers and buyers through Nevada property division. Call (702) 500-1955',
    keywords:
      'divorce las vegas homes for sale, homes for sale during divorce las vegas, las vegas divorce real estate listings',
    alternates: { canonical, languages },
  };
}

export default async function DivorceLasVegasHomesForSalePage(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const articleSchema = generateArticleSchema(
    'Divorce Las Vegas Homes for Sale',
    'Search and list divorce Las Vegas homes for sale with guidance on timing, spouse consent, and Nevada community property.',
    getCanonicalSiteUrl(path, locale),
    toSchemaDateTime(PAGE_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const serviceSchema = generateServiceSchema(
    'Divorce Las Vegas Homes for Sale',
    'MLS listing and buyer search for homes tied to divorce transitions in Las Vegas and Henderson.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );
  const faqSchema = generateFAQPageSchema(faqs);

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqSchema]} />
      <DivorcePageTemplate
        h1="Divorce Las Vegas Homes for Sale"
        heroSubhead="Discreet listings and buyer search when the next chapter depends on the house."
        showHomeValue
        showFamilyHomes
        showCondoListings
        showHeroInventoryCtas
        heroPhoneLocation="keyword_homes_for_sale_hero"
        familyHomesTitle="Live single-family homes for sale"
        familyHomesDescription="MLS-powered Las Vegas listings you can scan by price and square footage—then call to filter for your divorce timeline."
        condoListingsTitle="Condos and townhomes on the market"
        condoListingsDescription="Lower-maintenance options often reviewed after a marital home sale when the next purchase needs a tighter price band."
        currentPath={path}
        datePublished={PAGE_UPDATED}
        dateModified={PAGE_UPDATED}
        extractableLead={(
          <ExtractableAnswerBlock heading="Can I list divorce Las Vegas homes for sale before the decree is final?">
            <p>
              Yes, when both spouses agree or a court order allows it. Nevada community-property rules usually require both titled owners to sign. Dr. Jan Duffy coordinates listing terms with your attorney so the sale matches your settlement plan.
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
            <strong>divorce Las Vegas homes for sale</strong>
            {' '}
            usually means one of two jobs: selling a marital home under a settlement plan, or buying the first place after separation. Dr. Jan Duffy (S.0197614.LLC), Berkshire Hathaway HomeServices Nevada Properties, guides both with clear numbers—list price, net proceeds, and timing—not vague market talk.
          </p>

          <HomesInventoryCta
            phoneLocation="keyword_homes_for_sale_cta"
            heading="See homes that fit your divorce timeline"
            body="Call or book 15 minutes. Bring your price ceiling, preferred square footage, and any court or settlement dates—then browse live MLS listings on this page."
            secondaryHref="#home-value"
            secondaryLabel="Get a private home valuation"
          />

          <h2>Selling the marital home</h2>
          <p>
            Nevada is a community-property state. If both spouses are on title, both typically must sign the listing and closing documents unless a court order says otherwise. A divorce-focused listing plan covers pricing for a timely sale, showing logistics that reduce conflict, and escrow instructions that match your decree.
            {' '}
            Dr. Jan Duffy,
            {' '}
            {GBP_OFFICE_INLINE}
            —
            {' '}
            <a href={SITE_PHONE_TEL} className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">{SITE_PHONE_DISPLAY}</a>
            .
          </p>
          <ul>
            <li>
              <Link href="/divorce-home-valuation" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">Get a divorce home valuation</Link>
              {' '}
              before you negotiate equity
            </li>
            <li>
              <Link href="/selling-home-during-divorce" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">Selling a home during divorce</Link>
              {' '}
              walkthrough for Las Vegas sellers
            </li>
            <li>
              <Link href="/divorce-listing-process" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">Divorce listing process</Link>
              {' '}
              from agreement to closing
            </li>
          </ul>

          <h2>Buying after divorce in Las Vegas</h2>
          <p>
            Post-divorce buyers often need homes in a defined price range with specific bedroom counts and commute times to work. Live MLS search on this page and RealScout alerts keep the hunt private. Communities frequently reviewed with clients include Summerlin, Henderson, Green Valley, Centennial Hills, and Southern Highlands—described by square footage, lot size, and HOA dues rather than lifestyle labels.
          </p>

          <h2>FAQ</h2>
          {faqs.map(faq => (
            <div key={faq.question} className="mb-6">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}

          <HomesInventoryCta
            phoneLocation="keyword_homes_for_sale_cta_bottom"
            heading="Ready to list or buy?"
            body="Schedule a confidential consult, or call now if a court date or listing deadline is already on the calendar."
            listingsLabel="Jump to live listings"
            secondaryHref="/divorce-home-equity-calculator"
            secondaryLabel="Run the equity calculator"
          />

          <h2>Related resources</h2>
          <ul>
            <li><Link href="/divorce-summerlin-homes-for-sale" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">Summerlin homes for sale during divorce</Link></li>
            <li><Link href="/divorce-henderson-homes-for-sale" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">Henderson homes for sale during divorce</Link></li>
            <li><Link href="/divorce-las-vegas-homes-sold" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">Divorce Las Vegas homes sold</Link></li>
            <li><Link href="/divorce-las-vegas-homes-for-sale-by-owner" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">FSBO during divorce</Link></li>
            <li><Link href="/homes" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">Search Las Vegas homes</Link></li>
            <li><Link href="/communities" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">Las Vegas communities</Link></li>
          </ul>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
