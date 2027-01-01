import type { ReactNode } from 'react';
import Image from 'next/image';
import { EngagementPhoneLink } from '@/components/analytics/EngagementPhoneLink';
import { CalendlyLink } from '@/components/calendly/CalendlyLink';
import { BylineDate } from '@/components/seo/BylineDate';
import { RelatedContent } from '@/components/seo/RelatedContent';
import { VisibleNapBlock } from '@/components/seo/VisibleNapBlock';
import { RealScoutCondoListings } from '@/components/widgets/RealScoutCondoListings';
import { RealScoutFamilyHomes } from '@/components/widgets/RealScoutFamilyHomes';
import { RealScoutHomeValue } from '@/components/widgets/RealScoutHomeValue';
import { heroImageMap } from '@/lib/hero-images';
import { messaging } from '@/lib/messaging';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';
import { HeroInventoryCtas } from './HeroInventoryCtas';

type DivorcePageTemplateProps = {
  h1: string;
  heroSubhead?: string;
  children: ReactNode;
  showHomeValue?: boolean;
  showCondoListings?: boolean;
  showFamilyHomes?: boolean;
  /** Override RealScout family-homes section copy. */
  familyHomesTitle?: string;
  familyHomesDescription?: string;
  /** Override RealScout condo section copy. */
  condoListingsTitle?: string;
  condoListingsDescription?: string;
  /**
   * Prefer dual Call + Schedule in the hero (default true for engagement).
   * Set false only for rare pages that must stay schedule-only.
   */
  showHeroInventoryCtas?: boolean;
  heroPhoneLocation?: string;
  currentPath?: string;
  showRelatedLinks?: boolean;
  heroImageSrc?: string;
  heroImageAlt?: string;
  /** Publication date (YYYY-MM-DD or ISO) for byline and Article schema consistency. */
  datePublished?: string;
  /** Last updated date (YYYY-MM-DD or ISO) for byline and Article schema. */
  dateModified?: string;
  /** AEO: visible answer block rendered above page body (GSC priority pages). */
  extractableLead?: ReactNode;
};

export function DivorcePageTemplate({
  h1,
  heroSubhead,
  children,
  showHomeValue = false,
  showCondoListings = false,
  showFamilyHomes = false,
  familyHomesTitle,
  familyHomesDescription,
  condoListingsTitle,
  condoListingsDescription,
  showHeroInventoryCtas = true,
  heroPhoneLocation,
  currentPath,
  showRelatedLinks = true,
  heroImageSrc,
  heroImageAlt,
  datePublished,
  dateModified,
  extractableLead,
}: DivorcePageTemplateProps) {
  const mappedHeroImage = currentPath ? heroImageMap[currentPath] : undefined;
  const resolvedHeroImage = heroImageSrc ?? mappedHeroImage?.src;
  const resolvedHeroAlt = heroImageAlt ?? mappedHeroImage?.alt ?? h1;

  return (
    <>
      {/* Luxury ink hero — brand-aligned, dual CTAs by default */}
      <section className="relative overflow-hidden bg-ink py-14 text-white sm:py-16 lg:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_15%_20%,rgba(176,141,87,0.16),transparent_55%)]"
          aria-hidden
        />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 lg:flex-row lg:gap-16">
            <div className="max-w-xl text-center lg:w-1/2 lg:max-w-none lg:text-left">
              <p className="mb-4 text-xs font-medium tracking-[0.22em] text-brass uppercase sm:text-sm">
                Dr. Jan Duffy
              </p>
              <div className="mx-auto mb-5 h-px w-14 bg-brass lg:mx-0" aria-hidden />
              <h1 className="font-display mb-4 text-3xl leading-[1.12] font-medium tracking-tight text-balance sm:text-4xl md:text-5xl">
                {h1}
              </h1>
              {heroSubhead && (
                <p className="mb-8 text-base leading-relaxed font-light text-pretty text-white/80 sm:text-lg md:text-xl">
                  {heroSubhead}
                </p>
              )}
              <div className="flex justify-center lg:justify-start">
                {showHeroInventoryCtas
                  ? (
                      <HeroInventoryCtas
                        phoneLocation={heroPhoneLocation}
                        showValuation={showHomeValue}
                        showListings={showFamilyHomes || showCondoListings}
                        tone="onInk"
                      />
                    )
                  : (
                      <CalendlyLink className="inline-flex items-center justify-center rounded-sm bg-brass px-8 py-4 text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-amber-300">
                        {messaging.ctas.primary}
                      </CalendlyLink>
                    )}
              </div>
            </div>

            {resolvedHeroImage && (
              <div className="relative h-64 w-full max-w-lg overflow-hidden rounded-sm shadow-2xl ring-1 ring-white/20 sm:h-72 lg:h-80 lg:w-1/2 lg:max-w-xl">
                <Image
                  src={resolvedHeroImage}
                  alt={resolvedHeroAlt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink/40 via-transparent to-transparent" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-10 text-left leading-relaxed text-pretty text-ink">
          {(datePublished ?? dateModified) && (
            <BylineDate
              datePublished={datePublished}
              dateModified={dateModified}
              className="mb-2"
            />
          )}
          {extractableLead}
          {children}
        </div>
      </div>

      {/* Widgets */}
      {showHomeValue && (
        <div id="home-value" className="scroll-mt-24">
          <RealScoutHomeValue />
        </div>
      )}
      {showFamilyHomes && (
        <RealScoutFamilyHomes
          sectionId="listings"
          title={familyHomesTitle}
          description={familyHomesDescription}
        />
      )}
      {showCondoListings && (
        <RealScoutCondoListings
          sectionId={showFamilyHomes ? 'condo-listings' : 'listings'}
          title={condoListingsTitle}
          description={condoListingsDescription}
        />
      )}

      {/* Related Content Links */}
      {showRelatedLinks && currentPath && (
        <RelatedContent currentPath={currentPath} />
      )}

      <div className="container mx-auto px-4 pb-4 sm:px-6 lg:px-8">
        <VisibleNapBlock className="mx-auto max-w-4xl" />
      </div>

      {/* Final dual CTA */}
      <section className="relative overflow-hidden border-t border-line bg-pearl py-16 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(176,141,87,0.08),transparent)]"
          aria-hidden
        />
        <div className="relative z-10 container mx-auto px-4 text-center sm:px-6">
          <h2 className="font-display mb-3 text-2xl font-medium text-ink sm:text-3xl">
            Ready for a clear next step?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Call or schedule a confidential consult with Dr. Jan Duffy — focused on the home that funds what comes next.
          </p>
          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <CalendlyLink className="inline-flex items-center justify-center rounded-sm bg-ink px-8 py-4 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-blue-700 focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:outline-none">
              {messaging.ctas.primary}
            </CalendlyLink>
            <EngagementPhoneLink
              href={SITE_PHONE_TEL}
              location={heroPhoneLocation ? `${heroPhoneLocation}_final` : 'divorce_template_final_call'}
              aria-label={`Call Dr. Jan Duffy at ${SITE_PHONE_DISPLAY}`}
              className="inline-flex items-center justify-center rounded-sm border border-ink bg-white px-8 py-4 text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-pearl focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:outline-none"
            >
              Call
              {' '}
              {SITE_PHONE_DISPLAY}
            </EngagementPhoneLink>
          </div>
        </div>
      </section>
    </>
  );
}
