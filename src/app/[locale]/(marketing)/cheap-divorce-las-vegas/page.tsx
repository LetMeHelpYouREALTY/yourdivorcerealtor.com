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

const path = '/cheap-divorce-las-vegas';
const PAGE_UPDATED = '2026-12-01';

const faqs = [
  {
    question: 'What does “cheap divorce Las Vegas” mean for the house?',
    answer: 'It usually means controlling total cost: legal fees, duplicate housing, carrying costs, and sale concessions—not cutting corners on title or disclosures. Preserving equity through accurate pricing often saves more than shaving a listing fee.',
  },
  {
    question: 'Is an uncontested divorce always lower cost?',
    answer: 'When spouses agree on property and parenting issues, legal fees drop. The house still needs a market value both sides accept. A clear CMA reduces re-trades that restart attorney hours.',
  },
  {
    question: 'How can a realtor lower divorce housing costs?',
    answer: 'Faster, well-priced sales cut months of mortgage/HOA/utilities. Coordinated move timing avoids long double housing. Net sheets show true cash after costs before you agree to terms.',
  },
];

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Cheap Divorce Las Vegas Housing Costs | Real Estate',
    description:
      'Cheap divorce Las Vegas: cut housing waste with right pricing, faster sales, and net sheets—not legal shortcuts. Real estate guidance; call (702) 500-1955.',
    keywords:
      'cheap divorce las vegas, low cost divorce las vegas house, affordable divorce real estate las vegas',
    alternates: { canonical, languages },
  };
}

export default async function CheapDivorceLasVegasPage(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const articleSchema = generateArticleSchema(
    'Cheap Divorce Las Vegas — Housing Cost Control',
    'How to keep Las Vegas divorce housing costs down with pricing, timing, and net proceeds clarity.',
    getCanonicalSiteUrl(path, locale),
    toSchemaDateTime(PAGE_UPDATED),
    toSchemaDateTime(PAGE_UPDATED),
  );
  const serviceSchema = generateServiceSchema(
    'Cost-Conscious Divorce Real Estate',
    'Valuation and listing strategy that reduces carrying costs during Las Vegas divorce.',
    ['Las Vegas', 'Henderson', 'Clark County'],
  );
  const faqSchema = generateFAQPageSchema(faqs);

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqSchema]} />
      <DivorcePageTemplate
        h1="Cheap Divorce Las Vegas — Protect Equity, Cut Waste"
        heroSubhead="The house is often the largest line item. Price it right and you keep more than you save on shortcuts."
        showHomeValue
        heroPhoneLocation="keyword_cheap_divorce_hero"
        currentPath={path}
        datePublished={PAGE_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="What does “cheap divorce Las Vegas” mean for the house?">
            <p>
              It usually means controlling total cost: legal fees, duplicate housing, carrying costs, and sale concessions—not cutting corners on title or disclosures. Preserving equity through accurate pricing often saves more than shaving a listing fee.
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
            <strong>Note:</strong>
            {' '}
            “Cheap divorce” searchers usually want lower
            {' '}
            <em>total</em>
            {' '}
            cost. Filing fees and attorney strategy are legal matters—talk to a
            {' '}
            <a href="https://nvbar.org/" className="text-blue-600 underline hover:text-blue-700" target="_blank" rel="noopener noreferrer">Nevada attorney</a>
            . This page covers the real estate cost drivers Dr. Jan Duffy can influence.
          </p>

          <h2>Housing costs that inflate a “simple” divorce</h2>
          <p>
            The fastest way to shrink total divorce cost is usually to stop paying for two households or an overpriced listing: price from a
            {' '}
            <Link href="/divorce-home-valuation" className="text-blue-600 underline hover:text-blue-700">divorce home valuation</Link>
            , clear showing access early, and close without repeated price cuts. For a neutral timeline, call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
            .
          </p>
          <ul>
            <li>Months of mortgage + HOA while overpriced on MLS</li>
            <li>Two rents or a rent plus a mortgage during a stalled sale</li>
            <li>Repair credits negotiated from weak pricing or poor prep</li>
            <li>Attorney time spent re-arguing value without sold comps</li>
          </ul>

          <h2>Practical ways to keep more cash</h2>
          <ol>
            <li>
              Start with sold comps —
              {' '}
              <Link href="/divorce-las-vegas-homes-sold" className="text-blue-600 underline hover:text-blue-700">divorce Las Vegas homes sold</Link>
            </li>
            <li>
              Run a
              {' '}
              <Link href="/divorce-net-proceeds-calculator" className="text-blue-600 underline hover:text-blue-700">net proceeds estimate</Link>
              {' '}
              before you agree to list price
            </li>
            <li>
              Choose sell vs buyout with eyes open —
              {' '}
              <Link href="/divorce-buyout-options" className="text-blue-600 underline hover:text-blue-700">buyout options</Link>
            </li>
            <li>
              Avoid FSBO traps in high conflict —
              {' '}
              <Link href="/divorce-las-vegas-homes-for-sale-by-owner" className="text-blue-600 underline hover:text-blue-700">FSBO during divorce</Link>
            </li>
          </ol>

          <h2>FAQ</h2>
          {faqs.map(faq => (
            <div key={faq.question} className="mb-6">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}

          <HomesInventoryCta
            phoneLocation="keyword_cheap_divorce_cta"
            heading="Get a cost-control net sheet"
            body="Fifteen minutes can show where housing dollars leak—and how a tighter list price or timeline plugs them."
            listingsHref="/divorce-las-vegas-homes-sold"
            listingsLabel="Review sold comps for pricing"
            secondaryHref="#home-value"
            secondaryLabel="Start with a private valuation"
          />
        </div>
      </DivorcePageTemplate>
    </>
  );
}
