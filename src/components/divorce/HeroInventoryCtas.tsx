import Link from 'next/link';
import { EngagementPhoneLink } from '@/components/analytics/EngagementPhoneLink';
import { CalendlyLink } from '@/components/calendly/CalendlyLink';
import { messaging } from '@/lib/messaging';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

type HeroInventoryCtasProps = {
  /** Analytics location for the phone link. */
  phoneLocation?: string;
  /** Show valuation jump when the page includes #home-value. */
  showValuation?: boolean;
  /** Show listings jump when valuation is not shown and #listings exists. */
  showListings?: boolean;
  /** Visual tone for dark luxury heroes vs lighter template heroes. */
  tone?: 'onDark' | 'onInk';
};

/**
 * Hero CTA group: Schedule + Call + optional valuation/listings.
 */
export function HeroInventoryCtas({
  phoneLocation = 'divorce_template_hero_call',
  showValuation = false,
  showListings = false,
  tone = 'onInk',
}: HeroInventoryCtasProps) {
  const secondaryClass
    = tone === 'onInk'
      ? 'inline-flex items-center justify-center rounded-sm border border-white/55 bg-white/5 px-6 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition-colors hover:border-brass hover:bg-white/10 focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-ink focus:outline-none sm:px-7 sm:py-4'
      : 'inline-flex items-center justify-center rounded-sm border border-white/70 bg-white/10 px-6 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/20 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-800 focus:outline-none sm:px-7 sm:py-4';

  const tertiaryClass
    = tone === 'onInk'
      ? 'inline-flex items-center justify-center rounded-sm border border-white/35 bg-transparent px-6 py-3.5 text-sm font-medium tracking-wide text-white/95 transition-colors hover:border-white hover:bg-white/10 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-ink focus:outline-none sm:px-7 sm:py-4'
      : 'inline-flex items-center justify-center rounded-sm border border-white/40 bg-transparent px-6 py-3.5 text-sm font-medium tracking-wide text-white transition-colors hover:border-white hover:bg-white/10 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-800 focus:outline-none sm:px-7 sm:py-4';

  return (
    <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
      <CalendlyLink className="inline-flex items-center justify-center rounded-sm bg-brass px-6 py-3.5 text-sm font-semibold tracking-wide text-ink shadow-sm transition-colors hover:bg-amber-300 focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-ink focus:outline-none sm:px-7 sm:py-4">
        {messaging.ctas.primary}
      </CalendlyLink>
      <EngagementPhoneLink
        href={SITE_PHONE_TEL}
        location={phoneLocation}
        aria-label={`Call Dr. Jan Duffy at ${SITE_PHONE_DISPLAY}`}
        className={secondaryClass}
      >
        Call
        {' '}
        {SITE_PHONE_DISPLAY}
      </EngagementPhoneLink>
      {showValuation && (
        <Link href="#home-value" className={tertiaryClass}>
          {messaging.ctas.valuation}
        </Link>
      )}
      {showListings && !showValuation && (
        <a href="#listings" className={tertiaryClass}>
          Browse live listings
        </a>
      )}
    </div>
  );
}
