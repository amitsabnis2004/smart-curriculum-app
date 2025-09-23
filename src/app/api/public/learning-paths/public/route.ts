import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Get public learning paths
  return Response.json({ message: 'Get public learning paths' });
}