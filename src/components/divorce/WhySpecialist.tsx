import { SectionHeader } from '@/components/layouts/SectionHeader';
import { messaging } from '@/lib/messaging';

export function WhySpecialist() {
  const differentiators = [
    {
      title: 'Neutrality',
      description: messaging.serviceDifferentiators.neutrality,
    },
    {
      title: 'Divorce Listing Process',
      description: messaging.serviceDifferentiators.divorceProcess,
    },
    {
      title: 'Communication System',
      description: messaging.serviceDifferentiators.communication,
    },
    {
      title: 'Timeline Transparency',
      description: messaging.serviceDifferentiators.timeline,
    },
    {
      title: 'Sale Sabotage Escalation',
      description: messaging.serviceDifferentiators.escalation,
    },
    {
      title: 'Court Appointed',
      description: messaging.serviceDifferentiators.courtAppointed,
    },
  ];

  return (
    <section className="border-y border-line bg-white/70 py-20 sm:py-24 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={messaging.headlines.notUsual}
          description="The real estate portion of your case deserves the same specialist care as every other piece of it."
        />

        <blockquote className="mx-auto mb-12 max-w-2xl border-l-2 border-brass-dark pl-6 text-left text-base leading-relaxed font-light text-ink sm:mb-14 sm:text-lg">
          {messaging.warningMessage}
        </blockquote>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {differentiators.map(item => (
            <div key={item.title}>
              <h3 className="font-display mb-2 text-xl font-medium text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-pretty text-ink-muted sm:text-base">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
