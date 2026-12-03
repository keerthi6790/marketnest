'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function LoginView() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="w-full max-w-md mn-card-elevated p-8 space-y-6">
      <div className="text-center space-y-1.5">
        <span className="mn-tag-forest">Community Member</span>
        <h1 className="mn-headline text-2xl">Welcome Back</h1>
        <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
          Sign in to track studio orders and saved handmade pieces.
        </p>
      </div>

      {submitted && (
        <div className="mn-status-success w-full justify-center py-2.5">
          Sign-in request submitted.
        </div>
      )}

      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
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
        <button type="submit" className="mn-btn-primary w-full">
          Sign In
        </button>
      </form>

      <p className="mn-body-sm text-center" style={{ color: 'var(--mn-ink-secondary)' }}>
        New to MarketNest?{' '}
        <Link href="/auth/signup" className="font-semibold hover:underline" style={{ color: 'var(--mn-primary)' }}>
          Join the Community
        </Link>
      </p>
    </div>
  );
}
