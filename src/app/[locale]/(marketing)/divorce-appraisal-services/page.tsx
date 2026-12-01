import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { DivorcePageTemplate } from '@/components/divorce/DivorcePageTemplate';
import { StructuredData } from '@/components/seo/StructuredData';
import { generateLocaleAlternates } from '@/lib/metadata';
import {
  generateServiceSchema,

} from '@/lib/schema';

type IAppraisalProps = {
  params: Promise<{ locale: string }>;
};

const path = '/divorce-appraisal-services';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params;
  const { canonical, languages } = generateLocaleAlternates(path, locale);
  return {
    title: 'Divorce Appraisal Services Las Vegas | Dr. Jan Duffy',
    description: 'Professional divorce appraisal services in Las Vegas. Accurate property valuations for property division and court proceedings.',
    keywords: 'divorce appraisal, property appraisal divorce, las vegas divorce appraisal',
    alternates: { canonical, languages },
  };
}

export default async function AppraisalServices(props: IAppraisalProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const currentPath = '/divorce-appraisal-services';
  const serviceSchema = generateServiceSchema(
    'Divorce Appraisal Services',
    'Professional divorce appraisal services in Las Vegas. Accurate property valuations for property division and court proceedings.',
    ['Las Vegas', 'Henderson', 'Summerlin', 'North Las Vegas'],
  );

  return (
    <>
      <StructuredData data={[serviceSchema]} />
      <DivorcePageTemplate
        h1="Divorce Appraisal Services Las Vegas"
        heroSubhead="Accurate Valuations for Property Division"
        showHomeValue
        currentPath={currentPath}
      >
        <div className="prose prose-lg mx-auto max-w-4xl">
          <h2>Professional Divorce Appraisal Services</h2>
          <p>
            Accurate property appraisals are essential for property division during divorce. Dr. Jan Duffy provides comprehensive appraisal services specifically designed for divorce situations, ensuring you have accurate, defensible valuations that support property division negotiations and court proceedings.
          </p>

          <h3>Why Professional Appraisals Matter</h3>
          <p>
            Professional appraisals provide credible, defensible valuations that support property division negotiations and court proceedings. Dr. Jan Duffy's appraisals are thorough, well-documented, and court-ready.
          </p>

          <h2>Appraisal Process</h2>
          <p>
            Dr. Jan Duffy's appraisal process is comprehensive and designed to provide accurate, defensible valuations. She uses multiple methods and considers all relevant factors to ensure accuracy.
          </p>

          <h2>Get Appraisal Services Today</h2>
          <p>
            Accurate appraisals are essential for fair property division. Schedule a consultation with Dr. Jan Duffy today and get the professional appraisal services you need for your divorce case.
          </p>
        </div>
      </DivorcePageTemplate>
    </>
  );
}
