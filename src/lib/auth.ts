// ============================================================
// Auth helpers — JWT-based (mock/localStorage for MVP)
// ============================================================

import { getUserByEmail, addUser, getUserById, USERS, type User, type UserRole } from './mockData';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  bio: string;
  points: number;
  totalEarned: number;
  totalSpent: number;
  co2Saved: number;
  badges: string[];
  followersCount: number;
  followingCount: number;
}

export interface LoginResult {
  success: boolean;
  user?: AuthUser;
  token?: string;
  error?: string;
}

// Simple token: base64(userId.timestamp) — use real JWT in production
function generateToken(userId: string): string {
  const payload = `${userId}.${Date.now()}`;
  return btoa(payload);
}

function decodeToken(token: string): string | null {
  try {
    const decoded = atob(token);
    return decoded.split('.')[0];
  } catch {
    return null;
  }
}

function toAuthUser(user: User): AuthUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    role: user.role,
    bio: user.bio,
    points: user.points,
    totalEarned: user.totalEarned,
    totalSpent: user.totalSpent,
    co2Saved: user.co2Saved,
    badges: user.badges,
    followersCount: user.followersCount,
    followingCount: user.followingCount,
  };
}

export function login(email: string, _password: string): LoginResult {
  const user = getUserByEmail(email.toLowerCase().trim());
  if (!user) {
    return { success: false, error: 'No account found with this email.' };
  }
  // In production: bcrypt.compare(_password, user.password)
  // For MVP, any password works for seeded users
  const token = generateToken(user.id);
  return { success: true, user: toAuthUser(user), token };
}

export function register(name: string, email: string, _password: string, avatar?: string): LoginResult {
  const existing = getUserByEmail(email.toLowerCase().trim());
  if (existing) {
    return { success: false, error: 'An account with this email already exists.' };
  }
  const newUser: User = {
    id: `u_${Date.now()}`,
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password: 'hashed_in_production',
    avatar: avatar ?? `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}&backgroundColor=b6e3f4`,
    role: 'user',
    bio: '',
    points: 50, // welcome bonus
    totalEarned: 50,
    totalSpent: 0,
    co2Saved: 0,
    joinedAt: new Date().toISOString(),
    badges: ['🌱 New Member'],
    followersCount: 0,
    followingCount: 0,
  };
  addUser(newUser);
  const token = generateToken(newUser.id);
  return { success: true, user: toAuthUser(newUser), token };
}

export function getUserFromToken(token: string): AuthUser | null {
  const userId = decodeToken(token);
  if (!userId) return null;
  const user = getUserById(userId);
  if (!user) return null;
  return toAuthUser(user);
}

// Refreshes user data from the store (call after point updates)
export function refreshUser(userId: string): AuthUser | null {
  const user = getUserById(userId);
  if (!user) return null;
  return toAuthUser(user);
}

// Quick login helpers for demo accounts
export const DEMO_ACCOUNTS = [
  { label: 'User (Aria)', email: 'aria@example.com', role: 'user' as UserRole },
  { label: 'Admin', email: 'admin@greenloop.io', role: 'admin' as UserRole },
  { label: 'Shop Owner', email: 'shop@ecomart.com', role: 'shopowner' as UserRole },
];
