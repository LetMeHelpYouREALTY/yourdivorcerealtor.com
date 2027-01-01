import type { Metadata } from 'next';
import type { PageProps } from '@/types';
import { setRequestLocale } from 'next-intl/server';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { EngagementPhoneLink } from '@/components/analytics/EngagementPhoneLink';
import { DivorceContentPathway } from '@/components/divorce/DivorceContentPathway';
import { DivorceCTA } from '@/components/divorce/DivorceCTA';
import { DivorceHero } from '@/components/divorce/DivorceHero';
import { DivorceOptions } from '@/components/divorce/DivorceOptions';
import { DivorceProcess } from '@/components/divorce/DivorceProcess';
import { FourPillars } from '@/components/divorce/FourPillars';
import { InventoryPathway } from '@/components/divorce/InventoryPathway';
import { PainPoints } from '@/components/divorce/PainPoints';
import { WhySpecialist } from '@/components/divorce/WhySpecialist';
import { ExtractableAnswerBlock } from '@/components/seo/ExtractableAnswerBlock';
import { StructuredData } from '@/components/seo/StructuredData';
import { LazyWhenVisible } from '@/components/shared/LazyWhenVisible';
import {
  CONTENT_LAST_UPDATED,
  CONTENT_SEO_PASS_2027_01_CDRE_QUERY,
  CONTENT_SEO_PASS_2027_01_CTR,
  latestPassDate,
  toSchemaDateTime,
} from '@/lib/content-dates';
import { generateLocaleAlternates, getCanonicalSiteUrl } from '@/lib/metadata';
import {
  generateArticleSchema,
  generateFAQPageSchema,
  generateOrganizationSchema,
  generateWebPageSchema,
  generateWebSiteSchema,
} from '@/lib/schema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

const homeValueSkeleton = (
  <div className="bg-pearl py-14 sm:py-16">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="mx-auto h-9 w-3/4 max-w-md animate-pulse rounded-sm bg-line" />
        <div className="h-[min(700px,85vh)] min-h-[520px] animate-pulse rounded-sm bg-line" />
      </div>
    </div>
  </div>
);

const listingsSkeleton = (
  <section className="bg-white/80 py-16">
    <div className="container mx-auto px-4">
      <div className="mx-auto mb-8 h-10 w-2/3 max-w-lg animate-pulse rounded-sm bg-line" />
      <div className="min-h-[520px] space-y-4" role="status" aria-live="polite">
        <span className="sr-only">Loading property listings</span>
        {[1, 2, 3].map(i => (
          <div key={i} className="h-64 animate-pulse rounded-sm bg-line" />
        ))}
      </div>
    </div>
  </section>
);

const familyHomesSkeleton = (
  <section className="bg-pearl py-16">
    <div className="container mx-auto px-4">
      <div className="mx-auto mb-8 h-10 w-2/3 max-w-lg animate-pulse rounded-sm bg-line" />
      <div className="min-h-[520px] space-y-4" role="status" aria-live="polite">
        <span className="sr-only">Loading family home listings</span>
        {[1, 2, 3].map(i => (
          <div key={i} className="h-64 animate-pulse rounded-sm bg-line" />
        ))}
      </div>
    </div>
  </section>
);

const testimonialsSkeleton = (
  <section className="bg-white/80 py-14 sm:py-16">
    <div className="container mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-56 animate-pulse rounded-sm bg-line" />
        ))}
      </div>
    </div>
  </section>
);

const RealScoutHomeValue = dynamic(
  () => import('@/components/widgets/RealScoutHomeValue').then(m => ({ default: m.RealScoutHomeValue })),
  {
    loading: () => homeValueSkeleton,
  },
);

const RealScoutCondoListings = dynamic(
  () => import('@/components/widgets/RealScoutCondoListings').then(m => ({ default: m.RealScoutCondoListings })),
  {
    loading: () => listingsSkeleton,
  },
);

const RealScoutFamilyHomes = dynamic(
  () => import('@/components/widgets/RealScoutFamilyHomes').then(m => ({ default: m.RealScoutFamilyHomes })),
  {
    loading: () => familyHomesSkeleton,
  },
);

const Testimonials = dynamic(
  () => import('@/components/sections/Testimonials').then(m => ({ default: m.Testimonials })),
  {
    loading: () => testimonialsSkeleton,
  },
);

// Allow static/ISR where Next.js can (Clerk loads only on /sign-in, /sign-up, /dashboard).
const siteName = 'Dr. Jan Duffy | Luxury Divorce Real Estate Las Vegas';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates('/', locale);
  return {
    title: 'Luxury Divorce Real Estate Agent Las Vegas (2027) | Dr. Jan Duffy',
    description:
      'Las Vegas divorce real estate: home sales, buyouts, and Nevada property division. Confidential valuations and neutral MLS work—call (702) 500-1955.',
    keywords: 'luxury divorce real estate Las Vegas, divorce realtor Summerlin, high net worth divorce home sale, divorce realtor near me, Dr. Jan Duffy, property division divorce Henderson',
    alternates: { canonical, languages },
    openGraph: {
      title: 'Luxury Divorce Real Estate Agent Las Vegas (2027) | Dr. Jan Duffy',
      description:
        'Las Vegas divorce real estate: sales, buyouts, valuations. Call (702) 500-1955 for a confidential consult.',
      type: 'website',
      url: canonical,
      siteName,
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Luxury Divorce Real Estate Agent Las Vegas (2027) | Dr. Jan Duffy',
      description:
        'Las Vegas divorce real estate: sales, buyouts, valuations. Call (702) 500-1955 for a confidential consult.',
    },
  };
}

