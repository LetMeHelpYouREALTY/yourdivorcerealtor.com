import Image from 'next/image';
import { CalendlyLink } from '@/components/calendly/CalendlyLink';
import { messaging } from '@/lib/messaging';

export function PainPoints() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        <Image
          src="/images/hero/luxury-confidential-consult.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/82" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-medium tracking-tight text-balance text-white sm:text-4xl md:text-[2.75rem]">
            Questions Keeping You Up at Night?
          </h2>
          <div className="mx-auto mt-4 h-px w-12 bg-brass" aria-hidden />
          <p className="mt-4 text-base leading-relaxed font-light text-white/75 sm:text-lg">
            These are the decisions divorcing homeowners ask first — before listing, buyouts, or relocation.
          </p>
        </div>

        <ul className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {messaging.painPoints.map(point => (
            <li
              key={point}
              className="border-b border-white/15 px-1 py-4 text-center text-lg font-light text-white sm:text-left sm:text-xl"
            >
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <p className="mb-6 text-sm tracking-wide text-brass uppercase sm:text-base">
            {messaging.ctas.urgency}
          </p>
          <CalendlyLink
            className="inline-flex items-center justify-center rounded-sm bg-brass px-8 py-4 text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-amber-300 focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-ink focus:outline-none sm:text-base"
          >
            {messaging.ctas.primary}
          </CalendlyLink>
        </div>
      </div>
    </section>
  );
}
