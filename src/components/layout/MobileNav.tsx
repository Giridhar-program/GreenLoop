'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Home, Upload, User, Wallet, Gift, Store, Calculator } from 'lucide-react';

const MOBILE_NAV = [
  { href: '/feed', icon: Home, label: 'Feed' },
  { href: '/upload', icon: Upload, label: 'Post' },
  { href: '/wallet', icon: Wallet, label: 'Wallet' },
  { href: '/marketplace', icon: Gift, label: 'Rewards' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export default function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="mobile-nav">
      {MOBILE_NAV.map(({ href, icon: Icon, label }) => {
        const active = pathname === href;
        return (
          <Link key={href} href={href} style={{ textDecoration: 'none', flex: 1 }}>
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem',
              color: active ? '#4ade80' : 'var(--clr-text-muted)',
              fontSize: '0.65rem', fontWeight: active ? 700 : 400,
              transition: 'color 0.2s',
            }}>
              <Icon size={20} strokeWidth={active ? 2.5 : 2} />
              {label}
            </div>
          </Link>
        );
      })}
    </nav>
  );
}
