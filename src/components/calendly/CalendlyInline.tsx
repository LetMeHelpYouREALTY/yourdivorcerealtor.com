'use client';

import { useEffect, useRef } from 'react';

const CALENDLY_URL = 'https://calendly.com/drjanduffy/dr-duffy-private-15-min-conversation';
const IFRAME_TITLE = 'Schedule a confidential consultation with Dr. Jan Duffy';

type CalendlyGlobal = {
  initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void;
};

function getCalendly(): CalendlyGlobal | undefined {
  if (typeof window === 'undefined') {
    return undefined;
  }
  return (window as unknown as { Calendly?: CalendlyGlobal }).Calendly;
}

function titleCalendlyIframes(root: HTMLElement) {
  root.querySelectorAll('iframe').forEach((frame) => {
    if (!frame.getAttribute('title')) {
      frame.setAttribute('title', IFRAME_TITLE);
    }
  });
}

/**
 * Inline Calendly scheduler embed. Requires CalendlyScripts in root layout.
 *
 * Uses `Calendly.initInlineWidget` so the widget initializes when this component
 * mounts (including after lazy load). Titles Calendly iframes for accessibility.
 */
export function CalendlyInline() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const parentElement = containerRef.current;
    if (!parentElement) {
      return;
    }

    let cancelled = false;
    let timeoutId: number | undefined;
    let attempts = 0;
    const maxAttempts = 150;
    let observer: MutationObserver | undefined;

    const tryInit = () => {
      if (cancelled) {
        return;
      }
      const Calendly = getCalendly();
      if (Calendly?.initInlineWidget) {
        parentElement.innerHTML = '';
        Calendly.initInlineWidget({
          url: CALENDLY_URL,
          parentElement,
        });
        titleCalendlyIframes(parentElement);
        observer = new MutationObserver(() => {
          titleCalendlyIframes(parentElement);
        });
        observer.observe(parentElement, { childList: true, subtree: true });
        return;
      }
      attempts++;
      if (attempts < maxAttempts) {
        timeoutId = window.setTimeout(tryInit, 100);
      }
    };

    tryInit();

    return () => {
      cancelled = true;
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
      observer?.disconnect();
      parentElement.innerHTML = '';
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={IFRAME_TITLE}
      className="min-h-[700px] w-full min-w-[320px]"
      style={{ minWidth: 320, height: 700 }}
    />
  );
}
