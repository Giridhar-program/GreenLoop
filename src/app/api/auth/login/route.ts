import { NextResponse } from 'next/server';
import { getUserByEmail } from '@/lib/mockData';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }
    const user = getUserByEmail(email.toLowerCase().trim());
    if (!user) {
      return NextResponse.json({ error: 'No account found with this email.' }, { status: 401 });
    }
    // In production: verify bcrypt hash
    const token = Buffer.from(`${user.id}.${Date.now()}`).toString('base64');
    return NextResponse.json({
      user: {
        id: user.id, name: user.name, email: user.email,
        avatar: user.avatar, role: user.role, points: user.points,
        totalEarned: user.totalEarned, totalSpent: user.totalSpent,
        co2Saved: user.co2Saved, badges: user.badges,
      },
      token,
    });
  } catch {
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
