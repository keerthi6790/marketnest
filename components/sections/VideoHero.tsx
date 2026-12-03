'use client';
import Link from 'next/link';
import type { SectionProps } from '@/lib/sections/types';

export default function VideoHero({ config }: SectionProps) {
  const p = config.props || {};
  const headline = (p.headline as string) || 'Inside the Artisan Workshop';
  const ctaText = (p.ctaText as string) || 'Explore the Collection';
  const ctaUrl = (p.ctaUrl as string) || '/products';
  const videoUrl = p.videoUrl as string | undefined;

  return (
    <section
      className="relative min-h-[460px] flex items-center justify-center overflow-hidden px-4 border-b"
      style={{ backgroundColor: 'var(--mn-surface-warm)', borderColor: 'var(--mn-border)' }}
    >
      {videoUrl && (
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-35">
          <source src={videoUrl} type="video/mp4" />
        </video>
      )}
      <div className="relative z-10 text-center max-w-xl mx-auto space-y-5">
        <span className="mn-tag-forest">Studio Film</span>
        <h1 className="mn-display">{headline}</h1>
        <div>
          <Link href={ctaUrl} className="mn-btn-primary mn-btn-lg">
            {ctaText}
          </Link>
        </div>
      </div>
    </section>
  );
}
