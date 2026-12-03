import Link from 'next/link';
import ThemeHeader from '@/components/theme/Header';
import ThemeFooter from '@/components/theme/Footer';
import { Home, BookOpen } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--mn-bg)' }}>
      <ThemeHeader />
      <main className="flex-1 sf-container py-20 flex items-center justify-center">
        <div className="mn-card-elevated max-w-md w-full text-center p-8 sm:p-10 space-y-5">
          <span className="mn-tag-forest">404 · Page Not Found</span>
          <h1 className="mn-headline">We Couldn’t Find That Studio Page</h1>
          <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
            The handmade piece, workshop, or journal entry you are looking for may have moved or completed its small-batch run.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/" className="mn-btn-primary w-full sm:w-auto">
              <Home size={16} /> Back to Marketplace
            </Link>
            <Link href="/products" className="mn-btn-secondary w-full sm:w-auto">
              <BookOpen size={16} /> Browse Goods
            </Link>
          </div>
        </div>
      </main>
      <ThemeFooter />
    </div>
  );
}
