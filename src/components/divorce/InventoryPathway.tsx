import Link from 'next/link';

const pathways = [
  {
    href: '/divorce-las-vegas-homes-for-sale',
    label: 'Las Vegas homes for sale during divorce',
  },
  {
    href: '/divorce-summerlin-homes-for-sale',
    label: 'Summerlin homes for sale during divorce',
  },
  {
    href: '/divorce-henderson-homes-for-sale',
    label: 'Henderson homes for sale during divorce',
  },
  {
    href: '/divorce-las-vegas-homes-sold',
    label: 'Sold comps for equity talks',
  },
] as const;

/**
 * Luxury homepage strip that routes high-intent visitors into inventory pages.
 */
export function InventoryPathway() {
  return (
    <section className="border-y border-line/70 bg-white/70 py-14 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-brass-dark uppercase">
            Live inventory
          </p>
          <h2 className="font-display mt-3 text-2xl font-medium tracking-tight text-ink sm:text-3xl">
            Browse homes while the settlement takes shape
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">
            MLS-powered search with discreet Call and Schedule CTAs—priced by square footage and timing, not lifestyle labels.
          </p>
        </div>
        <ul className="mx-auto mt-8 grid max-w-4xl gap-3 sm:grid-cols-2">
          {pathways.map(item => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex h-full items-center justify-between gap-3 border border-line bg-pearl/50 px-5 py-4 transition-colors hover:border-brass/50 hover:bg-white"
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
