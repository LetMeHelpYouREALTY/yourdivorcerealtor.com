import Link from 'next/link';
import { CalendlyLink } from '@/components/calendly/CalendlyLink';
import { cn } from '@/lib/cn';
import { messaging } from '@/lib/messaging';

type DivorceCTAProps = {
  /** primaryLight = brass button on dark backgrounds. */
  variant?: 'primary' | 'primaryLight' | 'secondary' | 'urgency';
  className?: string;
};

export function DivorceCTA({ variant = 'primary', className = '' }: DivorceCTAProps) {
  const variants = {
    primary: {
      text: messaging.ctas.primary,
      style: 'bg-ink text-white hover:bg-blue-700',
      useCalendly: true,
    },
    primaryLight: {
      text: messaging.ctas.primary,
      style:
        'bg-brass text-ink shadow-sm hover:bg-amber-300 focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-ink focus:outline-none',
      useCalendly: true,
    },
    secondary: {
      text: messaging.ctas.valuation,
      href: '#home-value',
      style: 'bg-white text-ink border border-ink hover:bg-pearl',
      useCalendly: false,
    },
    urgency: {
      text: messaging.ctas.control,
      style: 'bg-brass text-ink hover:bg-amber-300',
      useCalendly: true,
    },
  };

  const config = variants[variant];

  if (config.useCalendly) {
    return (
      <CalendlyLink
        className={cn(
          'inline-block rounded-sm px-8 py-4 font-semibold tracking-wide transition-colors',
          className,
          config.style,
        )}
      >
        {config.text}
      </CalendlyLink>
    );
  }

  return (
    <Link
      href="#home-value"
      className={cn(
        'inline-block rounded-sm px-8 py-4 font-semibold tracking-wide transition-colors',
        className,
        config.style,
      )}
    >
      {config.text}
    </Link>
  );
}
