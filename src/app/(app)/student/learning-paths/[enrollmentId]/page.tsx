import LearningPathDetail from '@/components/features/student/learning-paths/LearningPathDetail';

interface LearningPathDetailProps {
  params: {
    enrollmentId: string;
  };
}

export default function LearningPathDetailPage({ params }: LearningPathDetailProps) {
  return <LearningPathDetail enrollmentId={params.enrollmentId} />;
}