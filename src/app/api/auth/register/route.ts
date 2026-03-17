import { NextResponse } from 'next/server';
import { getUserByEmail, addUser, type User } from '@/lib/mockData';

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();
    if (!name || !email || !password) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }
    if (getUserByEmail(email.toLowerCase())) {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
    }
    const newUser: User = {
      id: `u_${Date.now()}`,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: 'hashed_in_production',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}&backgroundColor=b6e3f4`,
      role: 'user',
      bio: '',
      points: 50,
      totalEarned: 50,
      totalSpent: 0,
      co2Saved: 0,
      joinedAt: new Date().toISOString(),
      badges: ['🌱 New Member'],
      followersCount: 0,
      followingCount: 0,
    };
    addUser(newUser);
    const token = Buffer.from(`${newUser.id}.${Date.now()}`).toString('base64');
    return NextResponse.json({ user: newUser, token }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
