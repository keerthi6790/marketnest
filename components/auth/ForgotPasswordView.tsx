'use client';
import Link from 'next/link';
import { useState } from 'react';
import {
  forgotPasswordCustomer,
  verifyOtpCustomer,
  resetPasswordCustomer,
} from '@/lib/api/customer';

export default function ForgotPasswordView() {
  const [step, setStep] = useState<'email' | 'otp' | 'reset' | 'done'>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await forgotPasswordCustomer(email.trim());
      setMessage(res.message);
      setStep('otp');
    } catch (err: any) {
      setError(err?.message || 'Failed to send verification code');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await verifyOtpCustomer(email.trim(), otp.trim());
      setMessage(res.message);
      setStep('reset');
    } catch (err: any) {
      setError(err?.message || 'Invalid verification code');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await resetPasswordCustomer(email.trim(), otp.trim(), newPassword);
      setMessage(res.message);
      setStep('done');
    } catch (err: any) {
      setError(err?.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mn-card-elevated p-8 space-y-6">
      <div className="text-center space-y-1.5">
        <h1 className="mn-headline text-2xl">Reset Password</h1>
        <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
          {step === 'email' && 'Enter your registered email to receive a 6-digit verification code.'}
          {step === 'otp' && 'Enter the 6-digit verification code sent to your email.'}
          {step === 'reset' && 'Create a new password for your account.'}
          {step === 'done' && 'Your password has been updated.'}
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

      {message && step !== 'done' && (
        <div className="mn-status-success w-full justify-center py-2.5 text-center">{message}</div>
      )}

      {step === 'email' && (
        <form className="space-y-4" onSubmit={handleRequestOtp}>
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
          <button type="submit" disabled={loading} className="mn-btn-primary w-full">
            {loading ? 'Sending Code...' : 'Send Verification Code'}
          </button>
        </form>
      )}

      {step === 'otp' && (
        <form className="space-y-4" onSubmit={handleVerifyOtp}>
          <div>
            <label className="mn-label">Verification Code</label>
            <input
              type="text"
              required
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="mn-input"
            />
          </div>
          <button type="submit" disabled={loading} className="mn-btn-primary w-full">
            {loading ? 'Verifying...' : 'Verify Code'}
          </button>
        </form>
      )}

      {step === 'reset' && (
        <form className="space-y-4" onSubmit={handleReset}>
          <div>
            <label className="mn-label">New Password</label>
            <input
              type="password"
              required
              minLength={6}
              placeholder="At least 6 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mn-input"
            />
          </div>
          <button type="submit" disabled={loading} className="mn-btn-primary w-full">
            {loading ? 'Updating Password...' : 'Update Password'}
          </button>
        </form>
      )}

      {step === 'done' && (
        <div className="mn-status-success w-full justify-center py-3 text-center">
          {message || 'Password updated successfully.'}
        </div>
      )}

      <p className="mn-body-sm text-center">
        <Link href="/auth/login" className="font-semibold hover:underline" style={{ color: 'var(--mn-primary)' }}>
          Back to Sign In
        </Link>
      </p>
    </div>
  );
}
