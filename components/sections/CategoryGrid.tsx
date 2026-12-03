'use client';
import Link from 'next/link';
import type { SectionProps } from '@/lib/sections/types';
import SafeImage from '@/components/ui/SafeImage';

export default function CategoryGrid({ config, data }: SectionProps) {
  const p = config.props || {};
  const title = (p.title as string) || 'Explore by Craft';
  const categories = data?.categories || [];

  return (
    <section className="mn-section border-y" style={{ backgroundColor: 'var(--mn-surface)', borderColor: 'var(--mn-border)' }}>
      <div className="sf-container">
        <div className="mb-8">
          <span className="mn-overline block mb-1.5" style={{ color: 'var(--mn-tertiary)' }}>
            Workshops & Disciplines
          </span>
          <h2 className="mn-headline">{title}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.slice(0, 8).map((cat) => (
            <Link key={cat.id} href={`/categories/${cat.slug}`} className="mn-card overflow-hidden group">
              {cat.image && (
                <SafeImage
                  src={cat.image}
                  alt={cat.name}
                  width={700}
                  height={500}
                  className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
                />
              )}
              <div className="p-5">
                <h3 className="font-semibold text-lg group-hover:underline" style={{ fontFamily: 'var(--sf-heading-font)' }}>
                  {cat.name}
                </h3>
                {cat.description && (
                  <p className="mn-body-sm mt-1 line-clamp-2" style={{ color: 'var(--mn-ink-secondary)' }}>
                    {cat.description}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
