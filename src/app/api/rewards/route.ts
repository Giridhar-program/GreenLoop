import { NextResponse } from 'next/server';
import { getRewards, decrementRewardStock } from '@/lib/mockData';

export async function GET() {
  return NextResponse.json({ rewards: getRewards() });
}

export async function POST(request: Request) {
  try {
    const { userId, rewardId, pointsCost } = await request.json();
    if (!userId || !rewardId || !pointsCost) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }
    const rewards = getRewards();
    const reward = rewards.find(r => r.id === rewardId);
    if (!reward) return NextResponse.json({ error: 'Reward not found.' }, { status: 404 });
    if (reward.stock <= 0) return NextResponse.json({ error: 'Reward is out of stock.' }, { status: 409 });
    decrementRewardStock(rewardId);
    const couponCode = `GL-${rewardId.toUpperCase()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    return NextResponse.json({ couponCode, reward, pointsSpent: pointsCost });
  } catch {
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
