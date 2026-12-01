import Link from 'next/link';
import { SectionHeader } from '@/components/layouts/SectionHeader';
import { messaging } from '@/lib/messaging';

export function DivorceOptions() {
  const options = [
    {
      title: 'Sell and Split Proceeds',
      description: messaging.options.sell,
      href: '/selling-home-during-divorce',
    },
    {
      title: 'Buyout Option',
      description: messaging.options.buyout,
      href: '/divorce-buyout-options',
    },
    {
      title: 'Co-Own Temporarily',
      description: messaging.options.coOwn,
      href: '/divorce-settlement-options',
    },
    {
      title: 'Refinance',
      description: messaging.options.refinance,
      href: '/refinancing-after-divorce',
    },
    {
      title: 'Short Sale',
      description: messaging.options.shortSale,
      href: '/divorce-settlement-options',
    },
  ];

  return (
    <section className="bg-white/80 py-20 sm:py-24 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Know Your Options"
          description="Clarity on every path — sell, buy out, refinance, or hold — before you commit."
        />

        <div className="mx-auto max-w-4xl divide-y divide-line border-y border-line">
          {options.map(option => (
            <Link
              key={option.title}
              href={option.href}
              className="group flex flex-col gap-2 py-6 transition-colors hover:bg-pearl/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:px-2"
            >
              <h3 className="font-display text-xl font-medium text-ink group-hover:text-blue-700 sm:text-2xl">
                {option.title}
              </h3>
              <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-right sm:text-base">
                {option.description}
                <span className="mt-1 block text-sm font-medium tracking-wide text-brass-dark">
                  Learn more
                </span>
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
