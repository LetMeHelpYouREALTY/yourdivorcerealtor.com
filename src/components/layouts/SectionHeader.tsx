'use client';

/**
 * Consistent section titles for marketing pages — serif display, brass rule.
 */
type SectionHeaderProps = {
  title: string;
  description?: string;
  /** When false, left-aligned (e.g. rare layouts). Default: centered. */
  centered?: boolean;
  className?: string;
};

export function SectionHeader({
  title,
  description,
  centered = true,
  className = '',
}: SectionHeaderProps) {
  const align = centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl';

  return (
    <div className={`mb-10 sm:mb-12 ${align} ${className}`}>
      <h2 className="font-display text-3xl font-medium tracking-tight text-balance text-ink sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      <div
        className={`mt-4 h-px w-12 bg-brass-dark ${centered ? 'mx-auto' : ''}`}
        aria-hidden
      />
      {description
        ? (
            <p className="mt-4 text-base leading-relaxed font-light text-pretty text-ink-muted sm:mt-5 sm:text-lg">
              {description}
            </p>
          )
        : null}
    </div>
  );
}
