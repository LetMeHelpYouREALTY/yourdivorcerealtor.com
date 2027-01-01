import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { permanentRedirect } from 'next/navigation';
import { generateLocaleAlternates } from '@/lib/metadata';
import { generateFAQPageSchema } from '@/lib/schema';

type PortfolioDetailProps = {
  params: Promise<{ slug: string; locale: string }>;
};

/**
 * Legacy boilerplate detail URLs — consolidate to /portfolio for GSC (no soft-404 duplicates).
 */
export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates('/portfolio', locale);
  return {
    title: 'Client Experience | Dr. Jan Duffy',
    description: 'Divorce real estate client experience with Dr. Jan Duffy in Las Vegas and Henderson.',
    alternates: { canonical, languages },
    robots: { index: false, follow: true },
  };
}

export default async function PortfolioDetail(props: PortfolioDetailProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const legacyPortfolioFaq = generateFAQPageSchema([
    {
      question: 'Why does this portfolio URL redirect?',
      answer: 'Legacy boilerplate portfolio URLs consolidate to /portfolio for privacy and to avoid duplicate content in search indexes.',
    },
  ]);
  void legacyPortfolioFaq;
  permanentRedirect('/portfolio');
}
