// Core TypeScript type definitions used throughout the app

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'teacher' | 'admin';
  profilePicture?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Student extends User {
  role: 'student';
  studentId: string;
  enrolledClasses: Class[];
  learningPaths: LearningPathEnrollment[];
}

export interface Teacher extends User {
  role: 'teacher';
  teacherId: string;
  teachingClasses: Class[];
  department?: string;
}

export interface Admin extends User {
  role: 'admin';
  adminId: string;
}

export interface Class {
  id: string;
  name: string;
  description: string;
  teacherId: string;
  teacher: Teacher;
  schedule: ClassSchedule[];
  students: Student[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ClassSchedule {
  id: string;
  classId: string;
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, etc.
  startTime: string;
  endTime: string;
  room?: string;
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  isPublic: boolean;
  activities: Activity[];
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'reading' | 'quiz' | 'assignment' | 'project';
  content: string;
  estimatedDuration: number; // in minutes
  skills: Skill[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  description?: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
  prerequisites?: string[]; // skill IDs
}

export interface LearningPathEnrollment {
  id: string;
  studentId: string;
  learningPathId: string;
  enrolledAt: Date;
  completedActivities: ActivityCompletion[];
  progress: number; // 0-100
}

export interface ActivityCompletion {
  id: string;
  enrollmentId: string;
  activityId: string;
  completedAt: Date;
  score?: number;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  classId: string;
  date: Date;
  status: 'present' | 'absent' | 'late';
  markedAt: Date;
  markedBy: string; // teacher or system
}

export interface ActivityProposal {
  id: string;
  title: string;
  description: string;
  proposedBy: string;
  status: 'pending' | 'approved' | 'rejected';
  reviewedBy?: string;
  reviewedAt?: Date;
  reviewNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// AI-powered skills and learning paths
export interface StudentSkill {
  id: string;
  studentId: string;
  skillId: string;
  skill: Skill;
  proficiencyLevel: 'beginner' | 'intermediate' | 'advanced';
  acquiredAt: Date;
  source: 'assessment' | 'completion' | 'manual';
}

export interface AIRecommendation {
  id: string;
  studentId: string;
  type: 'skill' | 'learning_path' | 'activity';
  title: string;
  description: string;
  reasoning: string; // AI explanation for the recommendation
  targetSkills: Skill[];
  estimatedDuration: number; // in hours
  difficulty: 'easy' | 'medium' | 'hard';
  confidence: number; // 0-1, AI confidence in recommendation
  createdAt: Date;
  isAccepted?: boolean;
  acceptedAt?: Date;
}

export interface CustomLearningPath {
  id: string;
  studentId: string;
  title: string;
  description: string;
  targetSkills: Skill[];
  currentSkills: StudentSkill[];
  activities: Activity[];
  aiGenerated: boolean;
  progress: number; // 0-100
  estimatedCompletion: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface SkillGap {
  skillId: string;
  skill: Skill;
  currentLevel: 'none' | 'beginner' | 'intermediate' | 'advanced';
  targetLevel: 'beginner' | 'intermediate' | 'advanced';
  priority: 'low' | 'medium' | 'high';
  suggestedActivities: Activity[];
}

export interface LearningPathGeneration {
  studentId: string;
  targetSkills: string[]; // skill IDs
  timeframe: number; // in weeks
  difficultyPreference: 'easy' | 'medium' | 'hard';
  learningStyle?: 'visual' | 'auditory' | 'kinesthetic' | 'mixed';
}