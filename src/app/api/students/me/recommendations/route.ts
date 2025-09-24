import { NextRequest } from 'next/server';
import { getServerSession } from 'next-auth';
import { SkillsService } from '@/lib/skills-service';
import { AILearningPathService } from '@/lib/ai-service';
import { Activity } from '@/lib/definitions';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get existing recommendations first
    let recommendations = await SkillsService.getStudentRecommendations(session.user.email!);
    
    // If no recent recommendations, generate new ones
    if (recommendations.length === 0 || 
        recommendations.every(r => 
          (Date.now() - r.createdAt.getTime()) > 7 * 24 * 60 * 60 * 1000 // 7 days
        )) {
      
      const currentSkills = await SkillsService.getStudentSkills(session.user.email!);
      const completedActivities: Activity[] = []; // Would fetch from database
      
      recommendations = await AILearningPathService.generateRecommendations(
        session.user.email!,
        currentSkills,
        completedActivities
      );
    }

    return Response.json({ recommendations });
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { action, recommendationId } = body;

    if (action === 'accept') {
      const recommendation = await SkillsService.acceptRecommendation(recommendationId);
      return Response.json({ recommendation });
    } else if (action === 'regenerate') {
      // Generate fresh recommendations
      const currentSkills = await SkillsService.getStudentSkills(session.user.email!);
      const completedActivities: Activity[] = []; // Would fetch from database
      
      const recommendations = await AILearningPathService.generateRecommendations(
        session.user.email!,
        currentSkills,
        completedActivities
      );

      return Response.json({ recommendations });
    }

    return Response.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Error processing recommendation action:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}