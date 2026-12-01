'use client';

import Script from 'next/script';

/**
 * Loads Calendly widget script + CSS for popup/inline CTAs.
 * Intentionally does NOT init the floating badge widget — that badge injects a
 * large fixed iframe that commonly intercepts clicks across the whole page.
 */
export function CalendlyScripts() {
  return (
    <>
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
        id="calendly-widget"
      />
    </>
  );
}
