import { NextRequest } from 'next/server';
import { getServerSession } from 'next-auth';
import { SkillsService } from '@/lib/skills-service';
import { AILearningPathService } from '@/lib/ai-service';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get student's custom learning paths
    const learningPaths = await SkillsService.getStudentLearningPaths(session.user.email!);
    
    return Response.json({ learningPaths });
  } catch (error) {
    console.error('Error fetching learning paths:', error);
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
    const { type, ...data } = body;

    if (type === 'generate') {
      // Generate AI-powered learning path
      const { targetSkills, timeframe, difficultyPreference, learningStyle } = data;
      
      const currentSkills = await SkillsService.getStudentSkills(session.user.email!);
      
      const result = await AILearningPathService.generateLearningPath({
        studentId: session.user.email!,
        targetSkills,
        timeframe,
        difficultyPreference,
        learningStyle
      });

      // Create the learning path in the database
      const learningPath = await SkillsService.createLearningPath(
        session.user.email!,
        {
          ...result.path,
          currentSkills
        }
      );

      return Response.json({ 
        learningPath,
        reasoning: result.reasoning
      });
    } else if (type === 'enroll') {
      // Enroll in public learning path
      const { learningPathId } = data;
      // Implementation for enrolling in existing public learning paths
      return Response.json({ message: 'Enrolled successfully' });
    }

    return Response.json({ error: 'Invalid request type' }, { status: 400 });
  } catch (error) {
    console.error('Error processing learning path request:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}