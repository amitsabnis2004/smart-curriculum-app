import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  // Complete new user profile during onboarding
  return Response.json({ message: 'Complete user onboarding' });
}