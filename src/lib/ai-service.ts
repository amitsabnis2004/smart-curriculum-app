import { openai } from '@ai-sdk/openai';
import { generateObject, generateText } from 'ai';
import { z } from 'zod';
import { HuggingFaceAIService } from './huggingface-ai-service';
import { 
  Skill, 
  StudentSkill, 
  AIRecommendation, 
  CustomLearningPath, 
  SkillGap, 
  LearningPathGeneration,
  Activity 
} from './definitions';

const model = openai('gpt-4o-mini');

// Check which AI service to use based on available API keys
const useHuggingFace = process.env.HUGGINGFACE_API_KEY && !process.env.OPENAI_API_KEY;
const useOpenAI = process.env.OPENAI_API_KEY;

// Schema for AI-generated learning path
const learningPathSchema = z.object({
  title: z.string(),
  description: z.string(),
  activities: z.array(z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum(['video', 'reading', 'quiz', 'assignment', 'project']),
    estimatedDuration: z.number(),
    skills: z.array(z.string()),
    content: z.string(),
  })),
  estimatedTotalHours: z.number(),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  reasoning: z.string(),
});

// Schema for skill gap analysis
const skillGapSchema = z.object({
  gaps: z.array(z.object({
    skillName: z.string(),
    currentLevel: z.enum(['none', 'beginner', 'intermediate', 'advanced']),
    targetLevel: z.enum(['beginner', 'intermediate', 'advanced']),
    priority: z.enum(['low', 'medium', 'high']),
    reasoning: z.string(),
  })),
  recommendations: z.array(z.string()),
});

export class AILearningPathService {
  /**
   * Analyze skill gaps between current and target skills
   */
  static async analyzeSkillGaps(
    currentSkills: StudentSkill[],
    targetSkills: Skill[]
  ): Promise<SkillGap[]> {
    // Use Hugging Face if available, otherwise OpenAI
    if (useHuggingFace) {
      return HuggingFaceAIService.analyzeSkillGaps(currentSkills, targetSkills);
    }
    
    if (!useOpenAI) {
      console.warn('No AI API key available, using fallback analysis');
      return this.fallbackSkillGapAnalysis(currentSkills, targetSkills);
    }

    try {
      const currentSkillsText = currentSkills.map(s => 
        `${s.skill.name} (${s.proficiencyLevel}) in ${s.skill.category}`
      ).join(', ');

      const targetSkillsText = targetSkills.map(s => 
        `${s.name} in ${s.category}${s.level ? ` (target: ${s.level})` : ''}`
      ).join(', ');

      const { object } = await generateObject({
        model,
        schema: skillGapSchema,
        prompt: `
          Analyze the skill gaps for a student learning path.
          
          Current Skills: ${currentSkillsText || 'None'}
          Target Skills: ${targetSkillsText}
          
          Identify gaps between current and target skills, prioritize them, and provide reasoning.
          Consider skill prerequisites and learning progression.
        `,
      });

      // Convert AI response to SkillGap objects
      return object.gaps.map(gap => ({
        skillId: targetSkills.find(s => s.name.toLowerCase().includes(gap.skillName.toLowerCase()))?.id || '',
        skill: targetSkills.find(s => s.name.toLowerCase().includes(gap.skillName.toLowerCase())) || {
          id: '',
          name: gap.skillName,
          category: 'Unknown',
        },
        currentLevel: gap.currentLevel,
        targetLevel: gap.targetLevel,
        priority: gap.priority,
        suggestedActivities: [], // Will be populated by generateLearningPath
      }));
    } catch (error) {
      console.error('Error analyzing skill gaps:', error);
      throw new Error('Failed to analyze skill gaps');
    }
  }

  /**
   * Generate a personalized learning path using AI
   */
  static async generateLearningPath(params: LearningPathGeneration): Promise<{
    path: Partial<CustomLearningPath>,
    activities: Partial<Activity>[],
    reasoning: string
  }> {
    // Use Hugging Face if available, otherwise OpenAI
    if (useHuggingFace) {
      return HuggingFaceAIService.generateLearningPath(params);
    }
    
    if (!useOpenAI) {
      console.warn('No AI API key available, using fallback generation');
      const availableSkills = await this.getAvailableSkills();
      const targetSkills = availableSkills.filter(s => params.targetSkills.includes(s.id));
      return this.fallbackLearningPathGeneration(params, targetSkills);
    }

    try {
      // Get available skills data (in real app, this would come from database)
      const availableSkills = await this.getAvailableSkills();
      const targetSkillsData = availableSkills.filter(s => 
        params.targetSkills.includes(s.id)
      );

      const targetSkillsText = targetSkillsData.map(s => 
        `${s.name} in ${s.category}`
      ).join(', ');

      const { object } = await generateObject({
        model,
        schema: learningPathSchema,
        prompt: `
          Create a personalized learning path for a student.
          
          Target Skills: ${targetSkillsText}
          Timeframe: ${params.timeframe} weeks
          Difficulty Preference: ${params.difficultyPreference}
          Learning Style: ${params.learningStyle || 'mixed'}
          
          Generate a structured learning path with:
          1. Logical progression of activities
          2. Variety of activity types (videos, readings, quizzes, assignments, projects)
          3. Appropriate difficulty level
          4. Realistic time estimates
          5. Clear skill development milestones
          
          Consider:
          - Prerequisites and skill dependencies
          - Different learning styles
          - Practical application opportunities
          - Assessment and practice activities
        `,
      });

      const activities: Partial<Activity>[] = object.activities.map(activity => ({
        title: activity.title,
        description: activity.description,
        type: activity.type,
        content: activity.content,
        estimatedDuration: activity.estimatedDuration,
        skills: targetSkillsData.filter(skill => 
          activity.skills.some(skillName => 
            skill.name.toLowerCase().includes(skillName.toLowerCase())
          )
        ),
      }));

      const path: Partial<CustomLearningPath> = {
        title: object.title,
        description: object.description,
        targetSkills: targetSkillsData,
        activities: activities as Activity[],
        aiGenerated: true,
        progress: 0,
        estimatedCompletion: new Date(Date.now() + params.timeframe * 7 * 24 * 60 * 60 * 1000),
      };

      return {
        path,
        activities,
        reasoning: object.reasoning,
      };
    } catch (error) {
      console.error('Error generating learning path:', error);
      throw new Error('Failed to generate learning path');
    }
  }

