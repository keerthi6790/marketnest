'use client';
import { useState } from 'react';
import type { SectionProps } from '@/lib/sections/types';

export default function NewsletterSignup({ config }: SectionProps) {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const p = config.props || {};
  const title = (p.title as string) || 'Sunday Studio Dispatch';
  const subtitle =
    (p.subtitle as string) ||
    'Receive kiln firing dates, new small-batch releases, and care guides from our makers.';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setDone(true);
  };

  return (
    <section className="sf-container py-14">
      <div className="mn-card-elevated p-8 sm:p-12 text-center max-w-3xl mx-auto">
        <span className="mn-overline block mb-2" style={{ color: 'var(--mn-tertiary)' }}>
          Community Letter
        </span>
        <h2 className="mn-headline mb-3">{title}</h2>
        <p className="mn-body max-w-md mx-auto mb-6" style={{ color: 'var(--mn-ink-secondary)' }}>
          {subtitle}
        </p>
        {done ? (
          <div className="mn-status-success mx-auto">Thank you for joining the community letter.</div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mn-input flex-1"
            />
            <button type="submit" className="mn-btn-primary">
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
