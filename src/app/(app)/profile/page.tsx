'use client';

import { useAuth } from '@/context/AuthContext';
import { getPosts, getTransactions } from '@/lib/mockData';
import { getLevelFromPoints } from '@/lib/pointsEngine';
import { MapPin, Star, Edit3, Leaf, TrendingUp, Award } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();
  if (!user) return null;

  const userPosts = getPosts().filter(p => p.userId === user.id);
  const transactions = getTransactions(user.id);
  const level = getLevelFromPoints(user.totalEarned);

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      {/* Header Card */}
      <div className="glass-card" style={{ padding: '2rem', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden' }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute', top: -40, right: -40, width: 200, height: 200,
          background: 'radial-gradient(circle, rgba(22,163,74,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <img src={user.avatar} alt={user.name} style={{
              width: 90, height: 90, borderRadius: '50%',
              border: '3px solid #22c55e', boxShadow: '0 0 20px rgba(34,197,94,0.3)',
            }} />
            <div style={{
              position: 'absolute', bottom: 0, right: 0,
              background: '#22c55e', borderRadius: '50%', width: 22, height: 22,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '2px solid var(--clr-surface)',
            }}>
              <Leaf size={12} color="white" />
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--clr-text-primary)' }}>
                {user.name}
              </h1>
              <span className="badge badge-green" style={{ fontSize: '0.7rem' }}>
                {user.role === 'admin' ? '🛡️ Admin' : user.role === 'shopowner' ? '🏪 Shop Owner' : '🌱 Member'}
              </span>
            </div>
            <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.875rem', margin: '0.375rem 0' }}>{user.email}</p>
            {user.bio && <p style={{ color: 'var(--clr-text-secondary)', fontSize: '0.875rem', margin: '0.375rem 0' }}>{user.bio}</p>}
            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.8125rem', color: 'var(--clr-text-muted)' }}>
                <strong style={{ color: 'var(--clr-text-primary)' }}>{userPosts.length}</strong> Posts
              </span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--clr-text-muted)' }}>
                <strong style={{ color: 'var(--clr-text-primary)' }}>{user.followersCount}</strong> Followers
              </span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--clr-text-muted)' }}>
                <strong style={{ color: 'var(--clr-text-primary)' }}>{user.followingCount}</strong> Following
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'GreenPoints Balance', value: user.points.toLocaleString(), sub: 'available to spend', icon: '🪙', color: '#fbbf24' },
          { label: 'Total Earned', value: user.totalEarned.toLocaleString(), sub: 'since joining', icon: '📈', color: '#4ade80' },
          { label: 'CO₂ Saved', value: `${user.co2Saved}kg`, sub: 'total impact', icon: '🌍', color: '#34d399' },
          { label: 'Points Redeemed', value: user.totalSpent.toLocaleString(), sub: 'in rewards', icon: '🎁', color: '#a78bfa' },
        ].map(stat => (
          <div key={stat.label} className="stat-card">
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800, color: stat.color }}>
              {stat.value}
            </div>
            <div style={{ fontWeight: 600, fontSize: '0.8rem', color: 'var(--clr-text-primary)', marginTop: '0.25rem' }}>{stat.label}</div>
            <div style={{ fontSize: '0.725rem', color: 'var(--clr-text-muted)' }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Level Progress */}
      <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Award size={18} color="#fbbf24" />
              <span style={{ fontWeight: 700, color: 'var(--clr-text-primary)', fontFamily: 'var(--font-heading)' }}>
                {level.title}
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--clr-text-muted)', marginTop: '0.25rem' }}>
              Level {level.level} · {level.nextLevel === Infinity ? 'Max level reached!' : `${level.nextLevel.toLocaleString()} pts to next level`}
            </div>
          </div>
          <span style={{ fontSize: '1.75rem' }}>{level.title.split(' ')[0]}</span>
        </div>
        <div style={{ height: 8, background: 'var(--clr-surface-3)', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{
            height: '100%', borderRadius: 4, width: `${level.progress}%`,
            background: 'linear-gradient(90deg, #16a34a, #34d399)',
            transition: 'width 0.8s ease',
          }} />
        </div>
        <div style={{ textAlign: 'right', fontSize: '0.725rem', color: 'var(--clr-text-muted)', marginTop: '0.375rem' }}>
          {level.progress}% to next level
        </div>
      </div>

      {/* Badges */}
      <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 700, color: 'var(--clr-text-primary)', marginBottom: '1rem' }}>
          🏅 Badges Earned
        </h2>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {user.badges.map(badge => (
            <span key={badge} className="badge badge-green" style={{ fontSize: '0.8rem', padding: '0.375rem 0.75rem' }}>
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Recent Posts */}
      {userPosts.length > 0 && (
        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 700, color: 'var(--clr-text-primary)', marginBottom: '1rem' }}>
            📝 My Recent Posts
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {userPosts.slice(0, 3).map(post => (
              <div key={post.id} style={{
                display: 'flex', gap: '0.875rem', alignItems: 'flex-start',
                padding: '0.75rem', background: 'var(--clr-surface-3)', borderRadius: 'var(--radius-md)',
              }}>
                {post.imageUrl && (
                  <img src={post.imageUrl} alt="" style={{ width: 52, height: 52, borderRadius: 'var(--radius-sm)', objectFit: 'cover', flexShrink: 0 }} />
                )}
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--clr-text-primary)' }}>{post.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--clr-text-muted)', marginTop: '0.2rem' }}>
                    ❤️ {post.likes.length} likes · 🪙 +{post.pointsAwarded} pts
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
