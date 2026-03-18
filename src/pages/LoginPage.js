import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function LoginPage() {
  const { login } = useApp();
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  const handleSubmit = () => {
    if (!email.trim()) { setError('Please enter an email address.'); return; }
    setError('');
    setLoading(true);
    setTimeout(() => { login(email.trim()); setLoading(false); }, 900);
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{ minHeight: '100vh', background: 'var(--bg-base)', position: 'relative', overflow: 'hidden' }}
    >
      <div className="login-grid" />
      <div className="login-glow" />

      <div className="animate-slide-up" style={{
        position: 'relative',
        background: 'var(--bg-surface)',
        border: '1px solid var(--border)',
        borderRadius: 16,
        padding: '44px 40px',
        width: '100%', maxWidth: 420,
        boxShadow: '0 0 60px rgba(0,0,0,0.5)',
      }}>
        {/* Logo */}
        <div className="d-flex align-items-center gap-2 mb-4">
          <div className="logo-icon-lg">⚡</div>
          <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em' }}>CodeMentor AI</span>
        </div>

        <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 6 }}>Welcome back</h1>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 28 }}>
          Sign in to continue your learning journey
        </p>

        {error && <div className="alert py-2 px-3 mb-3" style={{ background: 'var(--red-glow)', border: '1px solid var(--red)', color: 'var(--red)', borderRadius: 8, fontSize: 12 }}>{error}</div>}

        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input
            type="email"
            className="form-control"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          />
        </div>

        <div className="mb-4">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          />
        </div>

        <button
          className="btn btn-accent w-100 py-2"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Signing in…' : 'Sign in →'}
        </button>

        <p className="text-center mt-3 font-mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
          {'// Any credentials accepted for demo'}
        </p>
      </div>
    </div>
  );
}
