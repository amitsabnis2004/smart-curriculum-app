import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Get public activities list
  return Response.json({ message: 'Get public activities' });
}