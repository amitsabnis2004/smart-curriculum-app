import { NextRequest } from 'next/server';

interface RouteParams {
  params: {
    enrollmentId: string;
    activityId: string;
  };
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  // Mark activity as complete
  return Response.json({ 
    message: `Mark activity ${params.activityId} complete in enrollment ${params.enrollmentId}` 
  });
}