'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function SignupView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="w-full max-w-md mn-card-elevated p-8 space-y-6">
      <div className="text-center space-y-1.5">
        <span className="mn-tag-forest">Join MarketNest</span>
        <h1 className="mn-headline text-2xl">Create Your Account</h1>
        <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
          Save your favorite studios and follow small-batch releases.
        </p>
      </div>

      {submitted && (
        <div className="mn-status-success w-full justify-center py-2.5">
          Welcome to MarketNest! Account created.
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
          <label className="mn-label">Full Name</label>
          <input
            type="text"
            required
            placeholder="Nadia Patel"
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
            placeholder="At least 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mn-input"
          />
        </div>
        <button type="submit" className="mn-btn-primary w-full">
          Create Account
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
