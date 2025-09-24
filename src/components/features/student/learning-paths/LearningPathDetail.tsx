import { useStudentLearningPaths } from '@/hooks/use-skills';
import { CustomLearningPath } from '@/lib/definitions';
import { Card } from '@/components/ui/Card';
import ActivityCard from '@/components/features/student/activities/ActivityCard';
import Link from 'next/link';

interface LearningPathDetailViewProps {
  enrollmentId: string;
}

export default function LearningPathDetailView({ enrollmentId }: LearningPathDetailViewProps) {
  const { data: learningPaths = [], isLoading } = useStudentLearningPaths();
  
  // In a real app, you'd fetch the specific learning path by enrollment ID
  // For demo purposes, we'll use the first learning path
  const learningPath = learningPaths.find(path => path.id === enrollmentId) || learningPaths[0];

  const handleActivityComplete = (activityId: string, newSkills: any[]) => {
    // Handle activity completion - update progress, show notifications, etc.
    console.log('Activity completed:', activityId, 'New skills:', newSkills);
    
    if (newSkills.length > 0) {
      // You could show a toast notification or modal here
      console.log('Congratulations! New skills acquired:', newSkills.map(s => s.skill.name).join(', '));
    }
  };

  if (isLoading) {
    return <div>Loading learning path...</div>;
  }

  if (!learningPath) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 mb-4">Learning path not found.</p>
        <Link href="/student/learning-paths">
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Back to Learning Paths
          </button>
        </Link>
      </div>
    );
  }

  const completedActivities = 0; // In real app, fetch from API
  const progressPercentage = learningPath.progress;

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <Link href="/student/learning-paths" className="text-blue-600 hover:text-blue-800">
            ← Back to Learning Paths
          </Link>
          {learningPath.aiGenerated && (
            <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
              🤖 AI Generated
            </span>
          )}
        </div>
        
        <h1 className="text-3xl font-bold mb-2">{learningPath.title}</h1>
        <p className="text-gray-600">{learningPath.description}</p>
      </div>

      {/* Progress Overview */}
      <Card className="p-6 mb-6">
        <div className="grid md:grid-cols-4 gap-4">
          <div>
            <div className="text-2xl font-bold text-blue-600">{progressPercentage}%</div>
            <div className="text-sm text-gray-600">Progress</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">{completedActivities}</div>
            <div className="text-sm text-gray-600">Completed Activities</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-orange-600">{learningPath.activities.length}</div>
            <div className="text-sm text-gray-600">Total Activities</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">
              {new Date(learningPath.estimatedCompletion).toLocaleDateString()}
            </div>
            <div className="text-sm text-gray-600">Est. Completion</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Overall Progress</span>
            <span>{progressPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-blue-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </Card>

      {/* Target Skills */}
      {learningPath.targetSkills && learningPath.targetSkills.length > 0 && (
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Target Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {learningPath.targetSkills.map((skill) => (
              <div key={skill.id} className="flex items-center p-3 bg-gray-50 rounded">
                <div>
                  <div className="font-medium">{skill.name}</div>
                  <div className="text-sm text-gray-500">{skill.category}</div>
                  {skill.description && (
                    <div className="text-xs text-gray-400 mt-1">{skill.description}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Current Skills */}
      {learningPath.currentSkills && learningPath.currentSkills.length > 0 && (
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Your Current Skills</h2>
          <div className="flex flex-wrap gap-2">
            {learningPath.currentSkills.map((studentSkill) => (
              <span
                key={studentSkill.id}
                className={`inline-block px-3 py-1 rounded-full text-sm ${
                  studentSkill.proficiencyLevel === 'advanced' 
                    ? 'bg-green-100 text-green-700'
                    : studentSkill.proficiencyLevel === 'intermediate'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-blue-100 text-blue-700'
                }`}
              >
                {studentSkill.skill.name} ({studentSkill.proficiencyLevel})
              </span>
            ))}
          </div>
        </Card>
      )}

      {/* Activities */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Learning Activities</h2>
        {learningPath.activities.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-gray-500">No activities available yet.</p>
            <p className="text-sm text-gray-400 mt-2">
              Activities will be added as the learning path is developed.
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {learningPath.activities.map((activity, index) => (
              <div key={activity.id} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold text-sm">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <ActivityCard
                    activity={activity}
                    isCompleted={false} // In real app, check completion status
                    onComplete={handleActivityComplete}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}