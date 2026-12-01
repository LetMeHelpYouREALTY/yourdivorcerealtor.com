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

const path = '/divorce-las-vegas-homes-for-sale';
const PAGE_UPDATED = '2026-11-30';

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
    title: 'Divorce Las Vegas Homes for Sale | Listings & Guidance | Dr. Jan Duffy',
    description:
      'Find divorce Las Vegas homes for sale with discreet MLS search, valuation, and listing strategy. Dr. Jan Duffy helps sellers and buyers through Nevada property division.',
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
    toSchemaDateTime(PAGE_UPDATED),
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
        currentPath={path}
        datePublished={PAGE_UPDATED}
        dateModified={PAGE_UPDATED}
      >
        <div className="prose prose-lg mx-auto max-w-4xl">
          <p>
            Searching
            {' '}
            <strong>divorce Las Vegas homes for sale</strong>
            {' '}
            usually means one of two jobs: selling a marital home under a settlement plan, or buying the first place after separation. Dr. Jan Duffy (S.0197614.LLC), Berkshire Hathaway HomeServices Nevada Properties, guides both with clear numbers—list price, net proceeds, and timing—not vague market talk.
          </p>

          <h2>Selling the marital home</h2>
          <p>
            Nevada is a community-property state. If both spouses are on title, both typically must sign the listing and closing documents unless a court order says otherwise. A divorce-focused listing plan covers pricing for a timely sale, showing logistics that reduce conflict, and escrow instructions that match your decree.
          </p>
          <ul>
            <li>
              <Link href="/divorce-home-valuation" className="text-blue-600 underline hover:text-blue-700">Get a divorce home valuation</Link>
              {' '}
              before you negotiate equity
            </li>
            <li>
              <Link href="/selling-home-during-divorce" className="text-blue-600 underline hover:text-blue-700">Selling a home during divorce</Link>
              {' '}
              walkthrough for Las Vegas sellers
            </li>
            <li>
              <Link href="/divorce-listing-process" className="text-blue-600 underline hover:text-blue-700">Divorce listing process</Link>
              {' '}
              from agreement to closing
            </li>
          </ul>

          <h2>Buying after divorce in Las Vegas</h2>
          <p>
            Post-divorce buyers often need homes in a defined price range with specific bedroom counts and commute times to work. Live MLS search through this site and RealScout alerts keeps the hunt private. Communities frequently reviewed with clients include Summerlin, Henderson, Green Valley, Centennial Hills, and Southern Highlands—described by square footage, lot size, and HOA dues rather than lifestyle labels.
          </p>

          <h2>FAQ</h2>
          {faqs.map(faq => (
            <div key={faq.question} className="mb-6">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}

          <div className="not-prose my-8 border-l-4 border-blue-600 bg-blue-50 p-6">
            <h3 className="mb-2 text-xl font-semibold text-gray-900">See homes that fit your divorce timeline</h3>
            <p className="mb-4 text-gray-700">
              Schedule a 15-minute call. Bring your price ceiling, preferred square footage, and any court or settlement dates.
            </p>
            <CalendlyLink className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700">
              Schedule Your Consultation
            </CalendlyLink>
          </div>

          <h2>Related resources</h2>
          <ul>
            <li><Link href="/divorce-las-vegas-homes-sold" className="text-blue-600 underline hover:text-blue-700">Divorce Las Vegas homes sold</Link></li>
            <li><Link href="/divorce-las-vegas-homes-for-sale-by-owner" className="text-blue-600 underline hover:text-blue-700">FSBO during divorce</Link></li>
            <li><Link href="/homes" className="text-blue-600 underline hover:text-blue-700">Search Las Vegas homes</Link></li>
            <li><Link href="/communities" className="text-blue-600 underline hover:text-blue-700">Las Vegas communities</Link></li>
          </ul>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
