'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Leaf, Eye, EyeOff, Loader2, Check } from 'lucide-react';

const AVATARS = [
  { seed: 'aria', bg: 'b6e3f4' },
  { seed: 'marcus', bg: 'd1d4f9' },
  { seed: 'sofia', bg: 'c0aede' },
  { seed: 'jordan', bg: 'ffd5dc' },
  { seed: 'alex', bg: 'b1f0c4' },
  { seed: 'luna', bg: 'f5d0b9' },
];

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedAvatar.seed}&backgroundColor=${selectedAvatar.bg}`;
    const result = await register(name, email, password);
    setLoading(false);
    if (result.success) {
      router.push('/feed');
    } else {
      setError(result.error ?? 'Registration failed.');
    }
  }

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--clr-bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '2rem',
    }}>
      <div style={{
        position: 'fixed', top: '10%', right: '10%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(22,163,74,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: 56, height: 56, margin: '0 auto 1rem',
            background: 'linear-gradient(135deg, #16a34a, #059669)',
            borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 32px rgba(22,163,74,0.3)',
          }}>
            <Leaf size={26} color="white" strokeWidth={2.5} />
          </div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--clr-text-primary)' }}>
            Join GreenLoop
          </h1>
          <p style={{ color: 'var(--clr-text-muted)', marginTop: '0.25rem', fontSize: '0.875rem' }}>
            Start earning rewards for eco-friendly actions 🌱
          </p>
        </div>

        <div className="glass-card" style={{ padding: '2rem' }}>
          {/* Welcome bonus banner */}
          <div style={{
            padding: '0.75rem 1rem', marginBottom: '1.5rem',
            background: 'rgba(22,163,74,0.1)', border: '1px solid rgba(22,163,74,0.25)',
            borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem',
          }}>
            <span>🎉</span>
            <span style={{ fontSize: '0.8125rem', color: '#4ade80' }}>
              <strong>Welcome bonus:</strong> 50 GreenPoints on signup!
            </span>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Avatar picker */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: 'var(--clr-text-secondary)', marginBottom: '0.5rem' }}>
                Choose your avatar
              </label>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {AVATARS.map(av => (
                  <button
                    key={av.seed}
                    type="button"
                    onClick={() => setSelectedAvatar(av)}
                    style={{
                      width: 44, height: 44, borderRadius: '50%', padding: 0,
                      border: selectedAvatar.seed === av.seed ? '2px solid #22c55e' : '2px solid var(--clr-border)',
                      cursor: 'pointer', overflow: 'hidden', position: 'relative',
                      transition: 'border-color 0.2s',
                    }}
                  >
                    <img
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${av.seed}&backgroundColor=${av.bg}`}
                      alt={av.seed}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    {selectedAvatar.seed === av.seed && (
                      <div style={{
                        position: 'absolute', inset: 0, background: 'rgba(22,163,74,0.4)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Check size={14} color="white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: 'var(--clr-text-secondary)', marginBottom: '0.375rem' }}>Full Name</label>
              <input className="input-base" type="text" placeholder="Aria Chen" value={name} onChange={e => setName(e.target.value)} required />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: 'var(--clr-text-secondary)', marginBottom: '0.375rem' }}>Email</label>
              <input className="input-base" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 500, color: 'var(--clr-text-secondary)', marginBottom: '0.375rem' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  className="input-base"
                  type={showPw ? 'text' : 'password'}
                  placeholder="Min. 6 characters"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  style={{ paddingRight: '2.75rem' }}
                  required
                />
                <button type="button" onClick={() => setShowPw(v => !v)}
                  style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--clr-text-muted)', cursor: 'pointer' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div style={{ padding: '0.75rem', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 'var(--radius-md)', color: '#f87171', fontSize: '0.8125rem' }}>
                {error}
              </div>
            )}

            <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}>
              {loading ? <Loader2 size={16} /> : <Leaf size={16} />}
              {loading ? 'Creating account…' : 'Create My Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.8125rem', color: 'var(--clr-text-muted)' }}>
            Already have an account?{' '}
            <Link href="/login" style={{ color: '#4ade80', fontWeight: 600, textDecoration: 'none' }}>Sign in →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
