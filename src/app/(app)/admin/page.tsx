'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { getPosts, USERS, getRewards, TRANSACTIONS } from '@/lib/mockData';
import { Users, FileText, ShoppingBag, TrendingUp, Shield, CheckCircle, XCircle } from 'lucide-react';

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user && user.role !== 'admin') router.replace('/feed');
  }, [user, router]);

  if (!user || user.role !== 'admin') return null;

  const posts = getPosts();
  const rewards = getRewards();
  const totalPoints = USERS.filter(u => u.role === 'user').reduce((s, u) => s + u.totalEarned, 0);
  const totalCO2 = posts.reduce((s, p) => s + p.co2Impact, 0);
  const totalRedemptions = rewards.reduce((s, r) => s + r.redemptions, 0);

  const stats = [
    { label: 'Total Users', value: USERS.filter(u => u.role === 'user').length, icon: '👥', color: '#4ade80' },
    { label: 'Posts', value: posts.length, icon: '📝', color: '#60a5fa' },
    { label: 'Points in Economy', value: totalPoints.toLocaleString(), icon: '🪙', color: '#fbbf24' },
    { label: 'CO₂ Saved (kg)', value: totalCO2.toFixed(0), icon: '🌍', color: '#34d399' },
    { label: 'Rewards Redeemed', value: totalRedemptions, icon: '🎁', color: '#a78bfa' },
    { label: 'Partner Shops', value: 5, icon: '🏪', color: '#f97316' },
  ];

  // Economy health bars
  const categories = ['recycling', 'energy', 'transport', 'food', 'nature', 'fashion'];
  const catCounts = Object.fromEntries(categories.map(c => [c, posts.filter(p => p.category === c).length]));
  const maxCat = Math.max(...Object.values(catCounts));

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.75rem' }}>
        <div style={{
          width: 48, height: 48, background: 'linear-gradient(135deg, #f59e0b, #d97706)',
          borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Shield size={24} color="white" />
        </div>
        <div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--clr-text-primary)' }}>
            Admin Dashboard 🛡️
          </h1>
          <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.875rem' }}>Platform overview, moderation, and analytics</p>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <span className="badge badge-gold">Logged in as Admin</span>
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
        {stats.map(stat => (
          <div key={stat.label} className="stat-card">
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.625rem', fontWeight: 800, color: stat.color }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--clr-text-muted)', marginTop: '0.25rem' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* Category distribution */}
        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--clr-text-primary)', marginBottom: '1rem' }}>
            📊 Posts by Category
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
            {Object.entries(catCounts).map(([cat, count]) => (
              <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 70, fontSize: '0.75rem', color: 'var(--clr-text-muted)', textTransform: 'capitalize', flexShrink: 0 }}>
                  {cat}
                </div>
                <div style={{ flex: 1, height: 8, background: 'var(--clr-surface-3)', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: 4,
                    width: maxCat > 0 ? `${(count / maxCat) * 100}%` : '0%',
                    background: 'linear-gradient(90deg, #16a34a, #4ade80)',
                    transition: 'width 0.8s ease',
                  }} />
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#4ade80', width: 20, textAlign: 'right' }}>{count}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Points economy */}
        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--clr-text-primary)', marginBottom: '1rem' }}>
            🪙 Economy Health
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {[
              { label: 'Avg Points/User', value: Math.round(totalPoints / Math.max(1, USERS.filter(u => u.role === 'user').length)).toLocaleString() + ' pts', color: '#fbbf24' },
              { label: 'Total Points Earned', value: totalPoints.toLocaleString() + ' pts', color: '#4ade80' },
              { label: 'Total Points Spent', value: USERS.reduce((s, u) => s + u.totalSpent, 0).toLocaleString() + ' pts', color: '#a78bfa' },
              { label: 'Spend/Earn Ratio', value: ((USERS.reduce((s, u) => s + u.totalSpent, 0) / Math.max(1, totalPoints)) * 100).toFixed(1) + '%', color: '#34d399' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8125rem', color: 'var(--clr-text-muted)' }}>{item.label}</span>
                <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: item.color, fontSize: '0.9rem' }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User list */}
      <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--clr-text-primary)', marginBottom: '1rem' }}>
          👥 User Management
        </h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8125rem' }}>
            <thead>
              <tr>
                {['User', 'Role', 'Points', 'CO₂ Saved', 'Posts', 'Status'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '0.5rem 0.75rem', color: 'var(--clr-text-muted)', fontWeight: 600, borderBottom: '1px solid var(--clr-border)' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {USERS.map(u => (
                <tr key={u.id} style={{ borderBottom: '1px solid var(--clr-border)' }}>
                  <td style={{ padding: '0.625rem 0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <img src={u.avatar} alt="" style={{ width: 28, height: 28, borderRadius: '50%' }} />
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--clr-text-primary)' }}>{u.name}</div>
                        <div style={{ color: 'var(--clr-text-muted)', fontSize: '0.72rem' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '0.625rem 0.75rem' }}>
                    <span className={`badge ${u.role === 'admin' ? 'badge-gold' : u.role === 'shopowner' ? 'badge-blue' : 'badge-green'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td style={{ padding: '0.625rem 0.75rem', fontWeight: 700, color: '#fbbf24' }}>{u.points.toLocaleString()}</td>
                  <td style={{ padding: '0.625rem 0.75rem', color: '#4ade80' }}>{u.co2Saved}kg</td>
                  <td style={{ padding: '0.625rem 0.75rem', color: 'var(--clr-text-muted)' }}>
                    {getPosts().filter(p => p.userId === u.id).length}
                  </td>
                  <td style={{ padding: '0.625rem 0.75rem' }}>
                    <CheckCircle size={16} color="#22c55e" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Post moderation */}
      <div className="glass-card" style={{ padding: '1.25rem' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--clr-text-primary)', marginBottom: '1rem' }}>
          📋 Post Moderation Queue
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
          {posts.slice(0, 5).map(post => (
            <div key={post.id} style={{
              display: 'flex', alignItems: 'center', gap: '0.875rem',
              padding: '0.75rem', background: 'var(--clr-surface-3)', borderRadius: 'var(--radius-md)',
            }}>
              {post.imageUrl && <img src={post.imageUrl} alt="" style={{ width: 44, height: 44, borderRadius: 'var(--radius-sm)', objectFit: 'cover', flexShrink: 0 }} />}
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ fontWeight: 600, fontSize: '0.8125rem', color: 'var(--clr-text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {post.title}
                </div>
                <div style={{ fontSize: '0.725rem', color: 'var(--clr-text-muted)' }}>
                  by {post.userName} · {post.category} · {post.pointsAwarded}pts
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.375rem', flexShrink: 0 }}>
                {post.verified
                  ? <span className="badge badge-green" style={{ fontSize: '0.7rem' }}>✓ Verified</span>
                  : <span className="badge" style={{ background: 'rgba(245,158,11,0.15)', color: '#fbbf24', border: '1px solid rgba(245,158,11,0.3)', fontSize: '0.7rem' }}>Pending</span>
                }
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
