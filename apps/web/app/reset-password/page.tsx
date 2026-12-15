'use client';

import { TraceOpsActionSpinner } from '@/components/workspace/trace-ops-loader';

import { useSyncExternalStore, useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { z } from 'zod';
import { post } from '@/lib/product/client';
import { AuthFrame } from '@/components/workspace/auth-frame';

const resultSchema = z.object({ message: z.string() });

const subscribe = () => () => {};
export default function ResetPasswordPage() {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const [token, setToken] = useState(() => typeof window === 'undefined' ? '' : new URLSearchParams(window.location.hash.slice(1)).get('token') ?? '');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {

    window.history.replaceState(null, '', '/reset-password');
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    if (password !== confirm) { setError('Passwords do not match.'); return; }
    setLoading(true); setError('');
    try {
      await post('auth/password-reset/confirm', resultSchema, { token, password });
      setComplete(true); setToken(''); setPassword(''); setConfirm('');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to reset password.');
    } finally { setLoading(false); }
  }
  return <AuthFrame><section className="auth-verification">
    <h1 id="auth-title">{complete ? 'Password updated.' : 'Choose a new password.'}</h1>
    {complete ? <><p className="auth-notice" role="status">Your password has been updated. Previous web access tokens have been revoked. Sign in again.</p><Link href="/login" className="auth-submit">Continue to sign in</Link></> : <>
      <p>Use a new password with at least eight characters. This link expires after 30 minutes.</p>
      {error && <p role="alert" className="form-error">{error}</p>}
      {!mounted ? null : !/^[A-Za-z0-9_-]{43}$/.test(token) ? <p role="status">This link is invalid or missing. Request another one.</p> : <form onSubmit={(e) => void submit(e)} className="auth-fields" aria-busy={loading}>
        <div className="auth-password-control"><label htmlFor="reset-password">New password</label><div className="auth-password-field"><input id="reset-password" required type={showPassword ? 'text' : 'password'} minLength={8} maxLength={128} autoComplete="new-password" value={password} disabled={loading} onChange={e => setPassword(e.target.value)} /><button type="button" className="auth-password-toggle" aria-controls="reset-password" aria-label={showPassword ? 'Hide new password' : 'Show new password'} aria-pressed={showPassword} disabled={loading} onClick={() => setShowPassword(value => !value)}>{showPassword ? <EyeOff aria-hidden="true" size={18} /> : <Eye aria-hidden="true" size={18} />}</button></div></div>
        <div className="auth-password-control"><label htmlFor="reset-confirm">Confirm new password</label><div className="auth-password-field"><input id="reset-confirm" required type={showConfirm ? 'text' : 'password'} minLength={8} maxLength={128} autoComplete="new-password" value={confirm} disabled={loading} onChange={e => setConfirm(e.target.value)} /><button type="button" className="auth-password-toggle" aria-controls="reset-confirm" aria-label={showConfirm ? 'Hide confirm new password' : 'Show confirm new password'} aria-pressed={showConfirm} disabled={loading} onClick={() => setShowConfirm(value => !value)}>{showConfirm ? <EyeOff aria-hidden="true" size={18} /> : <Eye aria-hidden="true" size={18} />}</button></div></div>
        <button className="auth-submit" disabled={loading} type="submit">{loading ? <><TraceOpsActionSpinner label="Saving new password" /> Saving…</> : 'Update password'}</button>
      </form>}
      <Link href="/forgot-password" className="auth-verification-back">Request another reset link</Link>
    </>}
  </section></AuthFrame>;
}
