import ThemeHeader from '@/components/theme/Header';
import ThemeFooter from '@/components/theme/Footer';
import { MapPin, Mail, Clock } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--mn-bg)' }}>
      <ThemeHeader />
      <main className="flex-1 sf-container py-14 max-w-4xl space-y-10">
        <div className="space-y-3">
          <span className="mn-tag-forest">Community Desk</span>
          <h1 className="mn-display">Contact Our Studios</h1>
          <p className="mn-body-lg" style={{ color: 'var(--mn-ink-secondary)' }}>
            Have a question about clay glazes, custom table-runner lengths, or workshop visits? Write directly to our studio coordinators.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="mn-card p-6 space-y-2">
            <Mail size={20} style={{ color: 'var(--mn-primary)' }} />
            <h2 className="font-semibold text-base" style={{ fontFamily: 'var(--sf-heading-font)' }}>Studio Email</h2>
            <p className="mn-code text-xs" style={{ color: 'var(--mn-ink-secondary)' }}>hello@marketnest.craft</p>
          </div>
          <div className="mn-card p-6 space-y-2">
            <Clock size={20} style={{ color: 'var(--mn-tertiary)' }} />
            <h2 className="font-semibold text-base" style={{ fontFamily: 'var(--sf-heading-font)' }}>Response Window</h2>
            <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>Within 1 business day</p>
          </div>
          <div className="mn-card p-6 space-y-2">
            <MapPin size={20} style={{ color: 'var(--mn-secondary)' }} />
            <h2 className="font-semibold text-base" style={{ fontFamily: 'var(--sf-heading-font)' }}>Community Guild</h2>
            <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>45+ independent workshops</p>
          </div>
        </div>
      </main>
      <ThemeFooter />
    </div>
  );
}
