import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  StudentSkill, 
  Skill, 
  AIRecommendation, 
  CustomLearningPath,
  LearningPathGeneration 
} from '@/lib/definitions';

// Hook for fetching student's skills
export function useStudentSkills() {
  return useQuery({
    queryKey: ['student', 'skills'],
    queryFn: async (): Promise<StudentSkill[]> => {
      const response = await fetch('/api/students/me/skills');
      if (!response.ok) throw new Error('Failed to fetch skills');
      const data = await response.json();
      return data.skills;
    },
  });
}

// Hook for fetching all available skills
export function useAvailableSkills(searchQuery?: string) {
  return useQuery({
    queryKey: ['skills', 'public', searchQuery],
    queryFn: async (): Promise<Skill[]> => {
      const url = searchQuery 
        ? `/api/public/skills?q=${encodeURIComponent(searchQuery)}`
        : '/api/public/skills';
      
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch skills');
      const data = await response.json();
      return data.skills;
    },
  });
}

// Hook for adding a skill to student profile
export function useAddStudentSkill() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      skillId: string;
      proficiencyLevel: 'beginner' | 'intermediate' | 'advanced';
      source?: 'assessment' | 'completion' | 'manual';
    }) => {
      const response = await fetch('/api/students/me/skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      
      if (!response.ok) throw new Error('Failed to add skill');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['student', 'skills'] });
    },
  });
}

// Hook for updating student skill proficiency
export function useUpdateStudentSkill() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      studentSkillId: string;
      proficiencyLevel: 'beginner' | 'intermediate' | 'advanced';
    }) => {
      const response = await fetch('/api/students/me/skills', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      
      if (!response.ok) throw new Error('Failed to update skill');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['student', 'skills'] });
    },
  });
}

// Hook for fetching AI recommendations
export function useRecommendations() {
  return useQuery({
    queryKey: ['student', 'recommendations'],
    queryFn: async (): Promise<AIRecommendation[]> => {
      const response = await fetch('/api/students/me/recommendations');
      if (!response.ok) throw new Error('Failed to fetch recommendations');
      const data = await response.json();
      return data.recommendations;
    },
  });
}

// Hook for accepting a recommendation
export function useAcceptRecommendation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (recommendationId: string) => {
      const response = await fetch('/api/students/me/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'accept', recommendationId }),
      });
      
      if (!response.ok) throw new Error('Failed to accept recommendation');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['student', 'recommendations'] });
    },
  });
}

// Hook for regenerating recommendations
export function useRegenerateRecommendations() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/students/me/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'regenerate' }),
      });
      
      if (!response.ok) throw new Error('Failed to regenerate recommendations');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['student', 'recommendations'] });
    },
  });
}

// Hook for fetching student's learning paths
export function useStudentLearningPaths() {
  return useQuery({
    queryKey: ['student', 'learning-paths'],
    queryFn: async (): Promise<CustomLearningPath[]> => {
      const response = await fetch('/api/students/me/learning-paths');
      if (!response.ok) throw new Error('Failed to fetch learning paths');
      const data = await response.json();
      return data.learningPaths;
    },
  });
}

// Hook for generating AI learning path
export function useGenerateLearningPath() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: Omit<LearningPathGeneration, 'studentId'>) => {
      const response = await fetch('/api/students/me/learning-paths', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'generate', ...params }),
      });
      
      if (!response.ok) throw new Error('Failed to generate learning path');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['student', 'learning-paths'] });
    },
  });
}

// Hook for enrolling in a public learning path
export function useEnrollInLearningPath() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (learningPathId: string) => {
      const response = await fetch('/api/students/me/learning-paths', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'enroll', learningPathId }),
      });
      
      if (!response.ok) throw new Error('Failed to enroll in learning path');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['student', 'learning-paths'] });
    },
  });
}

// Hook for completing activities
export function useCompleteActivity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { activityId: string; score?: number }) => {
      const response = await fetch('/api/students/me/activities/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      
      if (!response.ok) throw new Error('Failed to complete activity');
      return response.json();
    },
    onSuccess: () => {
      // Invalidate relevant queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['student', 'skills'] });
      queryClient.invalidateQueries({ queryKey: ['student', 'learning-paths'] });
      queryClient.invalidateQueries({ queryKey: ['student', 'recommendations'] });
    },
  });
}