import type { ReactNode } from 'react';

type ExtractableAnswerBlockProps = {
  heading: string;
  children: ReactNode;
};

/** Visible Q→A block for featured snippets / AI extractors (above article prose). */
export function ExtractableAnswerBlock({ heading, children }: ExtractableAnswerBlockProps) {
  return (
    <aside className="not-prose mb-10 rounded-sm border border-brass/50 bg-white p-6 shadow-sm ring-1 ring-line/50">
      <h2 className="font-display text-xl font-medium tracking-tight text-ink sm:text-2xl">
        {heading}
      </h2>
      <div className="mt-3 text-base leading-relaxed text-pretty text-ink/90">
        {children}
      </div>
    </aside>
  );
}
