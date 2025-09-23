import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Get activity proposals for admin review
  return Response.json({ message: 'Get activity proposals' });
}