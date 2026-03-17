'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  Home, Upload, User, Wallet, Gift, Store,
  Calculator, LayoutDashboard, Leaf, LogOut
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/feed', icon: Home, label: 'Feed' },
  { href: '/upload', icon: Upload, label: 'Post Action' },
  { href: '/profile', icon: User, label: 'My Profile' },
  { href: '/wallet', icon: Wallet, label: 'Wallet' },
  { href: '/marketplace', icon: Gift, label: 'Rewards' },
  { href: '/shops', icon: Store, label: 'Eco Shops' },
  { href: '/carbon-calculator', icon: Calculator, label: 'Carbon Calc' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside className="app-sidebar">
      {/* Logo */}
      <Link href="/feed" style={{ textDecoration: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', padding: '0.5rem' }}>
          <div style={{
            width: 40, height: 40,
            background: 'linear-gradient(135deg, #16a34a, #059669)',
            borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.25rem',
          }}>
            <Leaf size={20} color="white" strokeWidth={2.5} />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.125rem', color: 'var(--clr-text-primary)' }}>
              GreenLoop
            </div>
            <div style={{ fontSize: '0.65rem', color: 'var(--clr-text-muted)', marginTop: -2 }}>
              Act Green. Earn More.
            </div>
          </div>
        </div>
      </Link>

      {/* User card */}
      {user && (
        <Link href="/profile" style={{ textDecoration: 'none' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.75rem',
            padding: '0.75rem', borderRadius: 'var(--radius-md)',
            background: 'var(--clr-surface-2)', border: '1px solid var(--clr-border)',
            marginBottom: '1.5rem', cursor: 'pointer', transition: 'all 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--clr-primary-700)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--clr-border)')}
          >
            <img src={user.avatar} alt={user.name} style={{ width: 32, height: 32, borderRadius: '50%' }} />
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--clr-text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user.name}
              </div>
              <div style={{ fontSize: '0.7rem', color: '#4ade80', fontWeight: 600 }}>
                🌿 {user.points.toLocaleString()} pts
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Navigation */}
      <nav style={{ flex: 1 }}>
        <div style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--clr-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem', paddingLeft: '0.5rem' }}>
          Navigation
        </div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
            const isActive = pathname === href || pathname.startsWith(href + '/');
            return (
              <li key={href}>
                <Link href={href} style={{ textDecoration: 'none' }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    padding: '0.625rem 0.75rem', borderRadius: 'var(--radius-md)',
                    background: isActive ? 'rgba(22, 163, 74, 0.15)' : 'transparent',
                    color: isActive ? '#4ade80' : 'var(--clr-text-muted)',
                    fontWeight: isActive ? 600 : 400,
                    fontSize: '0.875rem',
                    transition: 'all 0.2s',
                    borderLeft: isActive ? '2px solid #22c55e' : '2px solid transparent',
                    cursor: 'pointer',
                  }}
                    onMouseEnter={e => {
                      if (!isActive) {
                        e.currentTarget.style.background = 'var(--clr-surface-3)';
                        e.currentTarget.style.color = 'var(--clr-text-primary)';
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isActive) {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = 'var(--clr-text-muted)';
                      }
                    }}
                  >
                    <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                    {label}
                  </div>
                </Link>
              </li>
            );
          })}

          {/* Admin link */}
          {user?.role === 'admin' && (
            <li>
              <Link href="/admin" style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '0.625rem 0.75rem', borderRadius: 'var(--radius-md)',
                  background: pathname === '/admin' ? 'rgba(245, 158, 11, 0.1)' : 'transparent',
                  color: pathname === '/admin' ? '#fbbf24' : 'var(--clr-text-muted)',
                  fontSize: '0.875rem', transition: 'all 0.2s', cursor: 'pointer',
                  borderLeft: pathname === '/admin' ? '2px solid #f59e0b' : '2px solid transparent',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--clr-surface-3)'; e.currentTarget.style.color = '#fbbf24'; }}
                  onMouseLeave={e => { if (pathname !== '/admin') { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--clr-text-muted)'; } }}
                >
                  <LayoutDashboard size={18} />
                  Admin
                </div>
              </Link>
            </li>
          )}
        </ul>
      </nav>

      {/* Logout */}
      <button onClick={logout} className="btn-ghost" style={{ width: '100%', justifyContent: 'flex-start', marginTop: '1rem' }}>
        <LogOut size={16} />
        Sign Out
      </button>
    </aside>
  );
}
