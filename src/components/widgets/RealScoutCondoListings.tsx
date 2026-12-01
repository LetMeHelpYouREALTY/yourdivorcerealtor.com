'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { CalendlyLink } from '@/components/calendly/CalendlyLink';
import { SectionHeader } from '@/components/layouts/SectionHeader';
import { useRealScoutScriptReady } from '@/hooks/useRealScoutScriptReady';
import { useTitleWidgetIframes } from '@/hooks/useTitleWidgetIframes';

/**
 * RealScout Condo/Townhome Listings Widget
 * Optimized with lazy loading and error handling
 */
function RealScoutListingsWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const scriptReady = useRealScoutScriptReady(isVisible);
  useTitleWidgetIframes(
    containerRef,
    'Las Vegas condo and townhome listings from RealScout',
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
          to view available properties.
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
        <span className="sr-only">Loading property listings</span>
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
      aria-label="Las Vegas condo and townhome listings"
    >
      {/* @ts-expect-error - Custom element from RealScout */}
      <realscout-office-listings
        agent-encoded-id="QWdlbnQtMjI1MDUw"
        sort-order="NEWEST"
        listing-status="For Sale"
        property-types=",TC"
        price-min="400000"
        price-max="1100000"
      />
    </div>
  );
}

type RealScoutCondoListingsProps = {
  title?: string;
  description?: string;
  sectionId?: string;
};

export function RealScoutCondoListings({
  title = 'Condos & Townhomes for Sale',
  description = 'Browse Las Vegas condos and townhomes by price and square footage—often a fit after a marital home sale when maintenance load needs to drop.',
  sectionId,
}: RealScoutCondoListingsProps) {
  return (
    <section id={sectionId} className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={title}
          description={description}
        />
        <Suspense
          fallback={(
            <div className="space-y-4" role="status" aria-live="polite">
              <span className="sr-only">Loading property listings</span>
              {[1, 2, 3].map(i => (
                <div
                  key={i}
                  className="h-64 animate-pulse rounded-lg bg-gray-200"
                />
              ))}
            </div>
          )}
        >
          <RealScoutListingsWidget />
        </Suspense>
      </div>
    </section>
  );
}
