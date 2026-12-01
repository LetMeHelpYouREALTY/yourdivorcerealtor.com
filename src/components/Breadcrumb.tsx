'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { StructuredData } from '@/components/seo/StructuredData';
import { generateBreadcrumbListSchema, generateWebPageSchema } from '@/lib/schema';
import { routing } from '@/libs/I18nRouting';

const baseUrl = 'https://www.yourdivorcerealtor.com';

/**
 * Breadcrumb navigation + BreadcrumbList / WebPage JSON-LD.
 * Strips locale prefixes so /fr/... crumbs never pollute English canonical graph.
 */
export function Breadcrumb() {
  const pathname = usePathname();
  const rawSegments = pathname?.split('/').filter(Boolean) || [];
  const pathSegments = rawSegments.filter(
    segment => !routing.locales.includes(segment as 'en' | 'fr'),
  );

  if (pathSegments.length === 0) {
    return null;
  }

  const breadcrumbItems = [
    { name: 'Home', url: `${baseUrl}/` },
    ...pathSegments.map((segment, index) => {
      const path = `/${pathSegments.slice(0, index + 1).join('/')}`;
      const name = segment
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      return { name, url: `${baseUrl}${path}` };
    }),
  ];

  const current = breadcrumbItems[breadcrumbItems.length - 1]!;
  const currentPath = current.url.replace(baseUrl, '') || '/';
  const breadcrumbSchema = generateBreadcrumbListSchema(breadcrumbItems);
  const webPageSchema = generateWebPageSchema({
    path: currentPath,
    name: current.name,
  });

  return (
    <>
      <StructuredData data={[breadcrumbSchema, webPageSchema]} />

      <nav
        className="border-b border-line bg-pearl/80 py-3"
        aria-label="Breadcrumb"
      >
        <div className="container mx-auto px-4">
          <ol className="flex flex-wrap items-center space-x-2 gap-y-1 text-sm">
            {breadcrumbItems.map((item, index) => {
              const isLast = index === breadcrumbItems.length - 1;

              return (
                <li key={item.url} className="flex items-center">
                  {index > 0 && (
                    <svg
                      className="mx-2 h-4 w-4 text-ink-muted"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                  {isLast
                    ? (
                        <span className="font-medium text-ink" aria-current="page">
                          {item.name}
                        </span>
                      )
                    : (
                        <Link
                          href={item.url.replace(baseUrl, '') || '/'}
                          className="text-ink-muted transition-colors hover:text-ink"
                          prefetch={true}
                        >
                          {item.name}
                        </Link>
                      )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </>
  );
}
