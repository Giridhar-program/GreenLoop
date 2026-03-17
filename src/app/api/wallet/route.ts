import { NextResponse } from 'next/server';
import { getTransactions } from '@/lib/mockData';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  if (!userId) return NextResponse.json({ error: 'userId required.' }, { status: 400 });
  const transactions = getTransactions(userId);
  return NextResponse.json({ transactions });
}
