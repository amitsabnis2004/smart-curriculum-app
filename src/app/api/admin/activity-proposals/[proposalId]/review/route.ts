import { NextRequest } from 'next/server';

interface RouteParams {
  params: {
    proposalId: string;
  };
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  // Review activity proposal
  return Response.json({ message: `Review proposal ${params.proposalId}` });
}