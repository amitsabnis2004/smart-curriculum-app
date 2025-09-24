import { useState } from 'react';
import { useCompleteActivity } from '@/hooks/use-skills';
import { Activity } from '@/lib/definitions';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

import { StudentSkill } from '@/lib/definitions';

interface ActivityCardProps {
  activity: Activity;
  isCompleted?: boolean;
  onComplete?: (activityId: string, newSkills: StudentSkill[]) => void;
}

export default function ActivityCard({ activity, isCompleted = false, onComplete }: ActivityCardProps) {
  const [showContent, setShowContent] = useState(false);
  const [score, setScore] = useState<number>(0);
  const completeActivityMutation = useCompleteActivity();

  const handleComplete = async () => {
    try {
      const result = await completeActivityMutation.mutateAsync({
        activityId: activity.id,
        score: score > 0 ? score : undefined
      });
      
      if (result.newSkills && result.newSkills.length > 0) {
        // Show congratulations message or notification
        alert(result.message);
      }
      
      onComplete?.(activity.id, result.newSkills || []);
    } catch (error) {
      console.error('Error completing activity:', error);
      alert('Failed to complete activity. Please try again.');
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'video': return '🎥';
      case 'reading': return '📖';
      case 'quiz': return '❓';
      case 'assignment': return '📝';
      case 'project': return '🚀';
      default: return '📚';
    }
  };

  const getActivityTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-red-100 text-red-700';
      case 'reading': return 'bg-blue-100 text-blue-700';
      case 'quiz': return 'bg-yellow-100 text-yellow-700';
      case 'assignment': return 'bg-green-100 text-green-700';
      case 'project': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Card className={`p-4 ${isCompleted ? 'bg-green-50 border-green-200' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{getActivityIcon(activity.type)}</span>
          <div>
            <h3 className="font-semibold">{activity.title}</h3>
            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getActivityTypeColor(activity.type)}`}>
              {activity.type}
            </span>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-sm text-gray-500">
            {activity.estimatedDuration} min
          </div>
          {isCompleted && (
            <div className="text-green-600 font-medium text-sm">
              ✓ Completed
            </div>
          )}
        </div>
      </div>

      <p className="text-gray-600 mb-3">{activity.description}</p>

      {activity.skills && activity.skills.length > 0 && (
        <div className="mb-3">
          <p className="text-xs font-medium text-gray-700 mb-1">Skills you'll learn:</p>
          <div className="flex flex-wrap gap-1">
            {activity.skills.map((skill) => (
              <span
                key={skill.id}
                className="inline-block px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <Button
          onClick={() => setShowContent(!showContent)}
          variant="secondary"
          className="text-sm"
        >
          {showContent ? 'Hide Content' : 'View Content'}
        </Button>

        {!isCompleted && (
          <Button
            onClick={handleComplete}
            disabled={completeActivityMutation.isPending}
            className="text-sm"
          >
            {completeActivityMutation.isPending ? 'Completing...' : 'Mark Complete'}
          </Button>
        )}
      </div>

      {showContent && (
        <div className="mt-4 p-4 bg-gray-50 rounded">
          <div className="whitespace-pre-wrap text-sm">{activity.content}</div>
          
          {(activity.type === 'quiz' || activity.type === 'assignment') && !isCompleted && (
            <div className="mt-4">
              <label className="block text-sm font-medium mb-2">
                Score (optional, 0-100):
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={score}
                onChange={(e) => setScore(Number(e.target.value))}
                className="w-24 px-2 py-1 border rounded text-sm"
                placeholder="0"
              />
            </div>
          )}
        </div>
      )}
    </Card>
  );
}