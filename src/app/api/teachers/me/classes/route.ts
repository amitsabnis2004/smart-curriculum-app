import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Get teacher classes
  return Response.json({ message: 'Get teacher classes' });
}