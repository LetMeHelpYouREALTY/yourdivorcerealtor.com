'use client';

import type { RefObject } from 'react';
import { useEffect } from 'react';

/**
 * Titles untitled iframes injected by third-party widgets (Calendly, RealScout)
 * so Lighthouse / PSI "iframe elements do not have a title" passes.
 */
export function useTitleWidgetIframes(
  containerRef: RefObject<HTMLElement | null>,
  title: string,
  enabled = true,
) {
  useEffect(() => {
    if (!enabled) {
      return;
    }
    const root = containerRef.current;
    if (!root) {
      return;
    }

    const apply = () => {
      root.querySelectorAll('iframe').forEach((frame) => {
        if (!frame.getAttribute('title')) {
          frame.setAttribute('title', title);
        }
      });
    };

    apply();
    const observer = new MutationObserver(apply);
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [containerRef, title, enabled]);
}
