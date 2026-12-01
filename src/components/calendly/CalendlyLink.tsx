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

/** Popup is only safe when Calendly CSS is applied to screen (not print-only). */
function isCalendlyPopupSafe(): boolean {
  if (typeof window === 'undefined' || !window.Calendly?.initPopupWidget) {
    return false;
  }
  const links = document.querySelectorAll<HTMLLinkElement>(
    'link[href*="assets.calendly.com/assets/external/widget.css"]',
  );
  if (links.length === 0) {
    return false;
  }
  return [...links].some(link => link.media !== 'print' && link.sheet != null);
}

/**
 * CTA that opens Calendly in a popup when the widget script + screen CSS are ready.
 * Otherwise navigates to Calendly in a new tab — never preventDefault into a
 * dead/invisible overlay that locks body scroll.
 */
export function CalendlyLink({ children, className, onClick }: CalendlyLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    captureEngagement('cta_calendly_popup', { location: 'calendly_link' });
    onClick?.();

    if (isCalendlyPopupSafe()) {
      e.preventDefault();
      window.Calendly!.initPopupWidget({ url: CALENDLY_URL });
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
