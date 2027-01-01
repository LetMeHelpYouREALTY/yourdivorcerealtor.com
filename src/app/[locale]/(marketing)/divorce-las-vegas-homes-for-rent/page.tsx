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

const path = '/divorce-las-vegas-homes-for-rent';
const PAGE_UPDATED = '2026-12-01';

const faqs = [
  {
    question: 'Should I rent or buy after a Las Vegas divorce?',
    answer: 'Renting can bridge the gap while the marital home sells or credit and income documents settle. Buying may make sense once you have a clear budget, stable housing need, and lender pre-approval. Dr. Jan Duffy maps both paths against your equity and timeline.',
  },
  {
    question: 'Can one spouse stay in the house while the other rents?',
    answer: 'Often yes, if temporary occupancy is written into a stipulation or decree. Mortgage payments, utilities, and maintenance should be assigned in writing. Real estate and legal counsel should align before anyone moves.',
  },
  {
    question: 'Do you list divorce Las Vegas homes for rent?',
    answer: 'Primary focus is sale, buyout, and purchase after divorce. For temporary housing, Dr. Jan can outline lease timing next to your listing or purchase plan and refer you to rental resources when needed.',
  },
];

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Las Vegas Homes for Rent | Temporary Housing Guide | Dr. Jan Duffy (2027)',
    description:
      'Plan divorce Las Vegas homes for rent as a bridge while you sell or buy. Timing, occupancy, and equity guidance from Dr. Jan Duffy in Las Vegas and Henderson. Call (702) 500-1955',
    keywords:
      'divorce las vegas homes for rent, renting during divorce las vegas, temporary housing after divorce las vegas',
    alternates: { canonical, languages },
  };
}

export default async function DivorceLasVegasHomesForRentPage(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const articleSchema = generateArticleSchema(
    'Divorce Las Vegas Homes for Rent',
    'How renting fits a Las Vegas divorce timeline while selling or buying a home.',
    getCanonicalSiteUrl(path, locale),
    toSchemaDateTime(PAGE_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const serviceSchema = generateServiceSchema(
    'Divorce Housing Transition Planning',
    'Guidance on temporary rentals alongside marital home sale or post-divorce purchase in Las Vegas.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );
  const faqSchema = generateFAQPageSchema(faqs);

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqSchema]} />
      <DivorcePageTemplate
        h1="Divorce Las Vegas Homes for Rent"
        heroSubhead="Use a lease as a bridge—not a second fight—while equity and title get sorted."
        showHomeValue
        showFamilyHomes
        showCondoListings
        showHeroInventoryCtas
        heroPhoneLocation="keyword_homes_for_rent_hero"
        familyHomesTitle="Homes you may buy after the rental bridge"
        familyHomesDescription="While you rent, scan live for-sale inventory so your next purchase price and square footage stay realistic."
        condoListingsTitle="Condos often considered after a rental period"
        condoListingsDescription="Lower-maintenance for-sale options to compare against lease cost once income docs and equity are clear."
        currentPath={path}
        datePublished={PAGE_UPDATED}
        dateModified={PAGE_UPDATED}
        extractableLead={(
          <ExtractableAnswerBlock heading="Should I rent or buy after a Las Vegas divorce?">
            <p>
              Renting can bridge the gap while the marital home sells or credit and income documents settle. Buying may make sense once you have a clear budget, stable housing need, and lender pre-approval. Dr. Jan Duffy maps both paths against your equity and timeline.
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
            People searching
            {' '}
            <strong>divorce Las Vegas homes for rent</strong>
            {' '}
            are usually solving a timing problem: one spouse needs a separate address before closing, or both need short-term space while the marital home is listed. The rental decision should sit next to your sale price, mortgage balance, and court calendar—not replace them.
          </p>

          <HomesInventoryCta
            phoneLocation="keyword_homes_for_rent_cta"
            heading="Map rent vs. sell vs. buy"
            body="A short call can sequence lease length, list date, and purchase readiness. Browse for-sale listings below so rental months do not drift without a buy plan."
            listingsLabel="Browse for-sale inventory below"
            secondaryHref="#home-value"
            secondaryLabel="Value the marital home first"
          />

          <h2>When renting helps a divorce real estate plan</h2>
          <p>
            Rental searches during divorce should line up with listing dates, buyout timelines, and what title needs at closing—not just monthly rent.
            {' '}
            {AGENT_LICENSE_INLINE}
            {' '}
            helps align rental months with listing and purchase timelines in Las Vegas and Henderson. Office:
            {' '}
            {GBP_OFFICE_INLINE}
            . Call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">{SITE_PHONE_DISPLAY}</a>
            {' '}
            to map rent versus sell before you sign a lease.
          </p>
          <ul>
            <li>The marital home is listed and vacant homes show better or sell faster</li>
            <li>A buyout needs time for refinance approval</li>
            <li>Income documentation for a new purchase is not ready</li>
            <li>Temporary orders set who stays in the house and who moves</li>
          </ul>

          <h2>Coordinate lease dates with the listing</h2>
          <p>
            Align move-out, listing photos, and lease start dates so you are not paying double housing longer than necessary. Track net proceeds with a
            {' '}
            <Link href="/divorce-net-proceeds-calculator" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">net proceeds calculator</Link>
            {' '}
            and a
            {' '}
            <Link href="/divorce-home-valuation" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">current valuation</Link>
            .
          </p>

          <h2>Buying after the rental bridge</h2>
          <p>
            Many clients rent 3–12 months, then buy. See
            {' '}
            <Link href="/buying-home-after-divorce" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">buying a home after divorce</Link>
            {' '}
            and
            {' '}
            <Link href="/divorce-las-vegas-homes-for-sale" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">divorce Las Vegas homes for sale</Link>
            {' '}
            for MLS search next steps. Live listings on this page show what purchase prices look like while you lease.
          </p>

          <h2>FAQ</h2>
          {faqs.map(faq => (
            <div key={faq.question} className="mb-6">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}

          <HomesInventoryCta
            phoneLocation="keyword_homes_for_rent_cta_bottom"
            heading="Line up temporary housing with the house sale"
            body="Call or schedule now if move-out and list dates are already set. We keep lease length and equity numbers on one timeline."
            secondaryHref="/buying-home-after-divorce"
            secondaryLabel="Read buying after divorce"
          />
        </div>
      </DivorcePageTemplate>
    </>
  );
}
