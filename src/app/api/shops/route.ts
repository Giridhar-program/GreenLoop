import { NextResponse } from 'next/server';
import { getShops } from '@/lib/mockData';

export async function GET() {
  return NextResponse.json({ shops: getShops() });
}
