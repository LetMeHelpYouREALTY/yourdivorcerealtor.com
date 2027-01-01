import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { CalendlyLink } from '@/components/calendly/CalendlyLink';
import { StructuredData } from '@/components/seo/StructuredData';
import { VisibleNapBlock } from '@/components/seo/VisibleNapBlock';
import { generateLocaleAlternates } from '@/lib/metadata';
import { generateFAQPageSchema, generateServiceSchema } from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

type PortfolioProps = {
  params: Promise<{ locale: string }>;
};

const path = '/portfolio';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Success Stories & Resources | Dr. Jan Duffy',
    description:
      'Learn about Dr. Jan Duffy’s divorce real estate work through testimonials and about pages—this site does not use a public transaction “portfolio” gallery.',
    alternates: { canonical, languages },
    robots: { index: true, follow: true },
  };
}

export default async function Portfolio(props: PortfolioProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const portfolioFaqs = [
    {
      question: 'Why is there no public sales gallery?',
      answer:
        'Past divorce transactions stay confidential for client privacy and MLS rules. Testimonials and about pages describe experience without exposing addresses.',
    },
    {
      question: 'How do I verify Dr. Jan Duffy’s divorce real estate work?',
      answer: `Read testimonials, schedule a consult, or call ${SITE_PHONE_DISPLAY} for references appropriate to share.`,
    },
  ];
  const faqPageSchema = generateFAQPageSchema(portfolioFaqs);
  const serviceSchema = generateServiceSchema(
    'Client Experience',
    'Overview of divorce real estate client experience without a public transaction gallery.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[serviceSchema, faqPageSchema]} />
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-3 text-lg font-semibold text-gray-900">
            Why is there no transaction portfolio gallery?
          </h2>
          <p className="mb-6 text-left text-gray-700">
            Divorce sales stay private; social proof lives on testimonials and about pages. Call
            {' '}
            <a href={SITE_PHONE_TEL} className="font-semibold text-blue-600 hover:underline">
              {SITE_PHONE_DISPLAY}
            </a>
            {' '}
            for a confidential reference conversation.
          </p>
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Client Experience</h1>
          <p className="mb-8 text-lg leading-relaxed text-pretty text-gray-700">
            For privacy and MLS compliance, we do not publish a browsable gallery of past sales here. For social proof and
            background on how Dr. Jan Duffy helps divorcing homeowners in Las Vegas and Henderson, use the links below.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/testimonials"
              className="inline-flex rounded-xl bg-blue-600 px-8 py-3.5 font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Testimonials
            </Link>
            <Link
              href="/about"
              className="inline-flex rounded-xl border-2 border-blue-600 px-8 py-3.5 font-semibold text-blue-700 transition-colors hover:bg-blue-50"
            >
              About Dr. Jan
            </Link>
            <CalendlyLink className="inline-flex rounded-xl border border-gray-300 px-8 py-3.5 font-semibold text-gray-800 transition-colors hover:bg-gray-50">
              Schedule a call
            </CalendlyLink>
          </div>

          <div className="mx-auto mt-12 max-w-lg text-left">
            <VisibleNapBlock />
          </div>
        </div>
      </div>
    </>
  );
}
