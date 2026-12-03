'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { registerCustomer } from '@/lib/api/customer';

export default function SignupView() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await registerCustomer({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      router.push('/account');
      router.refresh();
    } catch (err: any) {
      setError(err?.message || 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mn-card-elevated p-8 space-y-6">
      <div className="text-center space-y-1.5">
        <span className="mn-tag-forest">Customer Account</span>
        <h1 className="mn-headline text-2xl">Create Your Account</h1>
        <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
          Create an account to track your orders and manage delivery addresses.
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
          <label className="mn-label">Full Name</label>
          <input
            type="text"
            required
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mn-input"
          />
        </div>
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
          <label className="mn-label">Password</label>
          <input
            type="password"
            required
            minLength={6}
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mn-input"
          />
        </div>
        <button type="submit" disabled={loading} className="mn-btn-primary w-full">
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <p className="mn-body-sm text-center" style={{ color: 'var(--mn-ink-secondary)' }}>
        Already a member?{' '}
        <Link href="/auth/login" className="font-semibold hover:underline" style={{ color: 'var(--mn-primary)' }}>
          Sign In
        </Link>
      </p>
    </div>
  );
}
