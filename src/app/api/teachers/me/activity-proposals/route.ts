import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  // Create activity proposal
  return Response.json({ message: 'Create activity proposal' });
}