import type { Metadata } from 'next';
import type { PageProps } from '@/types';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { CalendlyLink } from '@/components/calendly/CalendlyLink';
import { DivorcePageTemplate } from '@/components/divorce/DivorcePageTemplate';
import { ExtractableAnswerBlock } from '@/components/seo/ExtractableAnswerBlock';
import { StructuredData } from '@/components/seo/StructuredData';
import { CONTENT_LAST_UPDATED, CONTENT_SEO_PASS_2027_01_MARKETING_LEAD, toSchemaDateTime } from '@/lib/content-dates';

import { generateLocaleAlternates, getCanonicalSiteUrl } from '@/lib/metadata';
import {
  generateArticleSchema,
  generateFAQPageSchema,
  generateServiceSchema,

} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

const path = '/remove-spouse-from-mortgage-after-divorce';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Remove Spouse from Mortgage | Nevada Divorce (2027)',
    description: 'A quitclaim deed does not remove mortgage liability—you need a refinance or sale. Call (702) 500-1955 to coordinate timing with your Nevada decree.',
    keywords: 'remove spouse from mortgage after divorce, refinance house after divorce, remove name from mortgage divorce, divorce mortgage refinancing',
    alternates: { canonical, languages },
  };
}

export default async function RemoveSpouseFromMortgageAfterDivorce(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/remove-spouse-from-mortgage-after-divorce';
  const mortgageFaqs = [
    {
      question: 'Does a quitclaim deed remove my name from the mortgage?',
      answer: 'No. The deed transfers ownership interest, but lenders hold both borrowers responsible until the loan is paid off, assumed if allowed, or refinanced into one name.',
    },
    {
      question: 'How long do I have to refinance after divorce in Las Vegas?',
      answer: 'Deadlines come from your decree, not state statute—common orders allow 60–120 days to close a refinance or list. Missing the date can expose the non-occupying spouse to continued credit risk.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Remove Spouse from Mortgage After Divorce: Complete Guide',
    'Complete guide to removing spouse from mortgage after divorce. Refinancing process, lender requirements, quitclaim deeds, and credit protection.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(mortgageFaqs);
  const serviceSchema = generateServiceSchema(
    'Post-Divorce Mortgage Refinancing Services',
    'Complete guide to removing spouse from mortgage after divorce. Refinancing process, lender requirements, quitclaim deeds, and credit protection.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[articleSchema, serviceSchema, faqPageSchema]} />
      <DivorcePageTemplate
        h1="Remove Spouse from Mortgage After Divorce: Complete Guide"
        heroSubhead="Protect Your Credit and Financial Future"
        showHomeValue
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="How do you remove a spouse from the mortgage after divorce?">
            <p>
              The keeping spouse must qualify for a new loan or sell, because signing a quitclaim alone leaves the ex on the note. Review
              {' '}
              <Link href="/refinancing-after-divorce" className="text-blue-600 underline hover:text-blue-700">refinancing after divorce</Link>
              {' '}
              and call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              {' '}
              so Dr. Jan Duffy times your Las Vegas sale or buyout with lender requirements.
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="prose prose-lg mx-auto max-w-4xl">

          <h2>Why Remove Spouse from Mortgage?</h2>
          <p>
            After divorce, if one spouse keeps the house, it's essential to remove the other spouse from the mortgage. This protects the removed spouse's credit, eliminates financial liability, and allows them to qualify for new financing. Simply transferring the deed (quitclaim) doesn't remove mortgage liability—refinancing is required.
          </p>

          <h2>Understanding the Difference: Deed vs. Mortgage</h2>
          <p>
            Many people confuse removing someone from the deed with removing them from the mortgage. These are separate legal actions:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Deed (Quitclaim):</strong>
              {' '}
              Transfers ownership interest in the property
            </li>
            <li>
              <strong>Mortgage:</strong>
              {' '}
              The loan obligation that remains until paid off or refinanced
            </li>
          </ul>
          <p>
            <strong>Important:</strong>
            {' '}
            A quitclaim deed removes ownership but NOT mortgage liability. The removed spouse remains responsible for the mortgage until it's refinanced or paid off.
          </p>

          <h2>The Refinancing Process</h2>
          <p>
            Refinancing is the only way to remove a spouse from the mortgage. The spouse keeping the house must qualify for a new mortgage based solely on their income and credit.
          </p>

          <h3>Step 1: Qualify for Refinancing</h3>
          <p>
            The spouse keeping the house must qualify for refinancing based on:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Individual income (no longer joint income)</li>
            <li>Credit score and credit history</li>
            <li>Debt-to-income ratio</li>
            <li>Home value and equity position</li>
            <li>Lender requirements</li>
          </ul>

          <h3>Step 2: Choose Refinancing Type</h3>
          <p>
            Several refinancing options are available:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Rate and term refinance:</strong>
              {' '}
              New loan with same or different terms
            </li>
            <li>
              <strong>Cash-out refinance:</strong>
              {' '}
              Borrow more to pay buyout amount
            </li>
            <li>
              <strong>Streamline refinance:</strong>
              {' '}
              If eligible (FHA, VA loans)
            </li>
          </ul>

          <h3>Step 3: Complete Refinancing Application</h3>
          <p>
            The keeping spouse applies for refinancing, providing:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Income documentation</li>
            <li>Credit report</li>
            <li>Property appraisal</li>
            <li>Divorce decree</li>
            <li>Quitclaim deed (if already executed)</li>
          </ul>

          <h3>Step 4: Close on Refinancing</h3>
          <p>
            At closing, the old mortgage is paid off and a new mortgage is created in only the keeping spouse's name. The removed spouse is released from mortgage liability.
          </p>

          <h2>Lender Requirements</h2>
          <p>
            Lenders have specific requirements for post-divorce refinancing:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Income qualification:</strong>
              {' '}
              Must qualify on individual income
            </li>
            <li>
              <strong>Credit score:</strong>
              {' '}
              Typically need 620+ (varies by lender)
            </li>
            <li>
              <strong>Debt-to-income ratio:</strong>
              {' '}
              Usually 43% or less
            </li>
            <li>
              <strong>Equity:</strong>
              {' '}
              May need 20% equity for conventional loans
            </li>
            <li>
              <strong>Divorce decree:</strong>
              {' '}
              Must show property division agreement
            </li>
            <li>
              <strong>Quitclaim deed:</strong>
              {' '}
              May be required before or after refinancing
            </li>
          </ul>

          <h2>Timeline for Refinancing</h2>
          <p>
            The refinancing process typically takes 30-45 days:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Application:</strong>
              {' '}
              1-2 days
            </li>
            <li>
              <strong>Underwriting:</strong>
              {' '}
              2-3 weeks
            </li>
            <li>
              <strong>Appraisal:</strong>
              {' '}
              1-2 weeks
            </li>
            <li>
              <strong>Closing:</strong>
              {' '}
              1 week
            </li>
          </ul>
          <p>
            However, if the keeping spouse doesn't qualify immediately, they may need time to improve credit, reduce debt, or increase income.
          </p>

          <h2>What If Refinancing Isn't Possible?</h2>
          <p>
            If the keeping spouse can't qualify for refinancing, options include:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Sell the house:</strong>
              {' '}
              Both parties get proceeds and move on
            </li>
            <li>
              <strong>Wait and improve credit:</strong>
              {' '}
              Work on credit score and debt-to-income ratio
            </li>
            <li>
              <strong>Co-signer:</strong>
              {' '}
              If allowed by lender (rare)
            </li>
            <li>
              <strong>Assumption:</strong>
              {' '}
              If loan is assumable (rare for conventional loans)
            </li>
            <li>
              <strong>Modify agreement:</strong>
              {' '}
              Adjust property division to account for inability to refinance
            </li>
          </ul>

          <h2>Quitclaim Deed Process</h2>
          <p>
            A quitclaim deed transfers the removed spouse's ownership interest to the keeping spouse. This is typically done as part of the property division process.
          </p>
          <p>
            <strong>Important considerations:</strong>
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Quitclaim deed doesn't remove mortgage liability</li>
            <li>Should be recorded with county recorder</li>
            <li>Timing relative to refinancing varies by situation</li>
            <li>May affect refinancing qualification</li>
          </ul>
          <p className="mt-4">
            Learn more:
            {' '}
            <Link href="/quitclaim-deed-divorce" className="text-blue-600 underline hover:text-blue-700">Quitclaim Deed in Divorce</Link>
          </p>

          <h2>Protecting Your Credit</h2>
          <p>
            Until refinancing is complete, the removed spouse remains liable for the mortgage. This means:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Late payments affect both parties' credit</li>
            <li>Foreclosure affects both parties' credit</li>
            <li>Mortgage appears on both credit reports</li>
            <li>May affect ability to qualify for new financing</li>
          </ul>
          <p>
            <strong>Protection strategies:</strong>
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Set clear timeline for refinancing in divorce decree</li>
            <li>Monitor mortgage payments to ensure they're made on time</li>
            <li>Consider temporary arrangements if refinancing is delayed</li>
            <li>Document any payment issues</li>
          </ul>

          <h2>Coordination with Divorce Process</h2>
          <p>
            Refinancing should be coordinated with your divorce:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Divorce decree:</strong>
              {' '}
              Should specify refinancing timeline and requirements
            </li>
            <li>
              <strong>Buyout amount:</strong>
              {' '}
              May need cash-out refinance to pay buyout
            </li>
            <li>
              <strong>Attorney coordination:</strong>
              {' '}
              Attorneys should be involved in refinancing process
            </li>
            <li>
              <strong>Timeline:</strong>
              {' '}
              Refinancing should be completed within timeframe specified in decree
            </li>
          </ul>

          <h2>Common Challenges</h2>
          <h3>Challenge 1: Can't Qualify for Refinancing</h3>
          <p>
            If the keeping spouse can't qualify, options include selling, improving credit, or modifying the property division agreement.
          </p>

          <h3>Challenge 2: Delayed Refinancing</h3>
          <p>
            If refinancing is delayed, the removed spouse remains liable. Clear timelines and consequences in the divorce decree help protect both parties.
          </p>

          <h3>Challenge 3: Buyout Amount</h3>
          <p>
            If a cash-out refinance is needed to pay the buyout, the keeping spouse must qualify for a larger loan amount, which can be challenging.
          </p>

          <h2>Get Expert Help</h2>
          <p>
            Removing a spouse from a mortgage requires coordination between real estate, legal, and lending professionals. Dr. Jan Duffy helps coordinate this process, working with lenders and attorneys to ensure refinancing supports your property division agreement.
          </p>
          <div className="my-8 border-l-4 border-blue-600 bg-blue-50 p-6">
            <h3 className="mb-2 text-xl font-semibold">Need Help with Refinancing?</h3>
            <p className="mb-4">
              Schedule a consultation with Dr. Jan Duffy to discuss your refinancing needs. She can help coordinate with lenders and ensure the process supports your property division agreement.
            </p>
            <CalendlyLink
              className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Schedule Your Consultation
            </CalendlyLink>
          </div>

          <h2>Related Resources</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li><Link href="/refinancing-after-divorce" className="text-blue-600 underline hover:text-blue-700">Refinancing After Divorce</Link></li>
            <li><Link href="/divorce-buyout-options" className="text-blue-600 underline hover:text-blue-700">Buyout Options</Link></li>
            <li><Link href="/quitclaim-deed-divorce" className="text-blue-600 underline hover:text-blue-700">Quitclaim Deed Guide</Link></li>
            <li><Link href="/divorce-and-mortgage" className="text-blue-600 underline hover:text-blue-700">Divorce and Mortgage</Link></li>
            <li><Link href="/divorce-property-division" className="text-blue-600 underline hover:text-blue-700">Property Division</Link></li>
          </ul>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
