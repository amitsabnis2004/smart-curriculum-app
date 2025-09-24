import { NextRequest } from 'next/server';
import { getServerSession } from 'next-auth';
import { SkillsService } from '@/lib/skills-service';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const studentSkills = await SkillsService.getStudentSkills(session.user.email!);
    return Response.json({ skills: studentSkills });
  } catch (error) {
    console.error('Error fetching student skills:', error);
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
    const { skillId, proficiencyLevel, source = 'manual' } = body;

    if (!skillId || !proficiencyLevel) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const newSkill = await SkillsService.addStudentSkill(
      session.user.email!,
      skillId,
      proficiencyLevel,
      source
    );

    return Response.json({ skill: newSkill });
  } catch (error) {
    console.error('Error adding student skill:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { studentSkillId, proficiencyLevel } = body;

    if (!studentSkillId || !proficiencyLevel) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const updatedSkill = await SkillsService.updateStudentSkillProficiency(
      studentSkillId,
      proficiencyLevel
    );

    return Response.json({ skill: updatedSkill });
  } catch (error) {
    console.error('Error updating student skill:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}