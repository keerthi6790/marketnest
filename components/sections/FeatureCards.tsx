'use client';
import { HeartHandshake, MapPin, PackageCheck, Sprout } from 'lucide-react';
import type { SectionProps } from '@/lib/sections/types';

export default function FeatureCards({ config }: SectionProps) {
  const p = config.props || {};
  const items = (p.items as Array<{ title: string; desc: string }>) || [
    { title: 'Fair Maker Earnings', desc: 'Over 85% goes straight to the studio' },
    { title: 'Natural Materials', desc: 'Clay, wild dyes, salvaged timber, beeswax' },
    { title: 'Origin Transparency', desc: 'Every listing shows exact studio town' },
    { title: 'Plastic-Free Packing', desc: 'Cushioned in kraft paper & wool' },
  ];
  const icons = [HeartHandshake, Sprout, MapPin, PackageCheck];

  return (
    <section className="sf-container py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, idx) => {
          const Icon = icons[idx % icons.length];
          return (
            <div key={idx} className="mn-card p-5 flex items-start gap-4">
              <div
                className="p-2.5 rounded-[4px] border shrink-0"
                style={{
                  backgroundColor: 'var(--mn-tertiary-bg)',
                  borderColor: 'var(--mn-tertiary-border)',
                  color: 'var(--mn-tertiary)',
                }}
              >
                <Icon size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-sm" style={{ fontFamily: 'var(--sf-heading-font)' }}>
                  {item.title}
                </h4>
                <p className="mn-body-sm mt-0.5" style={{ color: 'var(--mn-ink-secondary)' }}>
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
