'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { ECO_CATEGORIES, addPost, updateUserPoints, addTransaction, type EcoCategory, type Post } from '@/lib/mockData';
import { calculatePostPoints, CO2_IMPACT, buildTransaction } from '@/lib/pointsEngine';
import { Image, Tag, Leaf, Loader2, ArrowRight, Sparkles, MapPin, CheckCircle } from 'lucide-react';

const IMAGE_SUGGESTIONS = [
  'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
  'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&q=80',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
  'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80',
];

export default function UploadPage() {
  const { user, updatePoints } = useAuth();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<EcoCategory>('recycling');
  const [tagsInput, setTagsInput] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [selectedSuggestion, setSelectedSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [geoLocation, setGeoLocation] = useState<string | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  async function handleGeotag() {
    if (!navigator.geolocation) { setGeoError('Geolocation not supported.'); return; }
    setGeoLoading(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
            { headers: { 'Accept-Language': 'en' } }
          );
          const data = await res.json();
          const city = data.address?.city || data.address?.town || data.address?.village || data.address?.county || '';
          const country = data.address?.country || '';
          setGeoLocation(city && country ? `${city}, ${country}` : `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        } catch {
          setGeoLocation(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`);
        }
        setGeoLoading(false);
      },
      () => { setGeoError('Location access denied.'); setGeoLoading(false); }
    );
  }

  const previewPoints = user ? calculatePostPoints(category, !!(imageUrl || selectedSuggestion), content.length) : 0;
  const co2 = CO2_IMPACT[category] ?? 10;
  const catInfo = ECO_CATEGORIES.find(c => c.id === category);

  function handleImageSuggestion(url: string) {
    setSelectedSuggestion(url === selectedSuggestion ? null : url);
    setImageUrl('');
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    const finalImage = imageUrl || selectedSuggestion || '';
    const locationTag = geoLocation ?? undefined;
    const tags = tagsInput.split(',').map(t => t.trim().replace(/^#/, '')).filter(Boolean);
    const points = calculatePostPoints(category, !!finalImage, content.length);
    const post: Post = {
      id: `p_${Date.now()}`,
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      title: title.trim(),
      content: content.trim(),
      imageUrl: finalImage,
      category,
      tags,
      pointsAwarded: points,
      co2Impact: CO2_IMPACT[category] ?? 10,
      likes: [],
      comments: [],
      createdAt: new Date().toISOString(),
      verified: false,
    };
    addPost(post);
    updateUserPoints(user.id, points, 'earn');
    addTransaction(buildTransaction(user.id, 'earn', points, 'Posted eco action', 'post_create'));
    updatePoints(points, 'earn');
    setLoading(false);
    setSuccess(true);
    setTimeout(() => router.push('/feed'), 2000);
  }

  if (success) {
    return (
      <div style={{ maxWidth: 600, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: '#4ade80', marginBottom: '0.5rem' }}>
          Post Shared!
        </h2>
        <p style={{ color: 'var(--clr-text-muted)', marginBottom: '0.5rem' }}>+{previewPoints} GreenPoints earned 🪙</p>
        <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.875rem' }}>Redirecting to feed…</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: '0 auto' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--clr-text-primary)' }}>
          Share an Eco Action 🌱
        </h1>
        <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
          Inspire the community and earn GreenPoints for your impact
        </p>
      </div>

      {/* Points preview */}
      <div className="glass-card" style={{ padding: '1rem 1.25rem', marginBottom: '1.5rem', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={16} color="#fbbf24" />
          <span style={{ fontSize: '0.875rem', color: 'var(--clr-text-muted)' }}>You'll earn:</span>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, color: '#fbbf24' }}>+{previewPoints} pts</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.875rem', color: 'var(--clr-text-muted)' }}>CO₂ impact:</span>
          <span style={{ fontWeight: 700, color: '#4ade80', fontSize: '0.9rem' }}>{co2}kg saved 🌍</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {/* Category */}
        <div>
          <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--clr-text-secondary)', marginBottom: '0.625rem' }}>
            Category
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
            {ECO_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                style={{
                  padding: '0.625rem 0.25rem',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${category === cat.id ? cat.color + '80' : 'var(--clr-border)'}`,
                  background: category === cat.id ? cat.color + '20' : 'var(--clr-surface)',
                  color: category === cat.id ? cat.color : 'var(--clr-text-muted)',
                  cursor: 'pointer', transition: 'all 0.2s',
                  fontSize: '0.75rem', fontWeight: category === cat.id ? 700 : 400,
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '1.25rem', marginBottom: '0.2rem' }}>{cat.emoji}</div>
                <div style={{ lineHeight: 1.2 }}>{cat.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Title */}
        <div>
          <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--clr-text-secondary)', marginBottom: '0.375rem' }}>
            Title <span style={{ color: 'var(--clr-text-muted)', fontWeight: 400 }}>(required)</span>
          </label>
          <input
            className="input-base"
            placeholder="Describe your eco action in one line…"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            maxLength={120}
          />
        </div>

        {/* Content */}
        <div>
          <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--clr-text-secondary)', marginBottom: '0.375rem' }}>
            Details <span style={{ color: 'var(--clr-text-muted)', fontWeight: 400 }}>(more detail = more points)</span>
          </label>
          <textarea
            className="input-base"
            placeholder="Share what you did, why it matters, and any tips for others…"
            value={content}
            onChange={e => setContent(e.target.value)}
            required
            rows={5}
            style={{ resize: 'vertical', minHeight: 120 }}
          />
          <div style={{ textAlign: 'right', fontSize: '0.7rem', color: 'var(--clr-text-muted)', marginTop: '0.25rem' }}>
            {content.length} chars {content.length > 200 ? '✓ +15 bonus pts' : content.length > 100 ? '✓ +8 bonus pts' : '(write >100 for bonus)'}
          </div>
        </div>

        {/* Image suggestions */}
        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--clr-text-secondary)', marginBottom: '0.625rem' }}>
            <Image size={15} />
            Photo <span style={{ color: 'var(--clr-text-muted)', fontWeight: 400 }}>+20 pts for photos</span>
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '0.75rem' }}>
            {IMAGE_SUGGESTIONS.map((url, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleImageSuggestion(url)}
                style={{
                  height: 80, borderRadius: 'var(--radius-md)', overflow: 'hidden',
                  border: `2px solid ${selectedSuggestion === url ? '#22c55e' : 'var(--clr-border)'}`,
                  cursor: 'pointer', padding: 0, transition: 'border-color 0.2s',
                }}
              >
                <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>
            ))}
          </div>
          <input
            className="input-base"
            placeholder="Or paste an image URL…"
            value={imageUrl}
            onChange={e => { setImageUrl(e.target.value); setSelectedSuggestion(null); }}
          />
        </div>

        {/* Tags */}
        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--clr-text-secondary)', marginBottom: '0.375rem' }}>
            <Tag size={15} />
            Tags
          </label>
          <input
            className="input-base"
            placeholder="recycling, DIY, upcycle (comma separated)"
            value={tagsInput}
            onChange={e => setTagsInput(e.target.value)}
          />
        </div>

        {/* Geotag */}
        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--clr-text-secondary)', marginBottom: '0.5rem' }}>
            <MapPin size={15} />
            Geotag Location
            <span style={{ color: 'var(--clr-text-muted)', fontWeight: 400 }}>pin where this happened</span>
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={handleGeotag}
              disabled={geoLoading}
              className="btn-secondary"
              style={{ fontSize: '0.8125rem', padding: '0.5rem 1rem' }}
            >
              {geoLoading ? <Loader2 size={14} /> : <MapPin size={14} />}
              {geoLoading ? 'Detecting…' : geoLocation ? 'Re-detect' : 'Detect My Location'}
            </button>
            {geoLocation && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0.375rem',
                padding: '0.4rem 0.875rem', borderRadius: 'var(--radius-full)',
                background: 'rgba(22,163,74,0.15)', border: '1px solid rgba(22,163,74,0.3)',
                color: '#4ade80', fontSize: '0.8125rem', fontWeight: 600,
              }}>
                <CheckCircle size={13} />
                {geoLocation}
              </div>
            )}
            {geoError && (
              <span style={{ fontSize: '0.775rem', color: '#f87171' }}>{geoError}</span>
            )}
          </div>
          <div style={{ fontSize: '0.725rem', color: 'var(--clr-text-muted)', marginTop: '0.375rem' }}>
            Used only to show where the eco action happened on your post.
          </div>
        </div>

        <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', padding: '0.875rem', fontSize: '1rem' }}>
          {loading ? <Loader2 size={18} /> : <Leaf size={18} />}
          {loading ? 'Posting…' : `Share & Earn ${previewPoints} Points`}
          {!loading && <ArrowRight size={18} style={{ marginLeft: 'auto' }} />}
        </button>
      </form>
    </div>
  );
}