  /**
   * Generate skill-based recommendations for a student
   */
  static async generateRecommendations(
    studentId: string,
    currentSkills: StudentSkill[],
    completedActivities: Activity[]
  ): Promise<AIRecommendation[]> {
    // Use Hugging Face if available, otherwise OpenAI
    if (useHuggingFace) {
      return HuggingFaceAIService.generateRecommendations(studentId, currentSkills, completedActivities);
    }
    
    if (!useOpenAI) {
      console.warn('No AI API key available, using fallback recommendations');
      return this.fallbackRecommendations(studentId, currentSkills);
    }

    try {
      const currentSkillsText = currentSkills.map(s => 
        `${s.skill.name} (${s.proficiencyLevel})`
      ).join(', ');

      const completedActivitiesText = completedActivities.map(a => 
        `${a.title} (${a.type})`
      ).join(', ');

      const prompt = `
        Generate personalized learning recommendations for a student.
        
        Current Skills: ${currentSkillsText || 'None'}
        Recently Completed: ${completedActivitiesText || 'None'}
        
        Provide 3-5 recommendations that:
        1. Build upon existing skills
        2. Fill important skill gaps
        3. Offer career advancement opportunities
        4. Match current skill level and learning progression
        
        Include reasoning for each recommendation.
      `;

      const { text } = await generateText({
        model,
        prompt,
      });

      // Parse the text response into structured recommendations
      // In a production app, you'd use a more sophisticated parsing or structured generation
      const recommendations: AIRecommendation[] = this.parseRecommendationsFromText(
        text, 
        studentId
      );

      return recommendations;
    } catch (error) {
      console.error('Error generating recommendations:', error);
      throw new Error('Failed to generate recommendations');
    }
  }

  /**
   * Get available skills (mock data - in real app, this would query the database)
   */
  private static async getAvailableSkills(): Promise<Skill[]> {
    return [
      {
        id: '1',
        name: 'JavaScript',
        category: 'Programming',
        description: 'Modern JavaScript programming language',
        level: 'beginner',
        prerequisites: []
      },
      {
        id: '2',
        name: 'React',
        category: 'Frontend',
        description: 'React library for building user interfaces',
        level: 'intermediate',
        prerequisites: ['1']
      },
      {
        id: '3',
        name: 'Node.js',
        category: 'Backend',
        description: 'Server-side JavaScript runtime',
        level: 'intermediate',
        prerequisites: ['1']
      },
      {
        id: '4',
        name: 'TypeScript',
        category: 'Programming',
        description: 'Typed superset of JavaScript',
        level: 'intermediate',
        prerequisites: ['1']
      },
      {
        id: '5',
        name: 'Database Design',
        category: 'Data',
        description: 'Relational database design principles',
        level: 'intermediate',
        prerequisites: []
      },
      // Add more skills as needed
    ];
  }

  /**
   * Parse AI text response into structured recommendations
   */
  private static parseRecommendationsFromText(
    text: string, 
    studentId: string
  ): AIRecommendation[] {
    // Simple parsing - in production, use structured generation
    const lines = text.split('\n').filter(line => line.trim());
    const recommendations: AIRecommendation[] = [];
    
    let currentRec: Partial<AIRecommendation> = {};
    
    for (const line of lines) {
      if (line.includes('Recommendation') || line.match(/^\d+\./)) {
        if (currentRec.title) {
          recommendations.push({
            id: Math.random().toString(36).substr(2, 9),
            studentId,
            type: 'skill',
            difficulty: 'medium',
            confidence: 0.8,
            createdAt: new Date(),
            estimatedDuration: 20,
            targetSkills: [],
            ...currentRec
          } as AIRecommendation);
        }
        currentRec = {
          title: line.replace(/^\d+\.\s*/, '').replace(/Recommendation:\s*/, ''),
        };
      } else if (line.toLowerCase().includes('reason')) {
        currentRec.reasoning = line.replace(/Reason:\s*/i, '');
      } else if (currentRec.title && !currentRec.description) {
        currentRec.description = line;
      }
    }
    
    // Add the last recommendation
    if (currentRec.title) {
      recommendations.push({
        id: Math.random().toString(36).substr(2, 9),
        studentId,
        type: 'skill',
        difficulty: 'medium',
        confidence: 0.8,
        createdAt: new Date(),
        estimatedDuration: 20,
        targetSkills: [],
        ...currentRec
      } as AIRecommendation);
    }
    
    return recommendations;
  }

