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

const path = '/divorce-attorney-las-vegas';
const PAGE_UPDATED = '2026-11-30';

const faqs = [
  {
    question: 'Are you a divorce attorney in Las Vegas?',
    answer: 'No. Dr. Jan Duffy is a Nevada real estate licensee (S.0197614.LLC) specializing in homes tied to divorce. Legal advice, filings, and courtroom representation come from a licensed family-law attorney. She collaborates with counsel on valuations, listings, and closings.',
  },
  {
    question: 'How do I find a divorce attorney Las Vegas clients trust?',
    answer: 'Use the Nevada State Bar lawyer referral resources and interview counsel about community-property experience. Dr. Jan partners with attorneys on the real estate piece once you have representation.',
  },
  {
    question: 'When should the realtor join the attorney’s team?',
    answer: 'As soon as the house is a settlement issue—before list price fights harden. Early valuation memos help attorneys draft cleaner stipulations.',
  },
];

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Attorney Las Vegas | Realtor Collaboration | Dr. Jan Duffy',
    description:
      'Working with a divorce attorney in Las Vegas on the house? Dr. Jan Duffy provides valuations, listings, and closings that support your family-law team—not legal advice.',
    keywords:
      'divorce attorney las vegas, las vegas divorce lawyer real estate, family law attorney collaboration las vegas',
    alternates: { canonical, languages },
  };
}

export default async function DivorceAttorneyLasVegasPage(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const articleSchema = generateArticleSchema(
    'Divorce Attorney Las Vegas — Real Estate Collaboration',
    'How a divorce real estate specialist works with Las Vegas family-law attorneys on the marital home.',
    getCanonicalSiteUrl(path, locale),
    toSchemaDateTime(PAGE_UPDATED),
    toSchemaDateTime(PAGE_UPDATED),
  );
  const serviceSchema = generateServiceSchema(
    'Family Law Attorney Real Estate Collaboration',
    'Valuation, listing, and closing support for divorce attorneys and their clients in Las Vegas.',
    ['Las Vegas', 'Henderson', 'Clark County'],
  );
  const faqSchema = generateFAQPageSchema(faqs);

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqSchema]} />
      <DivorcePageTemplate
        h1="Divorce Attorney Las Vegas — House Side Support"
        heroSubhead="Your attorney handles the law. Dr. Jan Duffy handles the real estate numbers and closing."
        currentPath={path}
        datePublished={PAGE_UPDATED}
        dateModified={PAGE_UPDATED}
      >
        <div className="prose prose-lg mx-auto max-w-4xl">
          <p className="rounded-md border border-amber-200 bg-amber-50 p-4 text-base">
            <strong>Important:</strong>
            {' '}
            This page is for people searching
            {' '}
            <strong>divorce attorney Las Vegas</strong>
            {' '}
            who also need help with the marital home. Dr. Jan Duffy is
            {' '}
            <em>not</em>
            {' '}
            a lawyer and does not provide legal advice. For attorney referral, visit the
            {' '}
            <a href="https://nvbar.org/" className="text-blue-600 underline hover:text-blue-700" target="_blank" rel="noopener noreferrer">Nevada State Bar</a>
            .
          </p>

          <h2>How realtor + attorney collaboration works</h2>
          <ul>
            <li>Broker price opinion or CMA for settlement talks</li>
            <li>Listing terms that match temporary orders and final decrees</li>
            <li>Neutral communication when spouses cannot share a showing calendar</li>
            <li>Escrow coordination so proceeds follow written instructions</li>
          </ul>
          <p>
            Attorneys and mediators: see
            {' '}
            <Link href="/attorney-resources" className="text-blue-600 underline hover:text-blue-700">attorney resources</Link>
            ,
            {' '}
            <Link href="/family-law-attorney-collaboration" className="text-blue-600 underline hover:text-blue-700">family-law collaboration</Link>
            , and
            {' '}
            <Link href="/divorce-mediator-resources" className="text-blue-600 underline hover:text-blue-700">mediator resources</Link>
            .
          </p>

          <h2>What to bring to your first attorney meeting (house checklist)</h2>
          <ul>
            <li>Mortgage statements and approximate balance</li>
            <li>Last appraisal or tax assessment (not a substitute for market comps)</li>
            <li>Title vesting names as they appear on the deed</li>
            <li>Any HOA dues, solar leases, or liens</li>
          </ul>

          <h2>FAQ</h2>
          {faqs.map(faq => (
            <div key={faq.question} className="mb-6">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}

          <div className="not-prose my-8 border-l-4 border-blue-600 bg-blue-50 p-6">
            <h3 className="mb-2 text-xl font-semibold text-gray-900">Invite Dr. Jan onto your counsel’s team</h3>
            <p className="mb-4 text-gray-700">
              Clients and attorneys can book a short call to scope valuation or listing support.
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
