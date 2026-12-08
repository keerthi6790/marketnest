'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, CheckCircle2, ArrowRight, Sprout } from 'lucide-react';
import { createStorefrontBooking, type StorefrontBooking } from '@/lib/api/bookings';
import { useTheme } from '@/components/shared/ThemeProvider';
import type { Product } from '@/lib/api/types';

interface Props {
  services?: Product[];
}

const DEFAULT_SERVICES = [
  { id: 'service-consultation', label: '1-on-1 Artisan Studio Consultation' },
  { id: 'custom-fitting', label: 'Custom Commission & Sizing' },
  { id: 'repair-maintenance', label: 'Craft Care & Restoration' },
];

export default function BookingsView({ services = [] }: Props) {
  const { theme } = useTheme();
  const [productId, setProductId] = useState(
    services[0]?.slug || services[0]?.id || DEFAULT_SERVICES[0].id
  );
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [scheduledAt, setScheduledAt] = useState('');
  const [durationMin, setDurationMin] = useState(60);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<StorefrontBooking | null>(null);

  const serviceOptions =
    services.length > 0
      ? [
          ...services.slice(0, 12).map((p) => ({
            id: p.slug || p.id,
            label: p.name || 'Studio Service',
          })),
          ...DEFAULT_SERVICES,
        ]
      : DEFAULT_SERVICES;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const booking = await createStorefrontBooking({
        productId,
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        scheduledAt: new Date(scheduledAt).toISOString(),
        durationMin,
      });
      setConfirmed(booking);
      setCustomerName('');
      setCustomerEmail('');
      setScheduledAt('');
    } catch (err: any) {
      setError(err?.message || 'Unable to confirm your booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="sf-container py-12 max-w-3xl mx-auto">
      <div className="text-center mb-8 space-y-2">
        <span className="mn-overline inline-flex items-center gap-1.5" style={{ color: 'var(--mn-tertiary)' }}>
          <Sprout size={14} /> Studio Sessions
        </span>
        <h1 className="mn-display-sm" style={{ color: 'var(--mn-ink)' }}>
          Book a Service Appointment
        </h1>
        <p className="mn-body-sm max-w-xl mx-auto" style={{ color: 'var(--mn-ink-secondary)' }}>
          Schedule a studio consultation, custom piece fitting, or craft care session directly with our makers.
        </p>
      </div>

      {theme.serviceBookingsEnabled === false ? (
        <div className="mn-card-elevated p-8 text-center space-y-4">
          <h2 className="mn-subhead">Service Bookings Unavailable</h2>
          <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
            Online service appointment booking is currently disabled by this store.
          </p>
          <Link href="/products" className="mn-btn-primary">
            Browse Goods <ArrowRight size={15} />
          </Link>
        </div>
      ) : confirmed ? (
        <div className="mn-card-elevated p-8 text-center space-y-4">
          <CheckCircle2 size={42} className="mx-auto" style={{ color: 'var(--mn-tertiary)' }} />
          <h2 className="mn-subhead">Booking Confirmed</h2>
          <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
            Thank you, <strong>{confirmed.customerName}</strong>. Your session for{' '}
            <strong>{confirmed.productId}</strong> is scheduled for{' '}
            <strong>{new Date(confirmed.scheduledAt).toLocaleString()}</strong> ({confirmed.durationMin} min).
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setConfirmed(null)}
              className="mn-btn-primary"
            >
              Book Another Session
            </button>
            <Link href="/products" className="mn-btn-secondary">
              Browse Goods <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mn-card-elevated p-6 sm:p-8 space-y-5">
          {error && (
            <div
              className="px-4 py-3 rounded-[8px] text-xs font-semibold border"
              style={{
                backgroundColor: 'var(--mn-error-bg)',
                borderColor: 'var(--mn-error-border)',
                color: 'var(--mn-error)',
              }}
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label className="block text-xs font-semibold" style={{ color: 'var(--mn-ink)' }}>
                Select Service
              </label>
              <select
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                className="mn-input w-full"
              >
                {serviceOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold" style={{ color: 'var(--mn-ink)' }}>
                Your Name *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Jane Doe"
                className="mn-input w-full"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold" style={{ color: 'var(--mn-ink)' }}>
                Email Address *
              </label>
              <input
                type="email"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="jane@example.com"
                className="mn-input w-full"
              />
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--mn-ink)' }}>
                <Calendar size={13} /> Preferred Date &amp; Time *
              </label>
              <input
                type="datetime-local"
                required
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="mn-input w-full"
              />
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--mn-ink)' }}>
                <Clock size={13} /> Duration
              </label>
              <select
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value))}
                className="mn-input w-full"
              >
                <option value={30}>30 minutes</option>
                <option value={60}>60 minutes</option>
                <option value={90}>90 minutes</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mn-btn-primary w-full disabled:opacity-60"
          >
            {submitting ? 'Scheduling...' : 'Confirm Booking'}
          </button>
        </form>
      )}
    </div>
  );
}
