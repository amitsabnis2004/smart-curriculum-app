import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Get public skills list
  return Response.json({ message: 'Get public skills' });
}