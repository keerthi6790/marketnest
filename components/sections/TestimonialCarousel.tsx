'use client';
import { Star } from 'lucide-react';
import type { SectionProps } from '@/lib/sections/types';
import SafeImage from '@/components/ui/SafeImage';

export default function TestimonialCarousel({ config }: SectionProps) {
  const p = config.props || {};
  const title = (p.title as string) || 'Customer Stories';
  const testimonials =
    (p.testimonials as Array<{ author: string; text: string; role?: string; photo?: string }>) || [];
  if (testimonials.length === 0) return null;

  return (
    <section className="mn-section border-y" style={{ backgroundColor: 'var(--mn-surface)', borderColor: 'var(--mn-border)' }}>
      <div className="sf-container">
        <div className="mb-10">
          <span className="mn-overline block mb-2" style={{ color: 'var(--mn-tertiary)' }}>
            Community Trust
          </span>
          <h2 className="mn-headline">{title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="mn-card overflow-hidden flex flex-col justify-between">
              <div>
                {t.photo && (
                  <SafeImage
                    src={t.photo}
                    alt={`Photo from ${t.author}`}
                    width={700}
                    height={500}
                    className="w-full h-auto block"
                  />
                )}
                <div className="p-5 space-y-3">
                  <div className="flex gap-1" style={{ color: 'var(--mn-warning)' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p className="mn-body-sm" style={{ color: 'var(--mn-ink)' }}>
                    “{t.text}”
                  </p>
                </div>
              </div>
              <div className="px-5 py-3.5 border-t" style={{ borderColor: 'var(--mn-border)', backgroundColor: 'var(--mn-bg)' }}>
                <div className="font-semibold text-sm">{t.author}</div>
                {t.role && <div className="mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>{t.role}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
