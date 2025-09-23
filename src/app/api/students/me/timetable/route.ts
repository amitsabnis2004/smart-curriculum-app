import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Get student timetable
  return Response.json({ message: 'Get student timetable' });
}

export async function POST(request: NextRequest) {
  // Enroll in class
  return Response.json({ message: 'Enroll in class' });
}