/**
 * Divorce process timeline — calm numbered steps, luxury typography.
 */
import { SectionHeader } from '@/components/layouts/SectionHeader';
import { messaging } from '@/lib/messaging';

export function DivorceProcess() {
  const steps = [
    {
      number: 1,
      title: messaging.process.step1,
      description: 'A confidential consultation to understand your situation, goals, and constraints.',
    },
    {
      number: 2,
      title: messaging.process.step2,
      description: 'An accurate valuation so equity and options are grounded in real numbers.',
    },
    {
      number: 3,
      title: messaging.process.step3,
      description: 'Sell, buyout, co-own, or refinance — weighed against your timeline and settlement needs.',
    },
    {
      number: 4,
      title: messaging.process.step4,
      description: 'A customized plan aligned with counsel, lenders, and your move-forward date.',
    },
    {
      number: 5,
      title: messaging.process.step5,
      description: 'Discreet execution with both parties informed and the process kept on track.',
    },
    {
      number: 6,
      title: messaging.process.step6,
      description: 'Closing support and a clean handoff into the next chapter.',
    },
  ];

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Your Step-by-Step Path Forward"
          description="Dr. Jan Duffy guides every stage of the divorce real estate process with discretion and precision."
        />

        <div className="mx-auto max-w-3xl">
          <ol className="relative space-y-0">
            <div className="absolute top-3 bottom-3 left-[1.15rem] hidden w-px bg-line md:block" aria-hidden />
            {steps.map(step => (
              <li
                key={step.number}
                className="process-step relative flex items-start gap-5 py-5 sm:gap-6 sm:py-6"
              >
                <div className="font-display relative z-10 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-brass bg-pearl text-sm font-medium text-ink">
                  {step.number}
                </div>
                <div className="flex-1 pt-0.5">
                  <h3 className="font-display mb-1.5 text-xl font-medium text-ink sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
