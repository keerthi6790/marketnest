'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { loginCustomer } from '@/lib/api/customer';

export default function LoginView() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await loginCustomer(email.trim(), password);
      const params =
        typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
      const redirectTo = params?.get('redirect');
      router.push(redirectTo && redirectTo.startsWith('/') ? redirectTo : '/account');
      router.refresh();
    } catch (err: any) {
      setError(err?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mn-card-elevated p-8 space-y-6">
      <div className="text-center space-y-1.5">
        <span className="mn-tag-forest">Customer Account</span>
        <h1 className="mn-headline text-2xl">Welcome Back</h1>
        <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
          Sign in to view your orders, saved addresses, and profile.
        </p>
      </div>

      {error && (
        <div
          className="px-4 py-2.5 rounded-[4px] text-xs font-semibold text-center border"
          style={{
            borderColor: 'var(--mn-error)',
            color: 'var(--mn-error)',
            backgroundColor: 'rgba(220, 38, 38, 0.06)',
          }}
        >
          {error}
        </div>
      )}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="mn-label">Email Address</label>
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mn-input"
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="mn-label mb-0">Password</label>
            <Link href="/auth/forgot-password" className="mn-caption hover:underline" style={{ color: 'var(--mn-primary)' }}>
              Forgot?
            </Link>
          </div>
          <input
            type="password"
            required
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mn-input"
          />
        </div>
        <button type="submit" disabled={loading} className="mn-btn-primary w-full">
          {loading ? 'Signing In...' : 'Sign In'}
        </button>
      </form>

      <p className="mn-body-sm text-center" style={{ color: 'var(--mn-ink-secondary)' }}>
        New here?{' '}
        <Link href="/auth/signup" className="font-semibold hover:underline" style={{ color: 'var(--mn-primary)' }}>
          Create an Account
        </Link>
      </p>
    </div>
  );
}
