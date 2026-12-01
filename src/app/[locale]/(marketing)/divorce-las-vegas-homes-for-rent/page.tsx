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

const path = '/divorce-las-vegas-homes-for-rent';
const PAGE_UPDATED = '2026-11-30';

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
    title: 'Divorce Las Vegas Homes for Rent | Temporary Housing Guide | Dr. Jan Duffy',
    description:
      'Plan divorce Las Vegas homes for rent as a bridge while you sell or buy. Timing, occupancy, and equity guidance from Dr. Jan Duffy in Las Vegas and Henderson.',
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
    toSchemaDateTime(PAGE_UPDATED),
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
        currentPath={path}
        datePublished={PAGE_UPDATED}
        dateModified={PAGE_UPDATED}
      >
        <div className="prose prose-lg mx-auto max-w-4xl">
          <p>
            People searching
            {' '}
            <strong>divorce Las Vegas homes for rent</strong>
            {' '}
            are usually solving a timing problem: one spouse needs a separate address before closing, or both need short-term space while the marital home is listed. The rental decision should sit next to your sale price, mortgage balance, and court calendar—not replace them.
          </p>

          <h2>When renting helps a divorce real estate plan</h2>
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
            <Link href="/divorce-net-proceeds-calculator" className="text-blue-600 underline hover:text-blue-700">net proceeds calculator</Link>
            {' '}
            and a
            {' '}
            <Link href="/divorce-home-valuation" className="text-blue-600 underline hover:text-blue-700">current valuation</Link>
            .
          </p>

          <h2>Buying after the rental bridge</h2>
          <p>
            Many clients rent 3–12 months, then buy. See
            {' '}
            <Link href="/buying-home-after-divorce" className="text-blue-600 underline hover:text-blue-700">buying a home after divorce</Link>
            {' '}
            and
            {' '}
            <Link href="/divorce-las-vegas-homes-for-sale" className="text-blue-600 underline hover:text-blue-700">divorce Las Vegas homes for sale</Link>
            {' '}
            for MLS search next steps.
          </p>

          <h2>FAQ</h2>
          {faqs.map(faq => (
            <div key={faq.question} className="mb-6">
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}

          <div className="not-prose my-8 border-l-4 border-blue-600 bg-blue-50 p-6">
            <h3 className="mb-2 text-xl font-semibold text-gray-900">Map rent vs. sell vs. buy</h3>
            <p className="mb-4 text-gray-700">
              A short consult can sequence lease length, list date, and purchase readiness so housing costs stay controlled.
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
