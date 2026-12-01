'use client';

import { EngagementPhoneLink } from '@/components/analytics/EngagementPhoneLink';
import { CalendlyLink } from '@/components/calendly/CalendlyLink';
import { messaging } from '@/lib/messaging';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

/**
 * Mobile-only sticky engagement bar — Call + Schedule always in thumb reach.
 */
export function MobileStickyCta() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line/80 bg-ink/95 px-3 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(27,42,61,0.18)] backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick contact"
    >
      <div className="mx-auto flex max-w-lg gap-2">
        <EngagementPhoneLink
          href={SITE_PHONE_TEL}
          location="mobile_sticky_call"
          aria-label={`Call Dr. Jan Duffy at ${SITE_PHONE_DISPLAY}`}
          className="inline-flex flex-1 items-center justify-center rounded-sm border border-brass/70 bg-transparent px-3 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:border-brass hover:bg-white/5 focus:ring-2 focus:ring-brass focus:outline-none"
        >
          Call
        </EngagementPhoneLink>
        <CalendlyLink className="inline-flex flex-[1.35] items-center justify-center rounded-sm bg-brass px-3 py-3 text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-amber-300 focus:ring-2 focus:ring-brass focus:outline-none">
          {messaging.ctas.primary}
        </CalendlyLink>
      </div>
    </div>
  );
}
