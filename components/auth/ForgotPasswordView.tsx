'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function ForgotPasswordView() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <div className="w-full max-w-md mn-card-elevated p-8 space-y-6">
      <div className="text-center space-y-1.5">
        <h1 className="mn-headline text-2xl">Reset Password</h1>
        <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
          Enter your email and we will send a calm, secure reset link.
        </p>
      </div>

      {sent ? (
        <div className="mn-status-success w-full justify-center py-3">
          Reset instructions sent if that address is registered.
        </div>
      ) : (
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) setSent(true);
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
          <button type="submit" className="mn-btn-primary w-full">
            Send Reset Link
          </button>
        </form>
      )}

      <p className="mn-body-sm text-center">
        <Link href="/auth/login" className="font-semibold hover:underline" style={{ color: 'var(--mn-primary)' }}>
          Back to Sign In
        </Link>
      </p>
    </div>
  );
}
