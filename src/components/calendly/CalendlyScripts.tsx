'use client';

import Script from 'next/script';
import { useEffect } from 'react';

const CALENDLY_CSS_HREF = 'https://assets.calendly.com/assets/external/widget.css';

function ensureCalendlyCssForScreen() {
  const existing = document.querySelectorAll<HTMLLinkElement>(
    `link[href*="assets.calendly.com/assets/external/widget.css"]`,
  );
  if (existing.length > 0) {
    existing.forEach((link) => {
      link.media = 'all';
    });
    return;
  }

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = CALENDLY_CSS_HREF;
  link.media = 'all';
  document.head.appendChild(link);
}

/** Tear down a Calendly overlay that left the page scroll-locked with no visible UI. */
function clearStuckCalendlyOverlay() {
  const overlay = document.querySelector<HTMLElement>('.calendly-overlay');
  if (!overlay) {
    if (document.body.style.overflow === 'hidden') {
      document.body.style.removeProperty('overflow');
    }
    return;
  }

  const popup = overlay.querySelector<HTMLElement>('.calendly-popup-content, .calendly-popup');
  const rect = popup?.getBoundingClientRect();
  const invisible = !popup || !rect || rect.width < 40 || rect.height < 40;

  if (invisible) {
    overlay.remove();
    document.body.style.removeProperty('overflow');
  }
}

/**
 * Loads Calendly widget script + CSS for popup/inline CTAs.
 * Intentionally does NOT init the floating badge widget — that badge injects a
 * large fixed iframe that intercepts clicks on mobile.
 *
 * CSS is forced to media=all in useEffect. The old media="print" + onLoad swap
 * often never flips under React/Next, leaving popups invisible and body
 * overflow:hidden (page feels frozen).
 */
export function CalendlyScripts() {
  useEffect(() => {
    ensureCalendlyCssForScreen();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        clearStuckCalendlyOverlay();
      }
    };

    // Catch stuck overlays shortly after any Calendly open attempt
    const intervalId = window.setInterval(clearStuckCalendlyOverlay, 2000);

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <Script
      src="https://assets.calendly.com/assets/external/widget.js"
      strategy="lazyOnload"
      id="calendly-widget"
      onLoad={ensureCalendlyCssForScreen}
    />
  );
}
