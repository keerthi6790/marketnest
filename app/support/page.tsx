import Link from 'next/link';
import ThemeHeader from '@/components/theme/Header';
import ThemeFooter from '@/components/theme/Footer';

export const dynamic = 'force-dynamic';

export default function SupportPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--mn-bg)' }}>
      <ThemeHeader />
      <main className="flex-1 sf-container py-14 max-w-3xl space-y-8">
        <div className="space-y-3">
          <span className="mn-tag-forest">Care & Provenance</span>
          <h1 className="mn-display">Buyer Support</h1>
          <p className="mn-body-lg" style={{ color: 'var(--mn-ink-secondary)' }}>
            Thoughtful help for parcel tracking, natural-material care, and fair returns.
          </p>
        </div>

        <div className="mn-card overflow-hidden">
          {[
            {
              q: 'How long do handmade studio parcels take to ship?',
              a: 'Each studio lists its dispatch window directly on the product card — typically 1 to 4 business days.',
            },
            {
              q: 'What happens if ceramic stoneware arrives damaged?',
              a: 'Send a photo within 7 days of delivery and the maker will fire or ship a replacement at no charge.',
            },
            {
              q: 'Are materials plastic-free?',
              a: 'Yes. Studios pack pieces in shredded kraft paper, corrugated cardboard, and natural wool liners.',
            },
          ].map((faq, idx) => (
            <div key={idx} className="p-6 border-b last:border-b-0 space-y-1.5" style={{ borderColor: 'var(--mn-border)' }}>
              <h2 className="font-semibold text-base" style={{ fontFamily: 'var(--sf-heading-font)' }}>
                {faq.q}
              </h2>
              <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
                {faq.a}
              </p>
            </div>
          ))}
        </div>

        <Link href="/contact" className="mn-btn-primary">
          Message a Studio Coordinator
        </Link>
      </main>
      <ThemeFooter />
    </div>
  );
}
