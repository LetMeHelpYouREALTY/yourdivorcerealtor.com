import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { DivorcePageTemplate } from '@/components/divorce/DivorcePageTemplate';
import { ExtractableAnswerBlock } from '@/components/seo/ExtractableAnswerBlock';
import { StructuredData } from '@/components/seo/StructuredData';
import { CONTENT_LAST_UPDATED, CONTENT_SEO_PASS_2027_01_MARKETING_LEAD, toSchemaDateTime } from '@/lib/content-dates';

import { generateLocaleAlternates, getCanonicalSiteUrl } from '@/lib/metadata';
import {
  generateArticleSchema,
  generateFAQPageSchema,
  generateReviewSchema,
} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

type ITestimonialsProps = {
  params: Promise<{ locale: string }>;
};

const path = '/testimonials';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Real Estate Success Stories Las Vegas | Testimonials (2027)',
    description:
      'Las Vegas and Henderson clients share divorce real estate outcomes—neutral listings, buyouts, and court-ordered sales. Read verified stories; call Dr. Jan Duffy to discuss your home. Call (702) 500-1955',
    keywords: 'divorce realtor reviews, divorce real estate testimonials, las vegas divorce realtor success stories',
    alternates: { canonical, languages },
  };
}

export default async function Testimonials(props: ITestimonialsProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/testimonials';

  // Generate Review schemas for each testimonial
  const testimonialsFaqs = [
    {
      question: 'Are these divorce real estate testimonials from Las Vegas clients?',
      answer:
        'Yes. Reviews reflect Clark County divorce transactions including Henderson, Summerlin, North Las Vegas, and Greater Las Vegas, with neutral coordination between spouses and counsel.',
    },
    {
      question: 'How do I schedule a consultation after reading client stories?',
      answer:
        'Use the contact page to book a confidential consult or call Dr. Jan Duffy directly. An initial conversation covers valuation, sell-versus-buyout options, and Nevada property division timing.',
    },
  ];
  const articleSchema = generateArticleSchema(
    'Divorce Real Estate Success Stories Las Vegas',
    'Success stories from Las Vegas families who worked with Dr. Jan Duffy for divorce real estate.',
    getCanonicalSiteUrl(currentPath, locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(CONTENT_SEO_PASS_2027_01_MARKETING_LEAD),
  );
  const faqPageSchema = generateFAQPageSchema(testimonialsFaqs);
  const reviewSchemas = [
    generateReviewSchema(
      'Sarah M.',
      'Dr. Jan Duffy made selling our home during divorce so much easier than I expected. She was neutral, professional, and kept both of us informed every step of the way. The process was smooth, and we got a great price. I can\'t recommend her enough.',
      5,
      new Date().toISOString(),
    ),
    generateReviewSchema(
      'Michael R.',
      'I needed to buy out my ex-wife and keep the house. Dr. Jan Duffy helped me understand the process, coordinated with my lender for refinancing, and made sure everything was done correctly. Her expertise saved me time and money.',
      5,
      new Date().toISOString(),
    ),
    generateReviewSchema(
      'Jennifer L.',
      'Going through a divorce with kids is hard enough. Dr. Jan Duffy understood our situation and helped us sell our home quickly so we could both move on. She was compassionate, professional, and got results. We\'re both in our new homes now, and the kids are adjusting well.',
      5,
      new Date().toISOString(),
    ),
    generateReviewSchema(
      'Attorney David Chen',
      'I\'ve worked with Dr. Jan Duffy on multiple divorce cases, and she\'s always professional, knowledgeable, and efficient. Her expertise in divorce real estate makes my job easier, and my clients consistently get better outcomes. I recommend her to all my clients dealing with property division.',
      5,
      new Date().toISOString(),
    ),
    generateReviewSchema(
      'Robert T.',
      'The court ordered us to sell our home, and I was worried about the process. Dr. Jan Duffy handled everything perfectly. She followed the court order exactly, kept everyone informed, and we closed on time. I couldn\'t have asked for better service.',
      5,
      new Date().toISOString(),
    ),
  ];

  return (
    <>
      <StructuredData data={[articleSchema, faqPageSchema, ...reviewSchemas]} />
      <DivorcePageTemplate
        h1="Divorce Real Estate Success Stories Las Vegas"
        heroSubhead="Real Stories from Real Families"
        currentPath={currentPath}
        datePublished={CONTENT_LAST_UPDATED}
        dateModified={CONTENT_SEO_PASS_2027_01_MARKETING_LEAD}
        extractableLead={(
          <ExtractableAnswerBlock heading="Are these divorce real estate testimonials from Las Vegas clients?">
            <p>
              Yes. Reviews reflect Clark County divorce transactions including Henderson, Summerlin, North Las Vegas, and Greater Las Vegas, with neutral coordination between spouses and counsel.
              {' '}
              Call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">{SITE_PHONE_DISPLAY}</a>
              .
            </p>
          </ExtractableAnswerBlock>
        )}

      >
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-lg mb-12">
            <h2>Divorce real estate results across Las Vegas and Henderson</h2>
            <p>
              Clark County homeowners cite neutral communication, documented valuations, and on-time closings when spouses divide real estate under Nevada law. Read verified stories here, explore
              {' '}
              <Link href="/contact" className="text-blue-600 underline hover:text-blue-700">
                schedule a consultation
              </Link>
              , or call
              {' '}
              <a href={SITE_PHONE_TEL} className="text-blue-600 underline hover:text-blue-700">
                {SITE_PHONE_DISPLAY}
              </a>
              {' '}
              to discuss your property confidentially.
            </p>
            <h2>Why Our Clients Choose Dr. Jan Duffy</h2>
            <p>
              Divorce real estate is about more than just property—it's about helping families navigate one of life's most challenging transitions. Dr. Jan Duffy's clients consistently praise her expertise, compassion, and ability to make difficult situations manageable. Here are their stories.
            </p>
          </div>

          <div className="mb-12 space-y-8">
            <div className="rounded-lg bg-white p-8 shadow-md">
              <div className="mb-4 flex items-center">
                <div className="mr-2 text-2xl text-yellow-400">★★★★★</div>
                <span className="font-semibold">Sarah M., Henderson</span>
              </div>
              <p className="mb-4 text-gray-700 italic">
                "Dr. Jan Duffy made selling our home during divorce so much easier than I expected. She was neutral, professional, and kept both of us informed every step of the way. The process was smooth, and we got a great price. I can't recommend her enough."
              </p>
              <p className="text-sm text-gray-500">Sold home in 45 days | Closed successfully</p>
            </div>

            <div className="rounded-lg bg-white p-8 shadow-md">
              <div className="mb-4 flex items-center">
                <div className="mr-2 text-2xl text-yellow-400">★★★★★</div>
                <span className="font-semibold">Michael R., Summerlin</span>
              </div>
              <p className="mb-4 text-gray-700 italic">
                "I needed to buy out my ex-wife and keep the house. Dr. Jan Duffy helped me understand the process, coordinated with my lender for refinancing, and made sure everything was done correctly. Her expertise saved me time and money."
              </p>
              <p className="text-sm text-gray-500">Successful buyout | Refinanced in 30 days</p>
            </div>

            <div className="rounded-lg bg-white p-8 shadow-md">
              <div className="mb-4 flex items-center">
                <div className="mr-2 text-2xl text-yellow-400">★★★★★</div>
                <span className="font-semibold">Jennifer L., North Las Vegas</span>
              </div>
              <p className="mb-4 text-gray-700 italic">
                "Going through a divorce with kids is hard enough. Dr. Jan Duffy understood our situation and helped us sell our home quickly so we could both move on. She was compassionate, professional, and got results. We're both in our new homes now, and the kids are adjusting well."
              </p>
              <p className="text-sm text-gray-500">Sold in 38 days | Both parties satisfied</p>
            </div>

            <div className="rounded-lg bg-white p-8 shadow-md">
              <div className="mb-4 flex items-center">
                <div className="mr-2 text-2xl text-yellow-400">★★★★★</div>
                <span className="font-semibold">Attorney David Chen, Family Law</span>
              </div>
              <p className="mb-4 text-gray-700 italic">
                "I've worked with Dr. Jan Duffy on multiple divorce cases, and she's always professional, knowledgeable, and efficient. Her expertise in divorce real estate makes my job easier, and my clients consistently get better outcomes. I recommend her to all my clients dealing with property division."
              </p>
              <p className="text-sm text-gray-500">Family Law Attorney | Las Vegas</p>
            </div>

            <div className="rounded-lg bg-white p-8 shadow-md">
              <div className="mb-4 flex items-center">
                <div className="mr-2 text-2xl text-yellow-400">★★★★★</div>
                <span className="font-semibold">Robert T., Green Valley</span>
              </div>
              <p className="mb-4 text-gray-700 italic">
                "The court ordered us to sell our home, and I was worried about the process. Dr. Jan Duffy handled everything perfectly. She followed the court order exactly, kept everyone informed, and we closed on time. I couldn't have asked for better service."
              </p>
              <p className="text-sm text-gray-500">Court-ordered sale | Completed on schedule</p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none rounded-lg bg-blue-50 p-8">
            <h2>What Makes Dr. Jan Duffy Different</h2>
            <p>
              These testimonials reflect the consistent themes clients mention when working with Dr. Jan Duffy: expertise, compassion, neutrality, and results. Her specialized approach to divorce real estate delivers better outcomes for everyone involved.
            </p>

            <h3>Expertise You Can Trust</h3>
            <p>
              Dr. Jan Duffy's specialized knowledge of divorce real estate ensures your transaction is handled correctly from start to finish. Clients consistently praise her understanding of the legal, financial, and emotional aspects of property division during divorce.
            </p>

            <h3>Compassionate Service</h3>
            <p>
              Divorce is emotionally challenging, and Dr. Jan Duffy provides compassionate, understanding service that acknowledges the difficulty of your situation. Clients appreciate her ability to be professional while also being human and understanding.
            </p>

            <h3>Proven Results</h3>
            <p>
              The results speak for themselves: faster transactions, reduced conflict, and better outcomes. Dr. Jan Duffy's clients consistently achieve their goals, whether that's selling quickly, completing a buyout, or navigating a court-ordered sale.
            </p>

            <h2>Ready to Write Your Success Story?</h2>
            <p>
              Join the many Las Vegas families who have successfully navigated divorce real estate with Dr. Jan Duffy. Schedule a confidential consultation today and take the first step toward your own success story.
            </p>
          </div>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
