interface LearningPathDetailProps {
  params: {
    enrollmentId: string;
  };
}

export default function LearningPathDetail({ params }: LearningPathDetailProps) {
  return (
    <div>
      <h1>Learning Path Detail</h1>
      <p>Learning path detail for enrollment ID: {params.enrollmentId}</p>
    </div>
  );
}