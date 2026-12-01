import type { LayoutProps } from '@/types';
import { setRequestLocale } from 'next-intl/server';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/layouts/Footer';
import { Header } from '@/components/layouts/Header';
import { MarketingPageSchema } from '@/components/seo/MarketingPageSchema';

export default async function Layout(props: LayoutProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return (
    <>
      {/* GBP LocalBusiness + RealEstateAgent on every marketing URL for GSC / local SEO */}
      <MarketingPageSchema />
      <Header />
      <Breadcrumb />
      <main className="min-h-screen">{props.children}</main>
      <Footer />
    </>
  );
}
