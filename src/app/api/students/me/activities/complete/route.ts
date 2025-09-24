import { NextRequest } from 'next/server';
import { getServerSession } from 'next-auth';
import { SkillsService } from '@/lib/skills-service';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { activityId, score } = body;

    if (!activityId) {
      return Response.json({ error: 'Activity ID is required' }, { status: 400 });
    }

    // Process activity completion and potentially award skills
    const result = await SkillsService.processActivityCompletion(
      session.user.email!,
      activityId,
      score
    );

    return Response.json({ 
      success: true,
      completion: result.completion,
      newSkills: result.newSkills,
      message: result.newSkills.length > 0 
        ? `Congratulations! You've earned ${result.newSkills.length} new skill(s)!`
        : 'Activity completed successfully!'
    });
  } catch (error) {
    console.error('Error processing activity completion:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}