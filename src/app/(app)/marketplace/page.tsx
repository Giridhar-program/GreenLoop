'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getRewards, updateUserPoints, addTransaction, decrementRewardStock, type Reward } from '@/lib/mockData';
import { buildTransaction } from '@/lib/pointsEngine';
import { ShoppingBag, X, CheckCircle, Copy } from 'lucide-react';

export default function MarketplacePage() {
  const { user, updatePoints } = useAuth();
  const rewards = getRewards();
  const [filter, setFilter] = useState('All');
  const [redeeming, setRedeeming] = useState<Reward | null>(null);
  const [coupon, setCoupon] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const categories = ['All', ...Array.from(new Set(rewards.map(r => r.category)))];
  const filtered = filter === 'All' ? rewards : rewards.filter(r => r.category === filter);

  async function handleRedeem(reward: Reward) {
    if (!user) return;
    if (user.points < reward.pointsCost) { alert('Not enough points!'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const code = `GL-${reward.id.toUpperCase()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    updateUserPoints(user.id, reward.pointsCost, 'spend');
    addTransaction(buildTransaction(user.id, 'spend', reward.pointsCost, `Redeemed: ${reward.title}`, 'reward_redeem'));
    decrementRewardStock(reward.id);
    updatePoints(reward.pointsCost, 'spend');
    setCoupon(code);
    setLoading(false);
  }

  function copyCode() {
    if (coupon) { navigator.clipboard.writeText(coupon); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  }

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      {/* Redemption modal */}
      {redeeming && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: '1rem',
        }}>
          <div className="glass-card" style={{ maxWidth: 420, width: '100%', padding: '2rem', position: 'relative' }}>
            <button onClick={() => { setRedeeming(null); setCoupon(null); }} style={{
              position: 'absolute', top: '1rem', right: '1rem',
              background: 'none', border: 'none', color: 'var(--clr-text-muted)', cursor: 'pointer',
            }}>
              <X size={20} />
            </button>

            {!coupon ? (
              <>
                <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{redeeming.shopLogo}</div>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--clr-text-primary)' }}>
                    {redeeming.title}
                  </h2>
                  <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
                    {redeeming.description}
                  </p>
                </div>
                <div style={{ padding: '1rem', background: 'rgba(245,158,11,0.1)', borderRadius: 'var(--radius-md)', textAlign: 'center', marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--clr-text-muted)' }}>Cost</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: '#fbbf24' }}>
                    {redeeming.pointsCost.toLocaleString()} pts
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--clr-text-muted)', marginTop: '0.25rem' }}>
                    Remaining: {(user!.points - redeeming.pointsCost).toLocaleString()} pts
                  </div>
                </div>
                <button
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', padding: '0.875rem' }}
                  onClick={() => handleRedeem(redeeming)}
                  disabled={loading || (user?.points ?? 0) < redeeming.pointsCost}
                >
                  {loading ? 'Processing…' : '🎁 Confirm Redemption'}
                </button>
              </>
            ) : (
              <div style={{ textAlign: 'center' }}>
                <CheckCircle size={48} color="#22c55e" style={{ margin: '0 auto 1rem' }} />
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, color: '#4ade80', marginBottom: '0.5rem' }}>
                  Redeemed! 🎉
                </h2>
                <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  Show this code at {redeeming.shopName}
                </p>
                <div style={{
                  padding: '1rem', background: 'var(--clr-surface-3)', borderRadius: 'var(--radius-md)',
                  fontFamily: 'monospace', fontSize: '1.25rem', fontWeight: 700, letterSpacing: '0.1em',
                  color: '#4ade80', marginBottom: '1rem',
                }}>
                  {coupon}
                </div>
                <button className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }} onClick={copyCode}>
                  <Copy size={14} />
                  {copied ? 'Copied!' : 'Copy Code'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--clr-text-primary)' }}>
            Rewards Marketplace 🎁
          </h1>
          <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Redeem your GreenPoints for real-world perks
          </p>
        </div>
        <div style={{ padding: '0.625rem 1.25rem', background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 'var(--radius-full)' }}>
          <span style={{ color: '#fbbf24', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
            🪙 {user?.points.toLocaleString() ?? 0} pts available
          </span>
        </div>
      </div>

      {/* Category filters */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {categories.map(cat => (
          <button key={cat} onClick={() => setFilter(cat)}
            style={{
              padding: '0.375rem 1rem', borderRadius: 'var(--radius-full)',
              fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer',
              background: filter === cat ? '#16a34a' : 'var(--clr-surface)',
              color: filter === cat ? 'white' : 'var(--clr-text-muted)',
              border: `1px solid ${filter === cat ? '#16a34a' : 'var(--clr-border)'}`,
              transition: 'all 0.2s',
            }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Rewards grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
        {filtered.map(reward => {
          const canAfford = (user?.points ?? 0) >= reward.pointsCost;
          return (
            <div key={reward.id} className="glass-card glass-card-hover" style={{ overflow: 'hidden', opacity: reward.stock === 0 ? 0.5 : 1 }}>
              <div style={{ height: 140, overflow: 'hidden', position: 'relative' }}>
                <img src={reward.imageUrl} alt={reward.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{
                  position: 'absolute', top: '0.625rem', left: '0.625rem',
                  padding: '0.25rem 0.625rem', background: '#16a34a', color: 'white',
                  borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700,
                }}>
                  {reward.discount}
                </div>
                <div style={{
                  position: 'absolute', top: '0.625rem', right: '0.625rem',
                  padding: '0.25rem 0.5rem', background: 'rgba(0,0,0,0.7)', color: 'white',
                  borderRadius: 'var(--radius-full)', fontSize: '0.7rem',
                }}>
                  {reward.shopLogo} {reward.shopName}
                </div>
              </div>
              <div style={{ padding: '1rem' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9375rem', fontWeight: 700, color: 'var(--clr-text-primary)', marginBottom: '0.375rem' }}>
                  {reward.title}
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--clr-text-muted)', marginBottom: '0.875rem', lineHeight: 1.5 }} className="truncate-2">
                  {reward.description}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, color: '#fbbf24' }}>
                      {reward.pointsCost.toLocaleString()} pts
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--clr-text-muted)' }}>
                      {reward.stock} left · {reward.redemptions} redeemed
                    </div>
                  </div>
                  <button
                    className={canAfford ? 'btn-primary' : 'btn-secondary'}
                    onClick={() => { if (canAfford && reward.stock > 0) setRedeeming(reward); }}
                    disabled={!canAfford || reward.stock === 0}
                    style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}
                  >
                    <ShoppingBag size={14} />
                    {reward.stock === 0 ? 'Sold Out' : canAfford ? 'Redeem' : 'Need More'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