export default async function Index(props: PageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const homeFaqs = [
    {
      question: 'What does a Las Vegas divorce real estate specialist do?',
      answer:
        'Dr. Jan Duffy coordinates neutral valuations, MLS listings, buyouts, and court-ordered sales so Nevada homeowners can divide property with documented numbers and clear timelines.',
    },
    {
      question: 'When should I call about my home during divorce?',
      answer:
        'Early planning helps—before listing, refinancing, or signing settlement terms. Request a confidential consult or home valuation to compare sell, buyout, and co-ownership paths.',
    },
  ];
  const webSiteSchema = generateWebSiteSchema();
  const organizationSchema = generateOrganizationSchema();
  const webPageSchema = generateWebPageSchema({
    path: '/',
    name: 'Luxury Divorce Real Estate Agent Las Vegas | Dr. Jan Duffy',
    description:
      'Confidential luxury real estate for divorce transitions in Las Vegas and Henderson — high-value home sales, buyouts, and equitable division.',
    imageUrl: 'https://www.yourdivorcerealtor.com/images/hero/luxury-divorce-hero.jpg',
  });
  const articleSchema = generateArticleSchema(
    'Luxury Divorce Real Estate Agent Las Vegas | Dr. Jan Duffy',
    'Confidential divorce real estate for Las Vegas and Henderson—home sales, buyouts, and Nevada property division.',
    getCanonicalSiteUrl('/', locale),
    toSchemaDateTime(CONTENT_LAST_UPDATED),
    toSchemaDateTime(latestPassDate(CONTENT_SEO_PASS_2027_01_CTR, CONTENT_SEO_PASS_2027_01_CDRE_QUERY)),
  );
  const faqPageSchema = generateFAQPageSchema(homeFaqs);

  return (
    <>
      <StructuredData
        data={[
          webSiteSchema,
          organizationSchema,
          webPageSchema,
          articleSchema,
          faqPageSchema,
        ]}
      />

      <section className="border-b border-line bg-pearl/60">
        <div className="container mx-auto px-4 py-10 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <ExtractableAnswerBlock heading="What does a Las Vegas divorce real estate specialist do?">
              <p>
                Dr. Jan Duffy is a CDRE-trained divorce real estate agent who coordinates neutral valuations, MLS listings, buyouts, and court-ordered sales so Las Vegas and Henderson homeowners divide property with documented numbers and written updates both spouses can share with counsel. Start with our
                {' '}
                <Link href="/certified-divorce-real-estate-expert" className="text-blue-600 underline hover:text-blue-700">
                  divorce real estate agent (CDRE)
                </Link>
                ,
                {' '}
                <Link href="/divorce-real-estate-guide" className="text-blue-600 underline hover:text-blue-700">
                  divorce real estate guide
                </Link>
                ,
                {' '}
                <Link href="/can-i-sell-my-house-during-divorce" className="text-blue-600 underline hover:text-blue-700">
                  selling during divorce
                </Link>
                ,
                {' '}
                <Link href="/divorce-home-valuation" className="text-blue-600 underline hover:text-blue-700">
                  divorce appraisal Las Vegas
                </Link>
                ,
                {' '}
                or call
                {' '}
                <EngagementPhoneLink href={SITE_PHONE_TEL} location="homepage_prose_intro" className="text-blue-600 underline hover:text-blue-700">
                  {SITE_PHONE_DISPLAY}
                </EngagementPhoneLink>
                .
              </p>
            </ExtractableAnswerBlock>
          </div>
        </div>
      </section>

      <DivorceHero />
      <FourPillars />
      <WhySpecialist />
      <DivorceProcess />
      <PainPoints />
      <DivorceOptions />
      <DivorceContentPathway />
      <InventoryPathway />

      <div id="home-value" className="scroll-mt-24">
        <LazyWhenVisible fallback={homeValueSkeleton}>
          <RealScoutHomeValue />
        </LazyWhenVisible>
      </div>

      <LazyWhenVisible fallback={listingsSkeleton}>
        <RealScoutCondoListings />
      </LazyWhenVisible>
      <LazyWhenVisible fallback={familyHomesSkeleton}>
        <RealScoutFamilyHomes />
      </LazyWhenVisible>
      <LazyWhenVisible fallback={testimonialsSkeleton}>
        <Testimonials />
      </LazyWhenVisible>

      <section className="relative overflow-hidden py-20 text-white sm:py-24 lg:py-28">
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
          <Image
            src="/images/hero/luxury-community-dusk.jpg"
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-ink/85" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-medium tracking-tight text-balance sm:text-4xl md:text-[2.75rem]">
              It&apos;s Never Too Early to Discuss Your Options
            </h2>
            <div className="mx-auto mt-4 h-px w-12 bg-brass" aria-hidden />
            <p className="mt-5 text-base leading-relaxed font-light text-pretty text-white/80 sm:text-lg">
              A confidential strategy call — discreet, practical, and focused on the home that funds your next chapter.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <DivorceCTA variant="primaryLight" />
              <EngagementPhoneLink
                href={SITE_PHONE_TEL}
                location="homepage_final_call"
                aria-label={`Call Dr. Jan Duffy at ${SITE_PHONE_DISPLAY}`}
                className="inline-flex items-center justify-center rounded-sm border border-brass/70 bg-transparent px-8 py-4 text-sm font-semibold tracking-wide text-white transition-colors hover:border-brass hover:bg-white/5 focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-ink focus:outline-none"
              >
                Call
                {' '}
                {SITE_PHONE_DISPLAY}
              </EngagementPhoneLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
