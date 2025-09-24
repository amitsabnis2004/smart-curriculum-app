import { useRecommendations, useAcceptRecommendation, useRegenerateRecommendations } from '@/hooks/use-skills';
import { AIRecommendation } from '@/lib/definitions';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';
import AISetupHelper from '@/components/features/shared/AISetupHelper';
import AIServiceStatus from '@/components/features/shared/AIServiceStatus';

export default function RecommendationsPanel() {
  const { data: recommendations = [], isLoading, error } = useRecommendations();
  const acceptMutation = useAcceptRecommendation();
  const regenerateMutation = useRegenerateRecommendations();

  const handleAcceptRecommendation = async (recommendationId: string) => {
    try {
      await acceptMutation.mutateAsync(recommendationId);
    } catch (error) {
      console.error('Error accepting recommendation:', error);
    }
  };

  const handleRegenerateRecommendations = async () => {
    try {
      await regenerateMutation.mutateAsync();
    } catch (error) {
      console.error('Error regenerating recommendations:', error);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'skill': return '🎯';
      case 'learning_path': return '🛤️';
      case 'activity': return '📚';
      default: return '💡';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Spinner />
        <span className="ml-2">Loading recommendations...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-8">
        <p className="text-red-600 mb-4">Failed to load recommendations</p>
        <Button onClick={() => window.location.reload()}>Retry</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold">AI Recommendations</h2>
          <AIServiceStatus />
        </div>
        <Button
          onClick={handleRegenerateRecommendations}
          disabled={regenerateMutation.isPending}
          variant="secondary"
        >
          {regenerateMutation.isPending ? 'Generating...' : 'Refresh Recommendations'}
        </Button>
      </div>

      {/* AI Setup Helper - shown when in template mode */}
      <AISetupHelper />

      {recommendations.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-gray-500 mb-4">No recommendations available yet.</p>
          <p className="text-sm text-gray-400 mb-4">
            Add some skills to your profile or complete more activities to get personalized recommendations.
          </p>
          <Button onClick={handleRegenerateRecommendations}>
            Generate Recommendations
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4">
          {recommendations.map((recommendation) => (
            <Card key={recommendation.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getTypeIcon(recommendation.type)}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{recommendation.title}</h3>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(recommendation.difficulty)}`}>
                      {recommendation.difficulty}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">
                    {recommendation.estimatedDuration}h estimated
                  </div>
                  <div className="text-xs text-gray-400">
                    {Math.round(recommendation.confidence * 100)}% confidence
                  </div>
                </div>
              </div>

              <p className="text-gray-700 mb-4">{recommendation.description}</p>

              <div className="bg-blue-50 p-3 rounded-lg mb-4">
                <p className="text-sm text-blue-800">
                  <strong>Why this recommendation:</strong> {recommendation.reasoning}
                </p>
              </div>

              {recommendation.targetSkills && recommendation.targetSkills.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Target Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {recommendation.targetSkills.map((skill) => (
                      <span
                        key={skill.id}
                        className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-400">
                  Generated {new Date(recommendation.createdAt).toLocaleDateString()}
                </div>
                
                {recommendation.isAccepted ? (
                  <div className="flex items-center text-green-600">
                    <span className="text-sm">✓ Accepted</span>
                    {recommendation.acceptedAt && (
                      <span className="text-xs text-gray-500 ml-2">
                        on {new Date(recommendation.acceptedAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                ) : (
                  <Button
                    onClick={() => handleAcceptRecommendation(recommendation.id)}
                    disabled={acceptMutation.isPending}
                  >
                    {acceptMutation.isPending ? 'Accepting...' : 'Accept & Start'}
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      <div className="text-center text-sm text-gray-500">
        <p>Recommendations are generated based on your current skills, learning history, and career goals.</p>
      </div>
    </div>
  );
}