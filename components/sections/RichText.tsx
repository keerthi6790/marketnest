'use client';
import type { SectionProps } from '@/lib/sections/types';

export default function RichText({ config }: SectionProps) {
  const p = config.props || {};
  const heading = p.heading as string | undefined;
  const content = (p.content as string) || 'Crafted thoughtfully in small studio runs.';

  return (
    <section className="sf-container py-14 max-w-3xl">
      {heading && <h2 className="mn-headline mb-4">{heading}</h2>}
      <div
        className="mn-body space-y-4"
        style={{ color: 'var(--mn-ink-secondary)' }}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </section>
  );
}
