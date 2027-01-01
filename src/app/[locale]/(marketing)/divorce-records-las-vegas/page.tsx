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

const path = '/divorce-records-las-vegas';
const PAGE_UPDATED = '2026-12-01';

const faqs = [
  {
    question: 'Where do I find divorce records in Las Vegas / Clark County?',
    answer: 'Official case records are maintained by the Clark County court system / clerk. Start with official court self-help and records portals—not third-party rumor sites. Dr. Jan Duffy does not retrieve sealed or confidential court records for the public.',
  },
  {
    question: 'Do I need divorce records to sell a house?',
    answer: 'Escrow and title often need the decree or written settlement pages that control who must sign and how proceeds are paid. Your attorney typically provides the relevant excerpts to the title company.',
  },
  {
    question: 'Can a realtor look up my ex’s divorce file?',
    answer: 'No. Real estate licensees are not a substitute for court records staff or counsel. Public property records (deeds, liens) are separate from family-court files.',
  },
];

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Records Las Vegas | Property & Closing Guide | Dr. Jan Duffy (2027)',
    description:
      'Need divorce records in Las Vegas for a home sale? Learn what title needs vs. what courts hold—and how Dr. Jan Duffy coordinates closings (not record retrieval). Call (702) 500-1955',
    keywords:
      'divorce records las vegas, clark county divorce records, divorce decree home sale las vegas',
    alternates: { canonical, languages },
  };
}

export default async function DivorceRecordsLasVegasPage(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const articleSchema = generateArticleSchema(
    'Divorce Records Las Vegas — What Home Sales Need',
    'How divorce records and decrees interact with title, escrow, and Las Vegas home sales.',
    getCanonicalSiteUrl(path, locale),
    toSchemaDateTime(PAGE_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const serviceSchema = generateServiceSchema(
    'Divorce Decree Closing Coordination',
    'Title and escrow coordination when divorce decrees control marital home sales in Las Vegas.',
    ['Las Vegas', 'Henderson', 'Clark County'],
  );
  const faqSchema = generateFAQPageSchema(faqs);

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqSchema]} />
      <DivorcePageTemplate
        h1="Divorce Records Las Vegas — For the House Closing"
        heroSubhead="Courts hold the file. Title needs the pages that control signatures and proceeds."
        showHomeValue
        heroPhoneLocation="keyword_records_hero"
        currentPath={path}
        datePublished={PAGE_UPDATED}
        dateModified={PAGE_UPDATED}
        extractableLead={(
          <ExtractableAnswerBlock heading="Where do I find divorce records in Las Vegas / Clark County?">
            <p>
              Official case records are maintained by the Clark County court system / clerk. Start with official court self-help and records portals—not third-party rumor sites. Dr. Jan Duffy does not retrieve sealed or confidential court records for the public.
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
            <strong>Scope:</strong>
            {' '}
            Searches for
            {' '}
            <strong>divorce records Las Vegas</strong>
            {' '}
            often mix public curiosity with closing requirements. Dr. Jan Duffy is a real estate agent, not a court clerk or attorney. Official records requests go through Clark County court channels and/or your lawyer.
          </p>

          <h2>What title needs vs. court divorce records</h2>
          <p>
            Escrow usually needs decree pages or settlement excerpts that control signatures and proceeds—not a full public case browse. Dr. Jan Duffy coordinates the listing and closing side in Las Vegas; your attorney supplies court documents. For real estate help (not record retrieval), call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
            .
          </p>

          <h2>Official places to start (not this website)</h2>
          <p>
            Once you have decree pages that control the house,
            {' '}
            {AGENT_LICENSE_INLINE}
            {' '}
            handles the real estate side—not court filings.
            {' '}
            {GBP_OFFICE_INLINE}
            . Call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
            {' '}
            for valuation or listing coordination.
          </p>
          <ul>
            <li>
              <a href="https://www.clarkcountycourts.us/" className="text-blue-600 underline hover:text-blue-700" target="_blank" rel="noopener noreferrer">Clark County Courts</a>
              {' '}
              — case information and self-help resources
            </li>
            <li>
              <a href="https://nvbar.org/" className="text-blue-600 underline hover:text-blue-700" target="_blank" rel="noopener noreferrer">Nevada State Bar</a>
              {' '}
              — find a family-law attorney
            </li>
            <li>Your counsel’s office — for certified copies and sealed-matter questions</li>
          </ul>

          <h2>What title and escrow usually need</h2>
          <ul>
            <li>Decree or stipulation pages naming who must convey title</li>
            <li>Any order authorizing a sale or appointing a listing agent</li>
            <li>Proceeds distribution instructions (percentages, payoffs, holdbacks)</li>
            <li>Name-change documents if a party’s legal name changed after filing</li>
          </ul>
          <p>
            Related:
            {' '}
            <Link href="/divorce-real-estate-documents" className="text-blue-600 underline hover:text-blue-700">divorce real estate documents</Link>
            ,
            {' '}
            <Link href="/quitclaim-deed-divorce" className="text-blue-600 underline hover:text-blue-700">quitclaim deeds in divorce</Link>
            ,
            {' '}
            <Link href="/divorce-attorney-las-vegas" className="text-blue-600 underline hover:text-blue-700">working with a divorce attorney</Link>
            .
          </p>

          <h2>Property records vs. divorce records</h2>
          <p>
            Deeds, deeds of trust, and liens are recorded with the county recorder and are separate from family-court files. A listing still needs both: clean title work and authority from the divorce case to sell.
          </p>

          <h2>FAQ</h2>
          {faqs.map(faq => (
            <div key={faq.question} className="mb-6">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}

          <HomesInventoryCta
            phoneLocation="keyword_records_cta"
            heading="Closing with a decree in hand"
            body="If your attorney already has the order, call or book a consult to line up listing or closing next steps."
            listingsHref="/divorce-las-vegas-homes-for-sale"
            listingsLabel="See homes for sale during divorce"
            secondaryHref="/divorce-real-estate-documents"
            secondaryLabel="Review document checklist"
          />
        </div>
      </DivorcePageTemplate>
    </>
  );
}
