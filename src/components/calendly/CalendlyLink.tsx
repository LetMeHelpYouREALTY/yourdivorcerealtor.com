'use client';

import type { MouseEvent, ReactNode } from 'react';
import { captureEngagement } from '@/lib/analytics/engagement';

const CALENDLY_URL = 'https://calendly.com/drjanduffy/dr-duffy-private-15-min-conversation';

type CalendlyLinkProps = {
  children: ReactNode;
  className?: string;
  /** Optional callback when link is clicked (e.g. close mobile menu) */
  onClick?: () => void;
};

declare global {
  // eslint-disable-next-line ts/consistent-type-definitions -- global augmentation requires interface
  interface Window {
    Calendly?: {
      initPopupWidget: (opts: { url: string }) => void;
    };
  }
}

/**
 * CTA that opens Calendly in a popup when the widget script is ready.
 * Falls through to a normal navigation if the popup API is unavailable
 * (never leaves users with a dead button after preventDefault).
 */
export function CalendlyLink({ children, className, onClick }: CalendlyLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    captureEngagement('cta_calendly_popup', { location: 'calendly_link' });
    onClick?.();

    if (typeof window !== 'undefined' && window.Calendly?.initPopupWidget) {
      e.preventDefault();
      window.Calendly.initPopupWidget({ url: CALENDLY_URL });
    }
    // else: allow default <a href> navigation to Calendly
  };

  return (
    <a
      href={CALENDLY_URL}
      onClick={handleClick}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
