import Image from 'next/image';
import { SectionHeader } from '@/components/layouts/SectionHeader';
import { messaging } from '@/lib/messaging';

export function FourPillars() {
  const pillars = [
    messaging.fourPillars.finances,
    messaging.fourPillars.emotions,
    messaging.fourPillars.children,
    messaging.fourPillars.closure,
  ];

  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden>
        <Image
          src="/images/hero/luxury-fresh-start-interior.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={messaging.headlines.control}
          description={messaging.headlines.houseKey}
        />

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {pillars.map((pillar, index) => (
            <div key={pillar.title} className="text-center lg:text-left">
              <p className="font-display mb-3 text-sm tracking-[0.2em] text-brass-dark uppercase">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="font-display mb-3 text-2xl font-medium text-ink">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-pretty text-ink-muted sm:text-base">
                {pillar.message}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
