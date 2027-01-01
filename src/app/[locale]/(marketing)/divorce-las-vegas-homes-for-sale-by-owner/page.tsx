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

const path = '/divorce-las-vegas-homes-for-sale-by-owner';
const PAGE_UPDATED = '2026-12-01';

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
    title: 'Divorce Las Vegas Homes for Sale by Owner | FSBO vs Agent | Dr. Jan Duffy (2027)',
    description:
      'Weigh divorce Las Vegas homes for sale by owner against a specialist listing. When FSBO works, when it stalls, and how Dr. Jan Duffy protects equity and timelines. Call (702) 500-1955',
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
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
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
        showFamilyHomes
        showCondoListings
        showHeroInventoryCtas
        heroPhoneLocation="keyword_homes_fsbo_hero"
        familyHomesTitle="Active listings your FSBO would compete with"
        familyHomesDescription="See what MLS-listed single-family homes are asking—critical context before you try to price a divorce FSBO alone."
        condoListingsTitle="Condo and townhome competition"
        condoListingsDescription="If your property is a condo or townhome, compare live MLS asking prices before choosing FSBO."
        currentPath={path}
        datePublished={PAGE_UPDATED}
        dateModified={PAGE_UPDATED}
        extractableLead={(
          <ExtractableAnswerBlock heading="Is FSBO a good idea for divorce Las Vegas homes for sale by owner?">
            <p>
              FSBO can work when both spouses agree, pricing is clear, and there is no conflict at showings. Divorce sales often fail FSBO when signatures, access, or offer terms become disputes. A specialist listing can keep negotiations through counsel and escrow.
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
            Searches for
            {' '}
            <strong>divorce Las Vegas homes for sale by owner</strong>
            {' '}
            spike when spouses want to cut listing fees. In a calm, cooperative case with accurate pricing, FSBO can close. In a high-conflict case, unpaid showings, rejected dual signatures, and lowball offers often cost more than a commission.
          </p>

          <HomesInventoryCta
            phoneLocation="keyword_homes_fsbo_cta"
            heading="Get a net-sheet before you choose FSBO"
            body="Compare FSBO savings against likely days on market and conflict risk. Call or book a consult, then check live MLS competition on this page."
            listingsLabel="See competing MLS listings"
            secondaryHref="#home-value"
            secondaryLabel="Run a private valuation"
          />

          <p>
            For-sale-by-owner during divorce still needs both signatures, disclosures, and escrow instructions that match your decree—unless a court order says otherwise. Call
            {' '}
            <a href={SITE_PHONE_TEL} className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">{SITE_PHONE_DISPLAY}</a>
            {' '}
            before you list if spouses disagree on price or showing access.
          </p>

          <h2>FSBO checklist for divorce sellers</h2>
          <p>
            Before you go FSBO, compare net proceeds with
            {' '}
            {AGENT_LICENSE_INLINE}
            {' '}
            at
            {' '}
            {GBP_OFFICE_INLINE}
            . Reach her at
            {' '}
            <a href={SITE_PHONE_TEL} className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">{SITE_PHONE_DISPLAY}</a>
            {' '}
            for a confidential FSBO-versus-MLS net sheet.
          </p>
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
            <Link href="/divorce-listing-process" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">the divorce listing process</Link>
            ,
            {' '}
            <Link href="/one-spouse-wont-sell-house-divorce" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">options when one spouse will not sell</Link>
            , and
            {' '}
            <Link href="/court-ordered-home-sale" className="text-ink underline decoration-brass/50 underline-offset-2 hover:decoration-brass">court-ordered sales</Link>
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
            phoneLocation="keyword_homes_fsbo_cta_bottom"
            heading="Still weighing FSBO vs MLS?"
            body="Bring your address and any settlement language. You will leave with a clear net comparison—not a sales pitch."
            secondaryHref="/divorce-net-proceeds-calculator"
            secondaryLabel="Open the net proceeds calculator"
          />
        </div>
      </DivorcePageTemplate>
    </>
  );
}
