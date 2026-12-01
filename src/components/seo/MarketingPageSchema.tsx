import { StructuredData } from '@/components/seo/StructuredData';
import {
  generateLocalBusinessSchema,
  generateOrganizationSchema,
  generateRealEstateAgentSchema,
  generateWebPageSchema,
  generateWebSiteSchema,
} from '@/lib/schema';

type MarketingPageSchemaProps = {
  /** Canonical path for this page, e.g. `/about` or `/`. */
  path?: string;
  /** Page title used in WebPage schema (usually matches visible H1 / meta title). */
  name?: string;
  description?: string;
  /** When true, also emit WebSite + Organization (homepage). */
  includeSiteGraph?: boolean;
  /** Extra page-specific schemas (Article, FAQ, Service, etc.). */
  extra?: object | object[];
};

/**
 * GBP-aligned LocalBusiness + RealEstateAgent on every marketing page.
 * Optional WebPage (AEO speakable) when path + name are provided.
 * Footer keeps visible NAP only — JSON-LD lives here to avoid duplicates.
 */
export function MarketingPageSchema({
  path,
  name,
  description,
  includeSiteGraph = false,
  extra,
}: MarketingPageSchemaProps) {
  const schemas: object[] = [
    generateLocalBusinessSchema(),
    generateRealEstateAgentSchema(),
  ];

  if (includeSiteGraph) {
    schemas.unshift(generateWebSiteSchema(), generateOrganizationSchema());
  }

  if (path && name) {
    schemas.push(
      generateWebPageSchema({
        path,
        name,
        description,
      }),
    );
  }

  if (extra) {
    schemas.push(...(Array.isArray(extra) ? extra : [extra]));
  }

  return <StructuredData data={schemas} />;
}
