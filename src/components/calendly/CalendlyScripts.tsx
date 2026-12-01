'use client';

import Script from 'next/script';

const CALENDLY_URL = 'https://calendly.com/drjanduffy/dr-duffy-private-15-min-conversation';
const BADGE_IFRAME_TITLE = 'Schedule a consultation with Dr. Jan Duffy';

function titleUntitledCalendlyIframes() {
  document.querySelectorAll('iframe[src*="calendly.com"]').forEach((frame) => {
    if (!frame.getAttribute('title')) {
      frame.setAttribute('title', BADGE_IFRAME_TITLE);
    }
  });
}

function initBadge() {
  const w = typeof window !== 'undefined' ? window as unknown as { Calendly?: { initBadgeWidget: (opts: unknown) => void } } : null;
  if (w?.Calendly) {
    w.Calendly.initBadgeWidget({
      url: CALENDLY_URL,
      text: 'Schedule Now',
      color: '#b08d57',
      textColor: '#1b2a3d',
      branding: false,
    });
    // Badge injects an iframe asynchronously — title it for a11y (PSI iframe title audit).
    titleUntitledCalendlyIframes();
    window.setTimeout(titleUntitledCalendlyIframes, 500);
    window.setTimeout(titleUntitledCalendlyIframes, 2000);
  }
}

/** Defer badge paint until idle so main-thread work during LCP/TBT stays lower on mobile. */
function scheduleInitBadge() {
  const run = () => initBadge();
  if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
    window.requestIdleCallback(run, { timeout: 8000 });
  } else {
    setTimeout(run, 2000);
  }
}

/**
 * Loads Calendly widget script and CSS, and initializes the floating badge widget site-wide.
 * Include once in root layout.
 */
export function CalendlyScripts() {
  return (
    <>
      {/* Non-blocking: media=print defers render-blocking; onLoad switches to all media */}
      <link
        rel="stylesheet"
        href="https://assets.calendly.com/assets/external/widget.css"
        media="print"
        onLoad={(e) => {
          const el = e.currentTarget as HTMLLinkElement;
          if (el) {
            el.media = 'all';
          }
        }}
      />
      <noscript>
        <link rel="stylesheet" href="https://assets.calendly.com/assets/external/widget.css" />
      </noscript>
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
        onLoad={scheduleInitBadge}
        id="calendly-widget"
      />
    </>
  );
}