  /**
   * Fallback skill gap analysis when AI is not available
   */
  private static fallbackSkillGapAnalysis(
    currentSkills: StudentSkill[],
    targetSkills: Skill[]
  ): SkillGap[] {
    return targetSkills
      .filter(target => !currentSkills.some(current => current.skillId === target.id))
      .map(skill => ({
        skillId: skill.id,
        skill,
        currentLevel: 'none' as const,
        targetLevel: skill.level || 'intermediate' as const,
        priority: 'medium' as const,
        suggestedActivities: [],
      }));
  }

  /**
   * Fallback learning path generation
   */
  private static fallbackLearningPathGeneration(
    params: LearningPathGeneration,
    targetSkills: Skill[]
  ): {
    path: Partial<CustomLearningPath>,
    activities: Partial<Activity>[],
    reasoning: string
  } {
    const activities: Partial<Activity>[] = targetSkills.flatMap((skill) => [
      {
        title: `Introduction to ${skill.name}`,
        description: `Learn the basics of ${skill.name}`,
        type: 'reading' as const,
        content: `This is an introductory reading about ${skill.name}. You will learn the fundamental concepts and principles.`,
        estimatedDuration: 30,
        skills: [skill],
      },
      {
        title: `${skill.name} Practice Exercise`,
        description: `Hands-on practice with ${skill.name}`,
        type: 'assignment' as const,
        content: `Complete practical exercises to reinforce your understanding of ${skill.name}.`,
        estimatedDuration: 60,
        skills: [skill],
      },
      {
        title: `${skill.name} Assessment`,
        description: `Test your knowledge of ${skill.name}`,
        type: 'quiz' as const,
        content: `Assessment quiz covering key concepts in ${skill.name}.`,
        estimatedDuration: 20,
        skills: [skill],
      },
    ]);

    const path: Partial<CustomLearningPath> = {
      title: `Master ${targetSkills.map(s => s.name).join(' & ')}`,
      description: `A comprehensive learning path to develop skills in ${targetSkills.map(s => s.name).join(', ')}`,
      targetSkills,
      activities: activities as Activity[],
      aiGenerated: false, // Mark as template-generated
      progress: 0,
      estimatedCompletion: new Date(Date.now() + params.timeframe * 7 * 24 * 60 * 60 * 1000),
    };

    return {
      path,
      activities,
      reasoning: `This learning path was created using a structured template based on your selected skills. It includes a balanced mix of theory and practice to help you achieve your learning goals within ${params.timeframe} weeks.`,
    };
  }

  /**
   * Fallback recommendations
   */
  private static fallbackRecommendations(
    studentId: string,
    currentSkills: StudentSkill[]
  ): AIRecommendation[] {
    const recommendations: AIRecommendation[] = [];

    // Recommend advancing existing skills
    currentSkills
      .filter(skill => skill.proficiencyLevel !== 'advanced')
      .slice(0, 2)
      .forEach(skill => {
        const nextLevel = skill.proficiencyLevel === 'beginner' ? 'intermediate' : 'advanced';
        recommendations.push({
          id: Math.random().toString(36).substr(2, 9),
          studentId,
          type: 'skill',
          title: `Advance your ${skill.skill.name} skills`,
          description: `Take your ${skill.skill.name} skills to the ${nextLevel} level`,
          reasoning: `You have ${skill.proficiencyLevel} level ${skill.skill.name} skills. Advancing to ${nextLevel} level would enhance your capabilities.`,
          targetSkills: [skill.skill],
          estimatedDuration: 20,
          difficulty: 'medium',
          confidence: 0.8,
          createdAt: new Date(),
        });
      });

    // Add some default recommendations if no current skills
    if (currentSkills.length === 0) {
      recommendations.push({
        id: Math.random().toString(36).substr(2, 9),
        studentId,
        type: 'skill',
        title: 'Start with JavaScript',
        description: 'Begin your programming journey with JavaScript',
        reasoning: 'JavaScript is a versatile language perfect for beginners, used in both frontend and backend development.',
        targetSkills: [{
          id: '1',
          name: 'JavaScript',
          category: 'Programming',
          description: 'Modern JavaScript programming language'
        }],
        estimatedDuration: 25,
        difficulty: 'easy',
        confidence: 0.9,
        createdAt: new Date(),
      });
    }

    return recommendations;
  }
}