import Link from 'next/link';
import { EngagementPhoneLink } from '@/components/analytics/EngagementPhoneLink';
import { CalendlyLink } from '@/components/calendly/CalendlyLink';
import { messaging } from '@/lib/messaging';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

type HomesInventoryCtaProps = {
  /** Analytics location tag for the phone link. */
  phoneLocation: string;
  heading: string;
  body: string;
  /** Jump target for live listings on this page. */
  listingsHref?: string;
  listingsLabel?: string;
  /** Secondary path such as valuation or calculator. */
  secondaryHref?: string;
  secondaryLabel?: string;
};

/**
 * Dual CTA for inventory keyword pages: call + Calendly, plus optional
 * in-page listings jump and secondary resource link.
 */
export function HomesInventoryCta({
  phoneLocation,
  heading,
  body,
  listingsHref = '#listings',
  listingsLabel = 'Browse live listings below',
  secondaryHref = '#home-value',
  secondaryLabel = messaging.ctas.valuation,
}: HomesInventoryCtaProps) {
  return (
    <div className="not-prose my-10 border-l-4 border-brass bg-pearl/80 px-6 py-7 sm:px-8">
      <h3 className="font-display mb-2 text-xl font-medium text-ink sm:text-2xl">
        {heading}
      </h3>
      <p className="mb-6 max-w-2xl text-base leading-relaxed text-ink-muted">
        {body}
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <CalendlyLink className="inline-flex items-center justify-center rounded-sm bg-ink px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-blue-900 focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:outline-none">
          {messaging.ctas.primary}
        </CalendlyLink>
        <EngagementPhoneLink
          href={SITE_PHONE_TEL}
          location={phoneLocation}
          aria-label={`Call Dr. Jan Duffy at ${SITE_PHONE_DISPLAY}`}
          className="inline-flex items-center justify-center rounded-sm border border-ink bg-white px-6 py-3.5 text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-pearl focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:outline-none"
        >
          Call
          {' '}
          {SITE_PHONE_DISPLAY}
        </EngagementPhoneLink>
      </div>
      <div className="mt-4 flex flex-col gap-2 text-sm sm:flex-row sm:gap-6">
        {listingsHref.startsWith('#')
          ? (
              <a
                href={listingsHref}
                className="font-medium text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-brass"
              >
                {listingsLabel}
              </a>
            )
          : (
              <Link
                href={listingsHref}
                className="font-medium text-ink underline decoration-brass/60 underline-offset-4 hover:decoration-brass"
              >
                {listingsLabel}
              </Link>
            )}
        {secondaryHref && secondaryLabel && (
          secondaryHref.startsWith('#')
            ? (
                <a
                  href={secondaryHref}
                  className="font-medium text-ink-muted underline decoration-ink/20 underline-offset-4 hover:text-ink hover:decoration-ink/50"
                >
                  {secondaryLabel}
                </a>
              )
            : (
                <Link
                  href={secondaryHref}
                  className="font-medium text-ink-muted underline decoration-ink/20 underline-offset-4 hover:text-ink hover:decoration-ink/50"
                >
                  {secondaryLabel}
                </Link>
              )
        )}
      </div>
    </div>
  );
}
