import type { Testimonial } from '@/types';
import { Suspense } from 'react';
import { SectionHeader } from '@/components/layouts/SectionHeader';
import { GoogleReviewsCta } from '@/components/seo/GoogleReviewsCta';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah M.',
    text: 'Dr. Jan Duffy made selling our home during divorce far calmer than I expected. She stayed neutral, kept both of us informed, and we closed at a strong price.',
  },
  {
    id: '2',
    name: 'Michael R.',
    text: 'I needed to buy out my former spouse and keep the house. Dr. Jan coordinated the valuation, refinance path, and paperwork with precision — no drama, just results.',
  },
  {
    id: '3',
    name: 'Jennifer L.',
    text: 'We needed a discreet sale so both households could move on. Dr. Jan understood the stakes, protected the timeline, and got the home sold without unnecessary conflict.',
  },
];

/**
 * Testimonials — editorial quotes, no card chrome.
 * No Review/AggregateRating schema: Google disallows self-serving review markup.
 */
function TestimonialQuote({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure
      className="border-t border-line pt-6"
      style={{
        viewTransitionName: `testimonial-${testimonial.id}`,
      }}
    >
      <blockquote className="font-display text-lg leading-relaxed font-normal text-pretty text-ink sm:text-xl">
        &ldquo;
        {testimonial.text}
        &rdquo;
      </blockquote>
      <figcaption className="mt-4 text-sm tracking-[0.14em] text-ink-muted uppercase">
        {testimonial.name}
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section className="bg-white/80 py-20 sm:py-24 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="What Clients Say"
          description="Homeowners who worked with Dr. Jan Duffy through divorce transitions in Las Vegas."
        />

        <Suspense
          fallback={(
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              {[1, 2, 3].map(i => (
                <div
                  key={i}
                  className="h-40 animate-pulse rounded-sm bg-line"
                />
              ))}
            </div>
          )}
        >
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            {testimonials.map(testimonial => (
              <TestimonialQuote
                key={testimonial.id}
                testimonial={testimonial}
              />
            ))}
          </div>
        </Suspense>
        <div className="mx-auto mt-12 max-w-3xl text-center">
          <GoogleReviewsCta className="text-base text-ink" />
        </div>
      </div>
    </section>
  );
}
