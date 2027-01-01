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
import {
  generateArticleSchema,
  generateFAQPageSchema,
  generateServiceSchema,
} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

const path = '/quick-divorce-las-vegas';
const PAGE_UPDATED = '2026-12-01';

const faqs = [
  {
    question: 'How fast can a marital home sell during a quick divorce in Las Vegas?',
    answer: 'Market time varies by price, condition, and competition. A correctly priced listing with clear dual-signature authority moves faster than a contested FSBO. Ask for a timeline that pairs MLS strategy with your court dates.',
  },
  {
    question: 'Does a quick divorce mean the house must wait?',
    answer: 'Not always. Spouses can sell before finalization when both agree or a court allows it. Your attorney sets the legal path; real estate sets the marketing and closing calendar.',
  },
  {
    question: 'What slows divorce home sales most?',
    answer: 'Disputed access for showings, missing signatures, overpricing, and unclear proceeds instructions. Solving those early shortens both legal and listing timelines.',
  },
];

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Quick Divorce Las Vegas Home Sale | Real Estate Timeline',
    description:
      'Quick divorce in Las Vegas? Sync listing and closing with court dates—real estate only, not legal advice. Call (702) 500-1955 for a timeline consult.',
    keywords:
      'quick divorce las vegas, fast divorce home sale las vegas, expedited divorce real estate nevada',
    alternates: { canonical, languages },
  };
}

export default async function QuickDivorceLasVegasPage(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const articleSchema = generateArticleSchema(
    'Quick Divorce Las Vegas — Home Sale Timeline',
    'How to move a Las Vegas marital home on a compressed divorce timeline.',
    getCanonicalSiteUrl(path, locale),
    toSchemaDateTime(PAGE_UPDATED),
    toSchemaDateTime(PAGE_UPDATED),
  );
  const serviceSchema = generateServiceSchema(
    'Expedited Divorce Home Sale Coordination',
    'Listing and closing coordination for accelerated Las Vegas divorce timelines.',
    ['Las Vegas', 'Henderson', 'Clark County'],
  );
  const faqSchema = generateFAQPageSchema(faqs);

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqSchema]} />
      <DivorcePageTemplate
        h1="Quick Divorce Las Vegas — Speed Up the House"
        heroSubhead="Legal speed and listing speed are different clocks. Sync them or the slower one wins."
        showHomeValue
        heroPhoneLocation="keyword_quick_divorce_hero"
        currentPath={path}
        datePublished={PAGE_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="How fast can a marital home sell during a quick divorce in Las Vegas?">
            <p>
              Market time varies by price, condition, and competition. A correctly priced listing with clear dual-signature authority moves faster than a contested FSBO. Ask for a timeline that pairs MLS strategy with your court dates.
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
          <p className="rounded-md border border-amber-200 bg-amber-50 p-4 text-base">
            <strong>Disclaimer:</strong>
            {' '}
            Court timelines for a
            {' '}
            <strong>quick divorce Las Vegas</strong>
            {' '}
            case are set by Nevada law and your attorney. Dr. Jan Duffy accelerates marketing, negotiations, and closing coordination for the property—not filings or decrees.
          </p>

          <h2>A parallel track that actually saves weeks</h2>
          <p>
            Run the marital home on a separate track from filings: get a neutral valuation, lock showings access with both spouses or counsel, and list with proceeds instructions ready before mediation. That keeps the MLS clock from waiting on the slower legal step—start at
            {' '}
            <Link href="/divorce-home-valuation" className="text-blue-600 underline hover:text-blue-700">divorce home valuation</Link>
            {' '}
            or call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
            .
          </p>
          <ol>
            <li>Valuation memo for counsel (week 0)</li>
            <li>Written authority to list / show (week 0–1)</li>
            <li>Prep and photos (week 1)</li>
            <li>Active MLS with dual-signature offer protocol (week 1–2)</li>
            <li>Escrow with decree-ready proceeds instructions</li>
          </ol>
          <p>
            Detail lives in the
            {' '}
            <Link href="/divorce-home-sale-timeline" className="text-blue-600 underline hover:text-blue-700">divorce home sale timeline</Link>
            {' '}
            and
            {' '}
            <Link href="/divorce-real-estate-timeline" className="text-blue-600 underline hover:text-blue-700">real estate timeline</Link>
            {' '}
            guides.
          </p>

          <h2>Speed killers to remove first</h2>
          <ul>
            <li>
              List price 5%+ above sold comps — see
              {' '}
              <Link href="/divorce-las-vegas-homes-sold" className="text-blue-600 underline hover:text-blue-700">homes sold</Link>
            </li>
            <li>No agreement on repairs or credits</li>
            <li>One spouse blocking lockbox access</li>
            <li>
              Waiting to “finish the divorce” before listing when you could sell earlier — see
              {' '}
              <Link href="/selling-house-before-or-after-divorce" className="text-blue-600 underline hover:text-blue-700">before vs after</Link>
            </li>
          </ul>

          <h2>FAQ</h2>
          {faqs.map(faq => (
            <div key={faq.question} className="mb-6">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}

          <HomesInventoryCta
            phoneLocation="keyword_quick_divorce_cta"
            heading="Build a compressed listing calendar"
            body="Share your hearing dates and target move-out. Call or schedule—we will map a listing plan that respects both clocks."
            listingsHref="/divorce-las-vegas-homes-for-sale"
            listingsLabel="Browse homes for sale during divorce"
            secondaryHref="#home-value"
            secondaryLabel="Get a private home valuation"
          />
        </div>
      </DivorcePageTemplate>
    </>
  );
}
