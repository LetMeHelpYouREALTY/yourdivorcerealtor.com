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

const path = '/divorce-las-vegas-homes-sold';
const PAGE_UPDATED = '2026-12-01';

const faqs = [
  {
    question: 'Why look at divorce Las Vegas homes sold before listing?',
    answer: 'Sold comps set a defendable list price for property division. Using asking prices alone overstates equity. Dr. Jan Duffy pulls recent closed sales by square footage, lot size, and community so both sides negotiate from the same data.',
  },
  {
    question: 'Are divorce sales reported differently in MLS?',
    answer: 'Closed sales appear like other closings. What differs is behind the scenes: dual signatures, court timelines, and escrow holdbacks. Comparable sold prices still drive valuation.',
  },
  {
    question: 'How recent should sold comps be?',
    answer: 'Prefer closings from the last 3–6 months in the same community and similar living area. Older comps need adjustment for price trends—ask for the date and price per square foot.',
  },
];

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Las Vegas Homes Sold | Comps & Equity | Dr. Jan Duffy (2027)',
    description:
      'Use divorce Las Vegas homes sold data for list price and equity splits. Closed-sale comps and valuation guidance from Dr. Jan Duffy in Las Vegas and Henderson. Call (702) 500-1955',
    keywords:
      'divorce las vegas homes sold, las vegas divorce home comps, sold homes during divorce las vegas',
    alternates: { canonical, languages },
  };
}

export default async function DivorceLasVegasHomesSoldPage(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const articleSchema = generateArticleSchema(
    'Divorce Las Vegas Homes Sold',
    'How recent sold comps support divorce valuations and list pricing in Las Vegas.',
    getCanonicalSiteUrl(path, locale),
    toSchemaDateTime(PAGE_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const serviceSchema = generateServiceSchema(
    'Divorce Home Sold Comp Analysis',
    'Comparable sold analysis for marital home valuation and listing strategy in Las Vegas.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );
  const faqSchema = generateFAQPageSchema(faqs);

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqSchema]} />
      <DivorcePageTemplate
        h1="Divorce Las Vegas Homes Sold"
        heroSubhead="Closed sales—not wishful list prices—set equity numbers both sides can use."
        showHomeValue
        showFamilyHomes
        showCondoListings
        showHeroInventoryCtas
        heroPhoneLocation="keyword_homes_sold_hero"
        familyHomesTitle="Active listings that compete with sold comps"
        familyHomesDescription="Pair a sold-comp brief with today’s asking prices so equity talks stay grounded in both closed and live data."
        condoListingsTitle="Condo and townhome asking prices"
        condoListingsDescription="Live inventory context for condo and townhome marital properties when closed comps alone are thin."
        currentPath={path}
        datePublished={PAGE_UPDATED}
        dateModified={PAGE_UPDATED}
        extractableLead={(
          <ExtractableAnswerBlock heading="Why look at divorce Las Vegas homes sold before listing?">
            <p>
              Sold comps set a defendable list price for property division. Using asking prices alone overstates equity. Dr. Jan Duffy pulls recent closed sales by square footage, lot size, and community so both sides negotiate from the same data.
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
            Looking up
            {' '}
            <strong>divorce Las Vegas homes sold</strong>
            {' '}
            is the right instinct before you split equity or set a list price. Settlements that rely on Zestimate-style averages often reopen when the home actually closes. Use recent closed sales matched by living area, lot size, year built, and community—then cross-check against live listings below.
          </p>

          <HomesInventoryCta
            phoneLocation="keyword_homes_sold_cta"
            heading="Request a sold-comp brief"
            body="Bring your address and approximate living area. You will leave with a clear sold range for negotiations—plus live MLS asking prices on this page for context."
            listingsLabel="Compare with live listings"
            secondaryHref="#home-value"
            secondaryLabel="Start with a private valuation"
          />

          <p>
            Recent closed sales near your address set realistic list prices for settlement talks—not national averages. Dr. Jan Duffy prepares comps and net sheets in Las Vegas; start by calling
            {' '}
            <a href={SITE_PHONE_TEL} className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">{SITE_PHONE_DISPLAY}</a>
            .
          </p>

          <h2>What a divorce-ready sold package includes</h2>
          <p>
            Request closed-sale comps from
            {' '}
            {AGENT_LICENSE_INLINE}
            {' '}
            at
            {' '}
            {GBP_OFFICE_INLINE}
            . Call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">{SITE_PHONE_DISPLAY}</a>
            {' '}
            with your address and living area for a divorce-ready sold brief.
          </p>
          <ul>
            <li>5–8 closed comps with sale date and price per square foot</li>
            <li>Active and pending listings that compete with your home</li>
            <li>Estimated net sheet after commissions, concessions, and liens</li>
            <li>Notes on condition adjustments (updates, roof, HVAC age)</li>
          </ul>
          <p>
            Start with a
            {' '}
            <Link href="/divorce-home-valuation" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">divorce home valuation</Link>
            {' '}
            and review
            {' '}
            <Link href="/divorce-home-equity-split" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">how equity splits work</Link>
            .
          </p>

          <h2>From sold comps to a listing plan</h2>
          <p>
            Once both sides accept a value range, choose sell, buyout, or refinance. See
            {' '}
            <Link href="/divorce-las-vegas-homes-for-sale" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">homes for sale during divorce</Link>
            ,
            {' '}
            <Link href="/divorce-buyout-options" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">buyout options</Link>
            , and
            {' '}
            <Link href="/splitting-house-proceeds-divorce" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">splitting sale proceeds</Link>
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
            phoneLocation="keyword_homes_sold_cta_bottom"
            heading="Need comps before mediation or court?"
            body="Call or schedule. We package closed sales and competing actives so both sides work from the same sheet."
            secondaryHref="/divorce-home-equity-split"
            secondaryLabel="Read equity split basics"
          />
        </div>
      </DivorcePageTemplate>
    </>
  );
}
