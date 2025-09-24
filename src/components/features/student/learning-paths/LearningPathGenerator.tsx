import { useState } from 'react';
import { useStudentLearningPaths, useGenerateLearningPath, useAvailableSkills } from '@/hooks/use-skills';
import { CustomLearningPath, LearningPathGeneration } from '@/lib/definitions';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Spinner } from '@/components/ui/Spinner';

export default function LearningPathGenerator() {
  const [showGenerator, setShowGenerator] = useState(false);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [timeframe, setTimeframe] = useState<number>(12);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [learningStyle, setLearningStyle] = useState<'visual' | 'auditory' | 'kinesthetic' | 'mixed'>('mixed');
  const [skillSearch, setSkillSearch] = useState('');

  const { data: learningPaths = [], isLoading: pathsLoading } = useStudentLearningPaths();
  const { data: availableSkills = [] } = useAvailableSkills(skillSearch);
  const generateMutation = useGenerateLearningPath();

  const handleGeneratePath = async () => {
    if (selectedSkills.length === 0) return;

    const params: Omit<LearningPathGeneration, 'studentId'> = {
      targetSkills: selectedSkills,
      timeframe,
      difficultyPreference: difficulty,
      learningStyle
    };

    try {
      await generateMutation.mutateAsync(params);
      setShowGenerator(false);
      setSelectedSkills([]);
    } catch (error) {
      console.error('Error generating learning path:', error);
    }
  };

  const handleSkillToggle = (skillId: string) => {
    setSelectedSkills(prev => 
      prev.includes(skillId) 
        ? prev.filter(id => id !== skillId)
        : [...prev, skillId]
    );
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 50) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  if (pathsLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Spinner />
        <span className="ml-2">Loading learning paths...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Your Learning Paths</h2>
        <Button
          onClick={() => setShowGenerator(!showGenerator)}
          variant="secondary"
        >
          {showGenerator ? 'Cancel' : 'Create New Path'}
        </Button>
      </div>

      {/* AI Learning Path Generator */}
      {showGenerator && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Generate AI Learning Path</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Target Skills</label>
                <Input
                  type="text"
                  placeholder="Search skills..."
                  value={skillSearch}
                  onChange={(e) => setSkillSearch(e.target.value)}
                  className="mb-3"
                />
                
                <div className="max-h-48 overflow-y-auto border rounded">
                  {availableSkills.map((skill) => (
                    <div
                      key={skill.id}
                      onClick={() => handleSkillToggle(skill.id)}
                      className={`p-3 cursor-pointer hover:bg-gray-50 border-b ${
                        selectedSkills.includes(skill.id) ? 'bg-blue-50 border-blue-200' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">{skill.name}</div>
                          <div className="text-sm text-gray-500">{skill.category}</div>
                        </div>
                        {selectedSkills.includes(skill.id) && (
                          <span className="text-blue-600">✓</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {selectedSkills.length > 0 && (
                  <div className="mt-3">
                    <p className="text-sm font-medium mb-2">Selected Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedSkills.map((skillId) => {
                        const skill = availableSkills.find(s => s.id === skillId);
                        return skill ? (
                          <span
                            key={skillId}
                            onClick={() => handleSkillToggle(skillId)}
                            className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm cursor-pointer hover:bg-blue-200"
                          >
                            {skill.name} ×
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Timeframe ({timeframe} weeks)
                </label>
                <input
                  type="range"
                  min="4"
                  max="52"
                  value={timeframe}
                  onChange={(e) => setTimeframe(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>4 weeks</span>
                  <span>1 year</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Difficulty Preference</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as any)}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="easy">Easy - Gentle learning curve</option>
                  <option value="medium">Medium - Balanced challenge</option>
                  <option value="hard">Hard - Intensive learning</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Learning Style</label>
                <select
                  value={learningStyle}
                  onChange={(e) => setLearningStyle(e.target.value as any)}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="mixed">Mixed - Variety of formats</option>
                  <option value="visual">Visual - Diagrams, videos, images</option>
                  <option value="auditory">Auditory - Lectures, discussions</option>
                  <option value="kinesthetic">Kinesthetic - Hands-on practice</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <Button
              onClick={() => setShowGenerator(false)}
              variant="secondary"
            >
              Cancel
            </Button>
            <Button
              onClick={handleGeneratePath}
              disabled={selectedSkills.length === 0 || generateMutation.isPending}
            >
              {generateMutation.isPending ? 'Generating...' : 'Generate Learning Path'}
            </Button>
          </div>
        </Card>
      )}

      {/* Existing Learning Paths */}
      <div className="space-y-4">
        {learningPaths.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-gray-500 mb-4">No learning paths yet.</p>
            <p className="text-sm text-gray-400 mb-4">
              Create your first AI-generated learning path to get started!
            </p>
            <Button onClick={() => setShowGenerator(true)}>
              Create Learning Path
            </Button>
          </Card>
        ) : (
          learningPaths.map((path) => (
            <Card key={path.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{path.title}</h3>
                  <p className="text-gray-600 mb-3">{path.description}</p>
                  
                  {path.aiGenerated && (
                    <span className="inline-block px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                      🤖 AI Generated
                    </span>
                  )}
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">{path.progress}%</div>
                  <div className="text-sm text-gray-500">Complete</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div
                  className={`h-2 rounded-full ${getProgressColor(path.progress)}`}
                  style={{ width: `${path.progress}%` }}
                ></div>
              </div>

              {/* Target Skills */}
              {path.targetSkills && path.targetSkills.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Target Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {path.targetSkills.map((skill) => (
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

              {/* Activities Count */}
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{path.activities.length} activities</span>
                <span>
                  Est. completion: {new Date(path.estimatedCompletion).toLocaleDateString()}
                </span>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}