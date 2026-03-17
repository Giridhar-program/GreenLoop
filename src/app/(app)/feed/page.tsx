'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getPosts, type Post, ECO_CATEGORIES, type EcoCategory } from '@/lib/mockData';
import { updateUserPoints, addTransaction, likePost } from '@/lib/mockData';
import { buildTransaction } from '@/lib/pointsEngine';
import { Heart, MessageCircle, Share2, Star, Leaf, CheckCircle, Plus, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function FeedPage() {
  const { user, updatePoints } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeCategory, setActiveCategory] = useState<EcoCategory | 'all'>('all');
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [pointsFlash, setPointsFlash] = useState<{ postId: string; amount: number } | null>(null);

  useEffect(() => {
    setPosts(getPosts());
    if (user) {
      const initialLiked = new Set(getPosts().filter(p => p.likes.includes(user.id)).map(p => p.id));
      setLikedPosts(initialLiked);
    }
  }, [user]);

  const filtered = activeCategory === 'all' ? posts : posts.filter(p => p.category === activeCategory);

  function handleLike(post: Post) {
    if (!user) return;
    const wasLiked = likedPosts.has(post.id);
    likePost(post.id, user.id);
    setPosts(getPosts());
    if (!wasLiked) {
      setLikedPosts(prev => new Set([...prev, post.id]));
      updateUserPoints(user.id, 5, 'earn');
      addTransaction(buildTransaction(user.id, 'earn', 5, 'Liked a post', 'post_like'));
      updatePoints(5, 'earn');
      setPointsFlash({ postId: post.id, amount: 5 });
      setTimeout(() => setPointsFlash(null), 1500);
    } else {
      setLikedPosts(prev => { const s = new Set(prev); s.delete(post.id); return s; });
    }
  }

  function timeAgo(dateStr: string) {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    const hrs = Math.floor(mins / 60);
    const days = Math.floor(hrs / 24);
    if (days > 0) return `${days}d ago`;
    if (hrs > 0) return `${hrs}h ago`;
    if (mins > 0) return `${mins}m ago`;
    return 'Just now';
  }

  const catInfo = (id: EcoCategory) => ECO_CATEGORIES.find(c => c.id === id);

  return (
    <div style={{ maxWidth: 680, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--clr-text-primary)' }}>
            Eco Feed 🌿
          </h1>
          <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Community actions making a real difference
          </p>
        </div>
        <Link href="/upload">
          <button className="btn-primary">
            <Plus size={16} />
            Post Action
          </button>
        </Link>
      </div>

      {/* Stats bar */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.75rem',
        marginBottom: '1.5rem',
      }}>
        {[
          { label: 'Posts Today', value: posts.length, icon: '📝' },
          { label: 'CO₂ Saved (kg)', value: posts.reduce((s, p) => s + p.co2Impact, 0).toFixed(1), icon: '🌍' },
          { label: 'Points Flowing', value: posts.reduce((s, p) => s + p.pointsAwarded, 0) + '+', icon: '🪙' },
        ].map(stat => (
          <div key={stat.label} style={{
            background: 'var(--clr-surface)', border: '1px solid var(--clr-border)',
            borderRadius: 'var(--radius-md)', padding: '0.875rem', textAlign: 'center',
          }}>
            <div style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{stat.icon}</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem', fontWeight: 700, color: '#4ade80' }}>{stat.value}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--clr-text-muted)' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Category filter */}
      <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', marginBottom: '1.5rem', scrollbarWidth: 'none' }}>
        <button
          onClick={() => setActiveCategory('all')}
          style={{
            padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)', fontSize: '0.8125rem', fontWeight: 600,
            background: activeCategory === 'all' ? '#16a34a' : 'var(--clr-surface)',
            color: activeCategory === 'all' ? 'white' : 'var(--clr-text-muted)',
            border: `1px solid ${activeCategory === 'all' ? '#16a34a' : 'var(--clr-border)'}`,
            cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s',
          }}
        >
          🌐 All
        </button>
        {ECO_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id === activeCategory ? 'all' : cat.id)}
            style={{
              padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)', fontSize: '0.8125rem', fontWeight: 600,
              background: activeCategory === cat.id ? cat.color + '30' : 'var(--clr-surface)',
              color: activeCategory === cat.id ? cat.color : 'var(--clr-text-muted)',
              border: `1px solid ${activeCategory === cat.id ? cat.color + '60' : 'var(--clr-border)'}`,
              cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s',
            }}
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filtered.map(post => {
          const cat = catInfo(post.category);
          const isLiked = likedPosts.has(post.id);
          const flash = pointsFlash?.postId === post.id;
          return (
            <article key={post.id} className="glass-card glass-card-hover" style={{ overflow: 'hidden', position: 'relative' }}>
              {/* Category tag */}
              <div style={{
                position: 'absolute', top: '1rem', right: '1rem', zIndex: 1,
              }}>
                <span className="badge badge-green" style={{ background: (cat?.color ?? '#22c55e') + '22', color: cat?.color, borderColor: (cat?.color ?? '#22c55e') + '44' }}>
                  {cat?.emoji} {cat?.label}
                </span>
              </div>

              {/* Post image */}
              {post.imageUrl && (
                <div style={{ height: 200, overflow: 'hidden', borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0' }}>
                  <img src={post.imageUrl} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}

              <div style={{ padding: '1.25rem' }}>
                {/* Author */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.875rem' }}>
                  <img src={post.userAvatar} alt={post.userName} style={{ width: 36, height: 36, borderRadius: '50%', border: '2px solid var(--clr-primary-700)' }} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--clr-text-primary)' }}>{post.userName}</div>
                    <div style={{ fontSize: '0.725rem', color: 'var(--clr-text-muted)' }}>{timeAgo(post.createdAt)}</div>
                  </div>
                  {post.verified && (
                    <CheckCircle size={16} color="#22c55e" style={{ marginLeft: 'auto' }} />
                  )}
                </div>

                {/* Content */}
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 700, color: 'var(--clr-text-primary)', marginBottom: '0.5rem' }}>
                  {post.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--clr-text-secondary)', lineHeight: 1.6, marginBottom: '0.875rem' }} className="truncate-2">
                  {post.content}
                </p>

                {/* Tags */}
                {post.tags.length > 0 && (
                  <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap', marginBottom: '0.875rem' }}>
                    {post.tags.map(t => (
                      <span key={t} style={{ fontSize: '0.725rem', color: 'var(--clr-text-muted)', background: 'var(--clr-surface-3)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-full)' }}>
                        #{t}
                      </span>
                    ))}
                  </div>
                )}

                {/* Impact row */}
                <div style={{
                  display: 'flex', gap: '1rem', padding: '0.625rem 0.875rem',
                  background: 'rgba(22,163,74,0.08)', borderRadius: 'var(--radius-md)',
                  marginBottom: '1rem', flexWrap: 'wrap',
                }}>
                  <span style={{ fontSize: '0.75rem', color: '#4ade80', fontWeight: 600 }}>
                    🪙 +{post.pointsAwarded} pts
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#34d399', fontWeight: 600 }}>
                    🌍 {post.co2Impact}kg CO₂ saved
                  </span>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <button
                    onClick={() => handleLike(post)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.375rem',
                      padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)',
                      background: isLiked ? 'rgba(239,68,68,0.15)' : 'var(--clr-surface-3)',
                      border: `1px solid ${isLiked ? 'rgba(239,68,68,0.3)' : 'var(--clr-border)'}`,
                      color: isLiked ? '#f87171' : 'var(--clr-text-muted)',
                      cursor: 'pointer', fontSize: '0.8125rem', fontWeight: 500,
                      transition: 'all 0.2s', position: 'relative',
                    }}
                  >
                    <Heart size={15} fill={isLiked ? '#f87171' : 'none'} />
                    {post.likes.length}
                    {flash && (
                      <span style={{
                        position: 'absolute', top: -24, left: '50%', transform: 'translateX(-50%)',
                        color: '#4ade80', fontSize: '0.75rem', fontWeight: 700,
                        animation: 'fadeSlideUp 1.5s ease forwards',
                        whiteSpace: 'nowrap', pointerEvents: 'none',
                      }}>
                        +5 pts!
                      </span>
                    )}
                  </button>

                  <button style={{
                    display: 'flex', alignItems: 'center', gap: '0.375rem',
                    padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)',
                    background: 'var(--clr-surface-3)', border: '1px solid var(--clr-border)',
                    color: 'var(--clr-text-muted)', cursor: 'pointer', fontSize: '0.8125rem',
                  }}>
                    <MessageCircle size={15} />
                    {post.comments.length}
                  </button>

                  <button style={{
                    display: 'flex', alignItems: 'center', gap: '0.375rem',
                    padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)',
                    background: 'var(--clr-surface-3)', border: '1px solid var(--clr-border)',
                    color: 'var(--clr-text-muted)', cursor: 'pointer', fontSize: '0.8125rem',
                    marginLeft: 'auto',
                  }}>
                    <Share2 size={15} />
                    Share
                  </button>
                </div>
              </div>
            </article>
          );
        })}

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--clr-text-muted)' }}>
            <Leaf size={40} style={{ margin: '0 auto 1rem', opacity: 0.4 }} />
            <p>No posts in this category yet. Be the first! 🌱</p>
          </div>
        )}
      </div>
    </div>
  );
}
