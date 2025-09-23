import { NextRequest } from 'next/server';

interface RouteParams {
  params: {
    classId: string;
  };
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  // Manual attendance override
  return Response.json({ message: `Manual attendance for class ${params.classId}` });
}