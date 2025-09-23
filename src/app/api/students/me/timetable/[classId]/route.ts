import { NextRequest } from 'next/server';

interface RouteParams {
  params: {
    classId: string;
  };
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  // Unenroll from class
  return Response.json({ message: `Unenroll from class ${params.classId}` });
}