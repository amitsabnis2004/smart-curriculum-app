import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Get student schedule
  return Response.json({ message: 'Get student schedule' });
}