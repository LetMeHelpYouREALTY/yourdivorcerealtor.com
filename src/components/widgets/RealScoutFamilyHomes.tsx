'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { CalendlyLink } from '@/components/calendly/CalendlyLink';
import { SectionHeader } from '@/components/layouts/SectionHeader';
import { useRealScoutScriptReady } from '@/hooks/useRealScoutScriptReady';
import { useTitleWidgetIframes } from '@/hooks/useTitleWidgetIframes';

/**
 * RealScout Single Family Home Listings Widget
 * Optimized with lazy loading and error handling
 */
function RealScoutFamilyHomesWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const scriptReady = useRealScoutScriptReady(isVisible);
  useTitleWidgetIframes(
    containerRef,
    'Las Vegas single-family home listings from RealScout',
    isVisible && scriptReady,
  );
  // Error state reserved for future widget load error detection
  const hasError = false;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }, // Start loading earlier for listings
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  if (hasError) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-8 text-center">
        <p className="mb-4 text-red-800">
          Unable to load property listings. Please
          {' '}
          <CalendlyLink className="font-semibold underline">
            schedule a call
          </CalendlyLink>
          {' '}
          to view available family homes.
        </p>
      </div>
    );
  }

  if (!isVisible || !scriptReady) {
    return (
      <div
        ref={containerRef}
        className="space-y-4"
        role="status"
        aria-live="polite"
      >
        <span className="sr-only">Loading family home listings</span>
        {[1, 2, 3].map(i => (
          <div
            key={i}
            className="h-64 animate-pulse rounded-lg bg-gray-200"
          />
        ))}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Las Vegas single-family home listings"
    >
      {/* @ts-expect-error - Custom element from RealScout */}
      <realscout-office-listings
        agent-encoded-id="QWdlbnQtMjI1MDUw"
        sort-order="NEWEST"
        listing-status="For Sale"
        property-types=",SFR"
        price-min="400000"
        price-max="1100000"
      />
    </div>
  );
}

type RealScoutFamilyHomesProps = {
  title?: string;
  description?: string;
  /** Anchor id for in-page jumps from CTAs. */
  sectionId?: string;
};

export function RealScoutFamilyHomes({
  title = 'Single-Family Homes for Sale',
  description = 'Browse Las Vegas single-family listings by price, square footage, and lot size—useful for divorce buyers and sellers comparing the market.',
  sectionId,
}: RealScoutFamilyHomesProps) {
  return (
    <section id={sectionId} className="scroll-mt-24 bg-gray-50 py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={title}
          description={description}
        />
        <Suspense
          fallback={(
            <div className="space-y-4" role="status" aria-live="polite">
              <span className="sr-only">Loading family home listings</span>
              {[1, 2, 3].map(i => (
                <div
                  key={i}
                  className="h-64 animate-pulse rounded-lg bg-gray-200"
                />
              ))}
            </div>
          )}
        >
          <RealScoutFamilyHomesWidget />
        </Suspense>
      </div>
    </section>
  );
}
