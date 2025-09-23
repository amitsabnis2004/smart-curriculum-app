import { NextRequest } from 'next/server';

interface RouteParams {
  params: {
    classId: string;
  };
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  // Get class roster
  return Response.json({ message: `Get roster for class ${params.classId}` });
}