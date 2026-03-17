import { NextResponse } from 'next/server';
import { calculateCarbonFootprint, type CarbonInputs } from '@/lib/carbonCalculator';

export async function POST(request: Request) {
  try {
    const inputs: CarbonInputs = await request.json();
    const result = calculateCarbonFootprint(inputs);
    return NextResponse.json({ result });
  } catch {
    return NextResponse.json({ error: 'Invalid input.' }, { status: 400 });
  }
}
