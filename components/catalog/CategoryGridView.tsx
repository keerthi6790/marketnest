'use client';
import Link from 'next/link';
import { Sprout } from 'lucide-react';
import type { ThemeConfig, Category } from '@/lib/api/types';
import SafeImage from '@/components/ui/SafeImage';
import { ArrowRight } from 'lucide-react';

interface Props {
  theme: ThemeConfig;
  categories: Category[];
}

export default function CategoryGridView({ categories }: Props) {
  if (categories.length === 0) {
    return (
      <div className="sf-container py-20 text-center max-w-md mx-auto">
        <div className="mn-card-elevated p-10 space-y-2">
          <Sprout size={32} className="mx-auto" style={{ color: 'var(--mn-tertiary)' }} />
          <h2 className="mn-subhead">No craft categories yet</h2>
          <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
            Categories created in the CMS will appear here automatically.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="border-b" style={{ borderColor: 'var(--mn-border)', backgroundColor: 'var(--mn-surface-warm)' }}>
        <div className="sf-container py-12 space-y-3">
          <span className="mn-tag-forest">
            <Sprout size={12} /> Craft Disciplines
          </span>
          <h1 className="mn-headline">Browse by Craft & Material</h1>
          <p className="mn-body max-w-2xl" style={{ color: 'var(--mn-ink-secondary)' }}>
            From wood-fired stoneware to botanical indigo textiles and salvaged Pacific Northwest walnut.
          </p>
        </div>
      </section>

      <div className="sf-container py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/categories/${cat.slug}`} className="mn-card overflow-hidden group flex flex-col">
              {cat.image && (
                <div style={{ backgroundColor: 'var(--mn-surface-warm)' }}>
                  <SafeImage
                    src={cat.image}
                    alt={cat.name}
                    width={800}
                    height={560}
                    className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              )}
              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="mn-subhead text-xl group-hover:underline">{cat.name}</h2>
                  {cat.description && (
                    <p className="mn-body-sm mt-1.5" style={{ color: 'var(--mn-ink-secondary)' }}>
                      {cat.description}
                    </p>
                  )}
                </div>
                {cat.productCount !== undefined && (
                  <span className="mn-caption pt-2 inline-flex items-center gap-1.5" style={{ color: 'var(--mn-tertiary)' }}>
                    <span>{cat.productCount} handmade pieces</span>
                    <ArrowRight size={13} />
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
