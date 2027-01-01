import Link from 'next/link';

/** High-intent guides surfaced on homepage for internal link equity (GSC top URLs). */
const guides = [
  {
    href: '/can-i-sell-my-house-during-divorce',
    label: 'Can I sell my house during divorce in Nevada?',
  },
  {
    href: '/how-to-sell-house-during-divorce',
    label: 'How to sell a house during divorce — step by step',
  },
  {
    href: '/divorce-home-valuation',
    label: 'Divorce appraisal & home valuation in Las Vegas',
  },
  {
    href: '/community-property-divorce-house',
    label: 'Community property and your marital home',
  },
  {
    href: '/certified-divorce-real-estate-expert',
    label: 'Certified divorce real estate specialist (CDRE)',
  },
] as const;

export function DivorceContentPathway() {
  return (
    <section className="bg-pearl py-14 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-brass-dark uppercase">
            Divorce real estate guides
          </p>
          <h2 className="font-display mt-3 text-2xl font-medium tracking-tight text-ink sm:text-3xl">
            Answers for Las Vegas homeowners dividing property
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">
            Direct guides on selling, valuing, and splitting equity during divorce — each page includes a clear next step to call or schedule.
          </p>
        </div>
        <ul className="mx-auto mt-8 grid max-w-4xl gap-3 sm:grid-cols-2">
          {guides.map(item => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex h-full items-center justify-between gap-3 border border-line bg-white px-5 py-4 transition-colors hover:border-brass/50 hover:bg-pearl/30"
              >
                <span className="text-left text-sm font-medium text-ink sm:text-base">
                  {item.label}
                </span>
                <span
                  className="text-brass transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
