'use client';
import Link from 'next/link';
import type { SectionProps } from '@/lib/sections/types';
import SafeImage from '@/components/ui/SafeImage';

export default function CollectionGrid({ config, data }: SectionProps) {
  const p = config.props || {};
  const title = (p.title as string) || 'Curated Craft Collections';
  const collections = data?.collections || [];

  return (
    <section className="sf-container mn-section">
      <div className="mb-8">
        <span className="mn-overline block mb-1.5" style={{ color: 'var(--mn-tertiary)' }}>
          Seasonal Edits
        </span>
        <h2 className="mn-headline">{title}</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {collections.slice(0, 6).map((c) => (
          <Link
            key={c.id}
            href={`/collections/${c.slug}`}
            className="mn-card overflow-hidden group"
            style={{ borderRadius: '12px' }}
          >
            {c.image && (
              <SafeImage
                src={c.image}
                alt={c.name}
                width={800}
                height={520}
                className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
              />
            )}
            <div className="p-5 space-y-1.5">
              <h3 className="mn-subhead text-xl group-hover:underline">{c.name}</h3>
              {c.description && (
                <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
                  {c.description}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
