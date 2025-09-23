import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // NextAuth.js will handle all auth operations
  return new Response('NextAuth handler', { status: 200 });
}

export async function POST(request: NextRequest) {
  // NextAuth.js will handle all auth operations
  return new Response('NextAuth handler', { status: 200 });
}