import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Fetch current user profile
  return Response.json({ message: 'Get user profile' });
}

export async function PUT(request: NextRequest) {
  // Update current user profile
  return Response.json({ message: 'Update user profile' });
}