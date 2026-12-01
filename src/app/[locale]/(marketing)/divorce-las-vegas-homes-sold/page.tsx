import type { Metadata } from 'next';
import type { PageProps } from '@/types';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { CalendlyLink } from '@/components/calendly/CalendlyLink';
import { DivorcePageTemplate } from '@/components/divorce/DivorcePageTemplate';
import { StructuredData } from '@/components/seo/StructuredData';
import { toSchemaDateTime } from '@/lib/content-dates';
import { generateLocaleAlternates, getCanonicalSiteUrl } from '@/lib/metadata';
import {
  generateArticleSchema,
  generateFAQPageSchema,
  generateServiceSchema,
} from '@/lib/schema';

const path = '/divorce-las-vegas-homes-sold';
const PAGE_UPDATED = '2026-11-30';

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
    title: 'Divorce Las Vegas Homes Sold | Comps & Equity | Dr. Jan Duffy',
    description:
      'Use divorce Las Vegas homes sold data for list price and equity splits. Closed-sale comps and valuation guidance from Dr. Jan Duffy in Las Vegas and Henderson.',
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
    toSchemaDateTime(PAGE_UPDATED),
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
        showCondoListings
        currentPath={path}
        datePublished={PAGE_UPDATED}
        dateModified={PAGE_UPDATED}
      >
        <div className="prose prose-lg mx-auto max-w-4xl">
          <p>
            Looking up
            {' '}
            <strong>divorce Las Vegas homes sold</strong>
            {' '}
            is the right instinct before you split equity or set a list price. Settlements that rely on Zestimate-style averages often reopen when the home actually closes. Use recent closed sales matched by living area, lot size, year built, and community.
          </p>

          <h2>What a divorce-ready sold package includes</h2>
          <ul>
            <li>5–8 closed comps with sale date and price per square foot</li>
            <li>Active and pending listings that compete with your home</li>
            <li>Estimated net sheet after commissions, concessions, and liens</li>
            <li>Notes on condition adjustments (updates, roof, HVAC age)</li>
          </ul>
          <p>
            Start with a
            {' '}
            <Link href="/divorce-home-valuation" className="text-blue-600 underline hover:text-blue-700">divorce home valuation</Link>
            {' '}
            and review
            {' '}
            <Link href="/divorce-home-equity-split" className="text-blue-600 underline hover:text-blue-700">how equity splits work</Link>
            .
          </p>

          <h2>From sold comps to a listing plan</h2>
          <p>
            Once both sides accept a value range, choose sell, buyout, or refinance. See
            {' '}
            <Link href="/divorce-las-vegas-homes-for-sale" className="text-blue-600 underline hover:text-blue-700">homes for sale during divorce</Link>
            ,
            {' '}
            <Link href="/divorce-buyout-options" className="text-blue-600 underline hover:text-blue-700">buyout options</Link>
            , and
            {' '}
            <Link href="/splitting-house-proceeds-divorce" className="text-blue-600 underline hover:text-blue-700">splitting sale proceeds</Link>
            .
          </p>

          <h2>FAQ</h2>
          {faqs.map(faq => (
            <div key={faq.question} className="mb-6">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}

          <div className="not-prose my-8 border-l-4 border-blue-600 bg-blue-50 p-6">
            <h3 className="mb-2 text-xl font-semibold text-gray-900">Request a sold-comp brief</h3>
            <p className="mb-4 text-gray-700">
              Bring your address and approximate living area. You will leave with a clear sold range for negotiations.
            </p>
            <CalendlyLink className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700">
              Schedule Your Consultation
            </CalendlyLink>
          </div>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
