'use client';

import { useState } from 'react';
import { getShops, type Shop } from '@/lib/mockData';
import { Star, CheckCircle, MapPin, X } from 'lucide-react';

export default function ShopsPage() {
  const shops = getShops();
  const [selected, setSelected] = useState<Shop | null>(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...Array.from(new Set(shops.map(s => s.category)))];
  const filtered = filter === 'All' ? shops : shops.filter(s => s.category === filter);

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      {/* Shop detail modal */}
      {selected && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: '1rem',
        }}>
          <div className="glass-card" style={{ maxWidth: 500, width: '100%', overflow: 'hidden', position: 'relative' }}>
            <button onClick={() => setSelected(null)} style={{
              position: 'absolute', top: '1rem', right: '1rem', zIndex: 1,
              background: 'rgba(0,0,0,0.5)', border: 'none', color: 'white', cursor: 'pointer',
              borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <X size={16} />
            </button>
            <div style={{ height: 180, overflow: 'hidden' }}>
              <img src={selected.coverImage} alt={selected.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '2rem' }}>{selected.logo}</span>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--clr-text-primary)' }}>
                      {selected.name}
                    </h2>
                    {selected.verified && <CheckCircle size={16} color="#22c55e" />}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--clr-text-muted)' }}>{selected.category}</div>
                </div>
                <div style={{ marginLeft: 'auto', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 900, color: '#4ade80' }}>
                    {selected.ecoScore}
                  </div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--clr-text-muted)' }}>Eco Score</div>
                </div>
              </div>
              <p style={{ color: 'var(--clr-text-secondary)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                {selected.description}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <MapPin size={14} color="var(--clr-text-muted)" />
                <span style={{ fontSize: '0.8rem', color: 'var(--clr-text-muted)' }}>{selected.address}, {selected.city}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {selected.tags.map(tag => (
                  <span key={tag} className="badge badge-green" style={{ fontSize: '0.7rem' }}>#{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--clr-text-primary)' }}>
          Eco Partner Shops 🏪
        </h1>
        <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
          Certified green businesses that accept your GreenPoints
        </p>
      </div>

      {/* Map placeholder */}
      <div style={{
        height: 140, borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem',
        background: 'linear-gradient(135deg, var(--clr-surface-2), var(--clr-surface-3))',
        border: '1px solid var(--clr-border)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: '0.5rem', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `radial-gradient(circle, rgba(22,163,74,0.08) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }} />
        <span style={{ fontSize: '2rem' }}>🗺️</span>
        <span style={{ color: 'var(--clr-text-muted)', fontSize: '0.875rem' }}>Interactive map — {shops.length} eco shops near you</span>
        <span style={{ fontSize: '0.75rem', color: 'var(--clr-text-muted)' }}>Map integration available in production</span>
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

      {/* Shop cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filtered.map(shop => (
          <div
            key={shop.id}
            className="glass-card glass-card-hover"
            style={{ overflow: 'hidden', cursor: 'pointer' }}
            onClick={() => setSelected(shop)}
          >
            <div style={{ display: 'flex', gap: 0 }}>
              <div style={{ width: 130, flexShrink: 0, overflow: 'hidden' }}>
                <img src={shop.coverImage} alt={shop.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '1rem', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>{shop.logo}</span>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'var(--clr-text-primary)' }}>
                          {shop.name}
                        </h3>
                        {shop.verified && <CheckCircle size={14} color="#22c55e" />}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--clr-text-muted)' }}>{shop.category}</div>
                    </div>
                  </div>
                  {/* Eco score */}
                  <div style={{
                    textAlign: 'center', padding: '0.375rem 0.625rem',
                    background: 'rgba(22,163,74,0.15)', borderRadius: 'var(--radius-md)',
                  }}>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1rem', color: '#4ade80' }}>
                      {shop.ecoScore}
                    </div>
                    <div style={{ fontSize: '0.6rem', color: 'var(--clr-text-muted)' }}>Eco Score</div>
                  </div>
                </div>

                <p style={{ fontSize: '0.8125rem', color: 'var(--clr-text-muted)', marginTop: '0.5rem', lineHeight: 1.5 }} className="truncate-2">
                  {shop.description}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.625rem', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Star size={13} color="#fbbf24" fill="#fbbf24" />
                    <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--clr-text-primary)' }}>{shop.rating}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--clr-text-muted)' }}>({shop.reviewCount})</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--clr-text-muted)', fontSize: '0.75rem' }}>
                    <MapPin size={12} />
                    {shop.city}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
