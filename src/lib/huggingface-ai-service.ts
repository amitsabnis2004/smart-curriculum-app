import { HfInference } from '@huggingface/inference';
import { 
  Skill, 
  StudentSkill, 
  AIRecommendation, 
  CustomLearningPath, 
  SkillGap, 
  LearningPathGeneration,
  Activity 
} from './definitions';

const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

export class HuggingFaceAIService {
  /**
   * Analyze skill gaps between current and target skills using Hugging Face
   */
  static async analyzeSkillGaps(
    currentSkills: StudentSkill[],
    targetSkills: Skill[]
  ): Promise<SkillGap[]> {
    try {
      const currentSkillsText = currentSkills.map(s => 
        `${s.skill.name} (${s.proficiencyLevel}) in ${s.skill.category}`
      ).join(', ');

      const targetSkillsText = targetSkills.map(s => 
        `${s.name} in ${s.category}${s.level ? ` (target: ${s.level})` : ''}`
      ).join(', ');

      const prompt = `
Analyze the skill gaps for a student learning path.

Current Skills: ${currentSkillsText || 'None'}
Target Skills: ${targetSkillsText}

Task: Identify gaps between current and target skills, prioritize them, and provide reasoning.
Consider skill prerequisites and learning progression.

Respond in JSON format:
{
  "gaps": [
    {
      "skillName": "skill name",
      "currentLevel": "none|beginner|intermediate|advanced",
      "targetLevel": "beginner|intermediate|advanced", 
      "priority": "low|medium|high",
      "reasoning": "explanation"
    }
  ],
  "recommendations": ["recommendation 1", "recommendation 2"]
}
`;

      const response = await hf.textGeneration({
        model: 'meta-llama/Llama-2-7b-chat-hf',
        inputs: prompt,
        parameters: {
          max_new_tokens: 500,
          temperature: 0.7,
          return_full_text: false
        }
      });

      // Parse the response and convert to SkillGap objects
      let parsedResponse;
      try {
        // Extract JSON from the response
        const jsonMatch = response.generated_text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedResponse = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('No valid JSON found in response');
        }
      } catch (parseError) {
        console.warn('Failed to parse AI response, using fallback');
        // Fallback analysis
        return this.fallbackSkillGapAnalysis(currentSkills, targetSkills);
      }

      return parsedResponse.gaps.map((gap: any) => ({
        skillId: targetSkills.find(s => s.name.toLowerCase().includes(gap.skillName.toLowerCase()))?.id || '',
        skill: targetSkills.find(s => s.name.toLowerCase().includes(gap.skillName.toLowerCase())) || {
          id: '',
          name: gap.skillName,
          category: 'Unknown',
        },
        currentLevel: gap.currentLevel,
        targetLevel: gap.targetLevel,
        priority: gap.priority,
        suggestedActivities: [],
      }));
    } catch (error) {
      console.error('Error analyzing skill gaps with Hugging Face:', error);
      // Fallback to rule-based analysis
      return this.fallbackSkillGapAnalysis(currentSkills, targetSkills);
    }
  }

  /**
   * Generate a personalized learning path using Hugging Face
   */
  static async generateLearningPath(params: LearningPathGeneration): Promise<{
    path: Partial<CustomLearningPath>,
    activities: Partial<Activity>[],
    reasoning: string
  }> {
    try {
      const availableSkills = await this.getAvailableSkills();
      const targetSkillsData = availableSkills.filter(s => 
        params.targetSkills.includes(s.id)
      );

      const targetSkillsText = targetSkillsData.map(s => 
        `${s.name} in ${s.category}`
      ).join(', ');

      const prompt = `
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

Respond in JSON format:
{
  "title": "Learning Path Title",
  "description": "Learning path description",
  "activities": [
    {
      "title": "Activity Title",
      "description": "Activity description",
      "type": "video|reading|quiz|assignment|project",
      "estimatedDuration": 60,
      "skills": ["skill1", "skill2"],
      "content": "Activity content or instructions"
    }
  ],
  "estimatedTotalHours": 40,
  "difficulty": "easy|medium|hard",
  "reasoning": "Why this path was chosen"
}
`;

      const response = await hf.textGeneration({
        model: 'meta-llama/Llama-2-7b-chat-hf',
        inputs: prompt,
        parameters: {
          max_new_tokens: 800,
          temperature: 0.7,
          return_full_text: false
        }
      });

      let parsedResponse;
      try {
        const jsonMatch = response.generated_text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsedResponse = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('No valid JSON found in response');
        }
      } catch (parseError) {
        console.warn('Failed to parse AI response, using fallback');
        return this.fallbackLearningPathGeneration(params, targetSkillsData);
      }

      const activities: Partial<Activity>[] = parsedResponse.activities.map((activity: any) => ({
        title: activity.title,
        description: activity.description,
        type: activity.type,
        content: activity.content,
        estimatedDuration: activity.estimatedDuration,
        skills: targetSkillsData.filter(skill => 
          activity.skills.some((skillName: string) => 
            skill.name.toLowerCase().includes(skillName.toLowerCase())
          )
        ),
      }));

      const path: Partial<CustomLearningPath> = {
        title: parsedResponse.title,
        description: parsedResponse.description,
        targetSkills: targetSkillsData,
        activities: activities as Activity[],
        aiGenerated: true,
        progress: 0,
        estimatedCompletion: new Date(Date.now() + params.timeframe * 7 * 24 * 60 * 60 * 1000),
      };

      return {
        path,
        activities,
        reasoning: parsedResponse.reasoning,
      };
    } catch (error) {
      console.error('Error generating learning path with Hugging Face:', error);
      // Fallback to template-based generation
      const availableSkills = await this.getAvailableSkills();
      const targetSkillsData = availableSkills.filter(s => 
        params.targetSkills.includes(s.id)
      );
      return this.fallbackLearningPathGeneration(params, targetSkillsData);
    }
  }

  /**
   * Generate skill-based recommendations using Hugging Face
   */
  static async generateRecommendations(
    studentId: string,
    currentSkills: StudentSkill[],
    completedActivities: Activity[]
  ): Promise<AIRecommendation[]> {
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

Format each recommendation as:
RECOMMENDATION: [Title]
DESCRIPTION: [Description]
REASON: [Reasoning]
---
`;

      const response = await hf.textGeneration({
        model: 'meta-llama/Llama-2-7b-chat-hf',
        inputs: prompt,
        parameters: {
          max_new_tokens: 600,
          temperature: 0.7,
          return_full_text: false
        }
      });

      const recommendations = this.parseRecommendationsFromText(
        response.generated_text, 
        studentId
      );

      return recommendations.length > 0 ? recommendations : this.fallbackRecommendations(studentId, currentSkills);
    } catch (error) {
      console.error('Error generating recommendations with Hugging Face:', error);
      return this.fallbackRecommendations(studentId, currentSkills);
    }
  }

  /**
   * Fallback skill gap analysis when AI fails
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
    const activities: Partial<Activity>[] = targetSkills.flatMap((skill, index) => [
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
      aiGenerated: true,
      progress: 0,
      estimatedCompletion: new Date(Date.now() + params.timeframe * 7 * 24 * 60 * 60 * 1000),
    };

    return {
      path,
      activities,
      reasoning: `This learning path was created based on your selected skills and preferences. It includes a balanced mix of theory and practice to help you achieve your learning goals within ${params.timeframe} weeks.`,
    };
  }

  /**
   * Fallback recommendations
   */
  private static fallbackRecommendations(
    studentId: string,
    currentSkills: StudentSkill[]
  ): AIRecommendation[] {
    const skillCategories = currentSkills.reduce((acc, skill) => {
      const category = skill.skill.category;
      if (!acc[category]) acc[category] = [];
      acc[category].push(skill);
      return acc;
    }, {} as Record<string, StudentSkill[]>);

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

    // Recommend complementary skills
    if (skillCategories['Programming']) {
      recommendations.push({
        id: Math.random().toString(36).substr(2, 9),
        studentId,
        type: 'learning_path',
        title: 'Learn Database Management',
        description: 'Complement your programming skills with database knowledge',
        reasoning: 'As a programmer, understanding databases is crucial for building complete applications.',
        targetSkills: [{
          id: 'db-skills',
          name: 'Database Management',
          category: 'Data',
          description: 'SQL and database design skills'
        }],
        estimatedDuration: 30,
        difficulty: 'medium',
        confidence: 0.75,
        createdAt: new Date(),
      });
    }

    return recommendations;
  }

  /**
   * Parse AI text response into structured recommendations
   */
  private static parseRecommendationsFromText(
    text: string, 
    studentId: string
  ): AIRecommendation[] {
    const recommendations: AIRecommendation[] = [];
    const sections = text.split('---').filter(section => section.trim());
    
    sections.forEach(section => {
      const lines = section.split('\n').filter(line => line.trim());
      let title = '', description = '', reasoning = '';
      
      lines.forEach(line => {
        if (line.includes('RECOMMENDATION:')) {
          title = line.replace('RECOMMENDATION:', '').trim();
        } else if (line.includes('DESCRIPTION:')) {
          description = line.replace('DESCRIPTION:', '').trim();
        } else if (line.includes('REASON:')) {
          reasoning = line.replace('REASON:', '').trim();
        }
      });
      
      if (title && description) {
        recommendations.push({
          id: Math.random().toString(36).substr(2, 9),
          studentId,
          type: 'skill',
          title,
          description,
          reasoning: reasoning || 'AI-generated recommendation based on your profile',
          targetSkills: [],
          estimatedDuration: 20,
          difficulty: 'medium',
          confidence: 0.7,
          createdAt: new Date(),
        });
      }
    });
    
    return recommendations;
  }

  /**
   * Get available skills (same as OpenAI version)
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
      {
        id: '6',
        name: 'Python',
        category: 'Programming',
        description: 'Python programming language',
        level: 'beginner',
        prerequisites: []
      },
      {
        id: '7',
        name: 'Machine Learning',
        category: 'Data Science',
        description: 'Machine learning concepts and algorithms',
        level: 'advanced',
        prerequisites: ['6']
      },
    ];
  }
}