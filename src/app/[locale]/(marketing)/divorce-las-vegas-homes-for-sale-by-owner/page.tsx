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

const path = '/divorce-las-vegas-homes-for-sale-by-owner';
const PAGE_UPDATED = '2026-11-30';

const faqs = [
  {
    question: 'Is FSBO a good idea for divorce Las Vegas homes for sale by owner?',
    answer: 'FSBO can work when both spouses agree, pricing is clear, and there is no conflict at showings. Divorce sales often fail FSBO when signatures, access, or offer terms become disputes. A specialist listing can keep negotiations through counsel and escrow.',
  },
  {
    question: 'Do both spouses have to agree to a FSBO listing?',
    answer: 'If both are on title, yes in most Nevada cases—unless a court order authorizes one party or a court-appointed agent. Written dual-signature authority protects closing.',
  },
  {
    question: 'What does a divorce realtor do that FSBO does not?',
    answer: 'Neutral pricing support, MLS exposure, showing rules that reduce conflict, contract language that matches decree terms, and coordination with family-law counsel on proceeds.',
  },
];

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Las Vegas Homes for Sale by Owner | FSBO vs Agent | Dr. Jan Duffy',
    description:
      'Weigh divorce Las Vegas homes for sale by owner against a specialist listing. When FSBO works, when it stalls, and how Dr. Jan Duffy protects equity and timelines.',
    keywords:
      'divorce las vegas homes for sale by owner, FSBO divorce las vegas, sell house yourself during divorce nevada',
    alternates: { canonical, languages },
  };
}

export default async function DivorceLasVegasHomesFsboPage(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const articleSchema = generateArticleSchema(
    'Divorce Las Vegas Homes for Sale by Owner',
    'FSBO risks and alternatives when selling a Las Vegas home during divorce.',
    getCanonicalSiteUrl(path, locale),
    toSchemaDateTime(PAGE_UPDATED),
    toSchemaDateTime(PAGE_UPDATED),
  );
  const serviceSchema = generateServiceSchema(
    'Divorce Home Listing Alternatives to FSBO',
    'Compare for-sale-by-owner with specialist MLS listing during Nevada divorce.',
    ['Las Vegas', 'Henderson', 'Summerlin'],
  );
  const faqSchema = generateFAQPageSchema(faqs);

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqSchema]} />
      <DivorcePageTemplate
        h1="Divorce Las Vegas Homes for Sale by Owner"
        heroSubhead="FSBO saves commission only if conflict, pricing, and dual signatures do not sink the deal."
        showHomeValue
        currentPath={path}
        datePublished={PAGE_UPDATED}
        dateModified={PAGE_UPDATED}
      >
        <div className="prose prose-lg mx-auto max-w-4xl">
          <p>
            Searches for
            {' '}
            <strong>divorce Las Vegas homes for sale by owner</strong>
            {' '}
            spike when spouses want to cut listing fees. In a calm, cooperative case with accurate pricing, FSBO can close. In a high-conflict case, unpaid showings, rejected dual signatures, and lowball “friends and family” offers often cost more than a commission.
          </p>

          <h2>FSBO checklist for divorce sellers</h2>
          <ol>
            <li>Written agreement (or order) on list price, repairs, and who pays what</li>
            <li>Both titled owners available to sign listing, disclosures, and closing docs</li>
            <li>Showing protocol that avoids unsupervised confrontations</li>
            <li>Escrow instructions for how proceeds split after costs</li>
            <li>Tax and capital-gains questions routed to your CPA—not guessed</li>
          </ol>

          <h2>When to bring in a divorce listing specialist</h2>
          <p>
            Choose MLS representation when one spouse resists access, pricing opinions diverge by more than a few percent, or the court expects a market sale. See
            {' '}
            <Link href="/divorce-listing-process" className="text-blue-600 underline hover:text-blue-700">the divorce listing process</Link>
            ,
            {' '}
            <Link href="/one-spouse-wont-sell-house-divorce" className="text-blue-600 underline hover:text-blue-700">options when one spouse will not sell</Link>
            , and
            {' '}
            <Link href="/court-ordered-home-sale" className="text-blue-600 underline hover:text-blue-700">court-ordered sales</Link>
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
            <h3 className="mb-2 text-xl font-semibold text-gray-900">Get a net-sheet before you choose FSBO</h3>
            <p className="mb-4 text-gray-700">
              Compare FSBO savings against likely days on market and conflict risk with a confidential consult.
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
