import Image from 'next/image';
import Link from 'next/link';
import { EngagementPhoneLink } from '@/components/analytics/EngagementPhoneLink';
import { CalendlyLink } from '@/components/calendly/CalendlyLink';
import { messaging } from '@/lib/messaging';
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL } from '@/lib/site-contact';

/**
 * Full-bleed luxury hero: brand first, one headline, one supporting line,
 * one CTA group, one dominant estate image. No cards or overlay chips.
 */
export function DivorceHero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden text-white">
      <Image
        src="/images/hero/luxury-divorce-hero.jpg"
        alt="Luxury Las Vegas desert estate at golden hour"
        fill
        priority
        fetchPriority="high"
        decoding="async"
        quality={80}
        className="hero-ken-burns pointer-events-none object-cover object-[center_40%]"
        sizes="100vw"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-ink/78 via-ink/40 to-ink/15"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-ink/55 via-transparent to-ink/20"
        aria-hidden
      />

      <div className="relative z-10 flex min-h-[100svh] items-end pt-28 pb-16 sm:items-center sm:pt-32 sm:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="hero-eyebrow mb-5 text-xs font-medium tracking-[0.22em] text-brass uppercase sm:text-sm">
              Dr. Jan Duffy
            </p>
            <div className="hero-brass-rule mb-6 h-px w-16 bg-brass" aria-hidden />
            <h1 className="font-display text-4xl leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl">
              Luxury Real Estate for Divorce Transitions
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed font-light text-white/85 sm:text-lg md:text-xl">
              Confidential guidance for high-value Las Vegas homes when the next chapter depends on the house.
            </p>

            <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">
              <CalendlyLink
                className="inline-flex items-center justify-center rounded-sm bg-brass px-7 py-3.5 text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-amber-300 focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-ink focus:outline-none sm:px-8 sm:py-4 sm:text-base"
              >
                {messaging.ctas.primary}
              </CalendlyLink>
              <Link
                href="#home-value"
                className="inline-flex items-center justify-center rounded-sm border border-white/50 bg-transparent px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-colors hover:border-white hover:bg-white/10 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-ink focus:outline-none sm:px-8 sm:py-4 sm:text-base"
              >
                {messaging.ctas.valuation}
              </Link>
              <EngagementPhoneLink
                href={SITE_PHONE_TEL}
                location="divorce_hero_call"
                className="inline-flex items-center justify-center rounded-sm border border-brass/60 bg-ink/40 px-7 py-3.5 text-sm font-medium tracking-wide text-white backdrop-blur-sm transition-colors hover:border-brass hover:bg-ink/60 focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-ink focus:outline-none sm:px-8 sm:py-4 sm:text-base"
              >
                Call
                {' '}
                {SITE_PHONE_DISPLAY}
              </EngagementPhoneLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
