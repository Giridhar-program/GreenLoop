'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getTransactions, type Transaction } from '@/lib/mockData';
import { getLevelFromPoints } from '@/lib/pointsEngine';
import { TrendingUp, TrendingDown, Award } from 'lucide-react';

export default function WalletPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [tab, setTab] = useState<'all' | 'earn' | 'spend'>('all');

  useEffect(() => {
    if (user) setTransactions(getTransactions(user.id));
  }, [user]);

  if (!user) return null;
  const level = getLevelFromPoints(user.totalEarned);

  const filtered = tab === 'all' ? transactions : transactions.filter(t => t.type === tab);

  function formatDate(d: string) {
    return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  // Points breakdown for bar chart (manual)
  const earns = transactions.filter(t => t.type === 'earn');
  const spends = transactions.filter(t => t.type === 'spend');
  const totalEarned = earns.reduce((s, t) => s + t.amount, 0);
  const totalSpent = spends.reduce((s, t) => s + t.amount, 0);

  // breakdown by action
  const byAction: Record<string, number> = {};
  earns.forEach(t => { byAction[t.action] = (byAction[t.action] ?? 0) + t.amount; });

  const actionLabels: Record<string, string> = {
    post_create: '📝 Post',
    post_like: '❤️ Like',
    post_comment: '💬 Comment',
    post_share: '🔗 Share',
    carbon_calc: '🌍 Calculator',
    daily_login: '☀️ Login',
    referral: '👥 Referral',
  };

  return (
    <div style={{ maxWidth: 680, margin: '0 auto' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--clr-text-primary)' }}>
          My Wallet 🪙
        </h1>
        <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
          Track your GreenPoints earnings and redemptions
        </p>
      </div>

      {/* Balance card */}
      <div style={{
        background: 'linear-gradient(135deg, #0f4a2b, #0a3320)',
        border: '1px solid #16a34a44',
        borderRadius: 'var(--radius-xl)',
        padding: '2rem',
        marginBottom: '1.5rem',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -30, right: -30,
          width: 150, height: 150, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.8125rem', color: '#86efac', fontWeight: 500, marginBottom: '0.5rem' }}>
              GreenPoints Balance
            </div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', fontWeight: 900, color: '#4ade80', lineHeight: 1 }}>
              {user.points.toLocaleString()}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#86efac', marginTop: '0.5rem' }}>
              {level.title} · Level {level.level}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: 140 }}>
            <div style={{ background: 'rgba(22,163,74,0.15)', borderRadius: 'var(--radius-md)', padding: '0.75rem' }}>
              <div style={{ fontSize: '0.7rem', color: '#86efac' }}>Total Earned</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.125rem', color: '#4ade80' }}>
                +{user.totalEarned.toLocaleString()} pts
              </div>
            </div>
            <div style={{ background: 'rgba(139,92,246,0.15)', borderRadius: 'var(--radius-md)', padding: '0.75rem' }}>
              <div style={{ fontSize: '0.7rem', color: '#c4b5fd' }}>Total Spent</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.125rem', color: '#a78bfa' }}>
                -{user.totalSpent.toLocaleString()} pts
              </div>
            </div>
          </div>
        </div>
        {/* Progress bar */}
        <div style={{ marginTop: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.725rem', color: '#86efac', marginBottom: '0.375rem' }}>
            <span>{level.title}</span>
            {level.nextLevel !== Infinity && <span>{level.nextLevel.toLocaleString()} pts next level</span>}
          </div>
          <div style={{ height: 6, background: 'rgba(22,163,74,0.2)', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{
              height: '100%', width: `${level.progress}%`,
              background: 'linear-gradient(90deg, #22c55e, #4ade80)',
              borderRadius: 3, transition: 'width 1s ease',
            }} />
          </div>
        </div>
      </div>

      {/* Earn breakdown */}
      {Object.keys(byAction).length > 0 && (
        <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 700, color: 'var(--clr-text-primary)', marginBottom: '1rem' }}>
            Earnings Breakdown
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {Object.entries(byAction).map(([action, pts]) => {
              const maxPts = Math.max(...Object.values(byAction));
              return (
                <div key={action} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 100, fontSize: '0.75rem', color: 'var(--clr-text-muted)', flexShrink: 0 }}>
                    {actionLabels[action] ?? action}
                  </div>
                  <div style={{ flex: 1, height: 8, background: 'var(--clr-surface-3)', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', width: `${(pts / maxPts) * 100}%`,
                      background: 'linear-gradient(90deg, #16a34a, #4ade80)',
                      borderRadius: 4, transition: 'width 0.8s ease',
                    }} />
                  </div>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#4ade80', width: 50, textAlign: 'right' }}>
                    +{pts}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Transactions */}
      <div className="glass-card" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 700, color: 'var(--clr-text-primary)' }}>
            Transaction History
          </h2>
          <div style={{ display: 'flex', gap: '0.375rem' }}>
            {(['all', 'earn', 'spend'] as const).map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{
                  padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-full)',
                  fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer',
                  background: tab === t ? '#16a34a' : 'var(--clr-surface-3)',
                  color: tab === t ? 'white' : 'var(--clr-text-muted)',
                  border: `1px solid ${tab === t ? '#16a34a' : 'var(--clr-border)'}`,
                  transition: 'all 0.2s',
                }}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--clr-text-muted)', fontSize: '0.875rem' }}>
              No transactions yet.
            </div>
          )}
          {filtered.map(t => (
            <div key={t.id} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '0.75rem 1rem', background: 'var(--clr-surface-3)', borderRadius: 'var(--radius-md)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: 34, height: 34, borderRadius: '50%',
                  background: t.type === 'earn' ? 'rgba(22,163,74,0.2)' : 'rgba(139,92,246,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {t.type === 'earn'
                    ? <TrendingUp size={16} color="#4ade80" />
                    : <TrendingDown size={16} color="#a78bfa" />}
                </div>
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--clr-text-primary)' }}>{t.description}</div>
                  <div style={{ fontSize: '0.725rem', color: 'var(--clr-text-muted)' }}>{formatDate(t.createdAt)}</div>
                </div>
              </div>
              <div style={{
                fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem',
                color: t.type === 'earn' ? '#4ade80' : '#a78bfa',
              }}>
                {t.type === 'earn' ? '+' : '-'}{t.amount}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
