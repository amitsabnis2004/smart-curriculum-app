import { NextRequest } from 'next/server';
import { getServerSession } from 'next-auth';
import { SkillsService } from '@/lib/skills-service';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    if (query) {
      // Search skills
      const skills = await SkillsService.searchSkills(query);
      return Response.json({ skills });
    } else {
      // Get all skills
      const skills = await SkillsService.getAllSkills();
      return Response.json({ skills });
    }
  } catch (error) {
    console.error('Error fetching skills:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}