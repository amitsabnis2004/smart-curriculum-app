import { useStudentSkills, useRecommendations, useStudentLearningPaths } from '@/hooks/use-skills';
import { Card } from '@/components/ui/Card';
import AIServiceStatus from '@/components/features/shared/AIServiceStatus';
import Link from 'next/link';

export default function StudentDashboardOverview() {
  const { data: skills = [] } = useStudentSkills();
  const { data: recommendations = [] } = useRecommendations();
  const { data: learningPaths = [] } = useStudentLearningPaths();

  const skillsByCategory = skills.reduce((acc, skill) => {
    const category = skill.skill.category;
    if (!acc[category]) acc[category] = [];
    acc[category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  const averageProgress = learningPaths.length > 0 
    ? Math.round(learningPaths.reduce((sum, path) => sum + path.progress, 0) / learningPaths.length)
    : 0;

  const pendingRecommendations = recommendations.filter(r => !r.isAccepted).length;

  return (
    <div className="space-y-6">
      {/* AI Service Status */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Learning Dashboard</h2>
        <AIServiceStatus />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-2xl font-bold text-blue-600">{skills.length}</div>
          <div className="text-sm text-gray-600">Skills Acquired</div>
        </Card>
        
        <Card className="p-4">
          <div className="text-2xl font-bold text-green-600">{learningPaths.length}</div>
          <div className="text-sm text-gray-600">Active Learning Paths</div>
        </Card>
        
        <Card className="p-4">
          <div className="text-2xl font-bold text-purple-600">{averageProgress}%</div>
          <div className="text-sm text-gray-600">Average Progress</div>
        </Card>
        
        <Card className="p-4">
          <div className="text-2xl font-bold text-orange-600">{pendingRecommendations}</div>
          <div className="text-sm text-gray-600">New Recommendations</div>
        </Card>
      </div>

      {/* Skills Overview */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Your Skills</h2>
          <Link href="/student/skills" className="text-blue-600 hover:text-blue-800 text-sm">
            Manage Skills →
          </Link>
        </div>
        
        {skills.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">No skills added yet.</p>
            <Link href="/student/skills">
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Add Your First Skill
              </button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
              <div key={category}>
                <h3 className="font-medium text-gray-700 mb-2">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <span
                      key={skill.id}
                      className={`inline-block px-3 py-1 rounded-full text-sm ${
                        skill.proficiencyLevel === 'advanced' 
                          ? 'bg-green-100 text-green-700'
                          : skill.proficiencyLevel === 'intermediate'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {skill.skill.name} ({skill.proficiencyLevel})
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Recent Recommendations */}
      {recommendations.length > 0 && (
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">AI Recommendations</h2>
            <Link href="/student/recommendations" className="text-blue-600 hover:text-blue-800 text-sm">
              View All →
            </Link>
          </div>
          
          <div className="space-y-3">
            {recommendations.slice(0, 3).map((rec) => (
              <div key={rec.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div>
                  <div className="font-medium">{rec.title}</div>
                  <div className="text-sm text-gray-600">{rec.description}</div>
                </div>
                {rec.isAccepted ? (
                  <span className="text-green-600 text-sm">✓ Accepted</span>
                ) : (
                  <span className="text-blue-600 text-sm">New</span>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Active Learning Paths */}
      {learningPaths.length > 0 && (
        <Card className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Active Learning Paths</h2>
            <Link href="/student/learning-paths" className="text-blue-600 hover:text-blue-800 text-sm">
              View All →
            </Link>
          </div>
          
          <div className="space-y-4">
            {learningPaths.slice(0, 2).map((path) => (
              <div key={path.id} className="border rounded p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-medium">{path.title}</h3>
                    <p className="text-sm text-gray-600">{path.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{path.progress}%</div>
                  </div>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${path.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}