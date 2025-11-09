import { NextResponse } from 'next/server';
import { MODELS } from '@/lib/constants';
import type { ModelsResponse } from '@/types';

export async function GET(): Promise<NextResponse<ModelsResponse>> {
  try {
    return NextResponse.json({ models: MODELS });
  } catch (error) {
    console.error('Error fetching models:', error);
    return NextResponse.json({ models: [] }, { status: 500 });
  }
}
