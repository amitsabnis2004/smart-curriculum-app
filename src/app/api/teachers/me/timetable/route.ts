import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Get teacher timetable
  return Response.json({ message: 'Get teacher timetable' });
}