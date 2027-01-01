import { SITE_GBP_MAPS_URL } from '@/lib/site-contact';

type GoogleReviewsCtaProps = {
  className?: string;
};

/**
 * Visible path to Google Business Profile reviews — satisfies AEO #7 without self-serving Review schema.
 */
export function GoogleReviewsCta({ className = '' }: GoogleReviewsCtaProps) {
  return (
    <p className={className}>
      <a
        href={SITE_GBP_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-blue-700 underline hover:text-blue-900"
      >
        View Google reviews for Dr. Jan Duffy
      </a>
      <span className="text-gray-600">
        {' '}
        (opens Google Maps / Business Profile)
      </span>
    </p>
  );
}
