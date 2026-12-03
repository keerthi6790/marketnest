'use client';
import type { SectionProps } from '@/lib/sections/types';

export default function BrandStrip({ config }: SectionProps) {
  const p = config.props || {};
  const brands = (p.brands as string[]) || [
    'Clay & Hearth Studio',
    'Taller Tierra',
    'Cedar & Chisel',
    'Kurotani Paper',
    'Wildflower Apothecary',
  ];

  return (
    <div className="py-8 border-y" style={{ backgroundColor: 'var(--mn-surface-warm)', borderColor: 'var(--mn-border)' }}>
      <div className="sf-container flex flex-wrap items-center justify-around gap-6">
        {brands.map((brand, i) => (
          <span
            key={i}
            className="text-base font-semibold tracking-wide"
            style={{ color: 'var(--mn-ink-secondary)', fontFamily: 'var(--sf-heading-font)' }}
          >
            {brand}
          </span>
        ))}
      </div>
    </div>
  );
}
