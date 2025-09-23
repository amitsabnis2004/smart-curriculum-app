import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Get learning paths
  return Response.json({ message: 'Get learning paths' });
}

export async function POST(request: NextRequest) {
  // Enroll in public learning path
  return Response.json({ message: 'Enroll in public learning path' });
}