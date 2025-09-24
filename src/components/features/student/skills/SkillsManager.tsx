import { useState } from 'react';
import { useStudentSkills, useAvailableSkills, useAddStudentSkill, useUpdateStudentSkill } from '@/hooks/use-skills';
import { StudentSkill, Skill } from '@/lib/definitions';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

interface SkillsManagerProps {
  showAddSkill?: boolean;
}

export default function SkillsManager({ showAddSkill = true }: SkillsManagerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [proficiencyLevel, setProficiencyLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');

  const { data: studentSkills = [], isLoading: skillsLoading } = useStudentSkills();
  const { data: availableSkills = [], isLoading: availableLoading } = useAvailableSkills(searchQuery);
  const addSkillMutation = useAddStudentSkill();
  const updateSkillMutation = useUpdateStudentSkill();

  const handleAddSkill = async () => {
    if (!selectedSkill) return;

    try {
      await addSkillMutation.mutateAsync({
        skillId: selectedSkill.id,
        proficiencyLevel,
        source: 'manual'
      });
      setShowAddForm(false);
      setSelectedSkill(null);
      setProficiencyLevel('beginner');
    } catch (error) {
      console.error('Error adding skill:', error);
    }
  };

  const handleUpdateSkill = async (studentSkillId: string, newLevel: 'beginner' | 'intermediate' | 'advanced') => {
    try {
      await updateSkillMutation.mutateAsync({
        studentSkillId,
        proficiencyLevel: newLevel
      });
    } catch (error) {
      console.error('Error updating skill:', error);
    }
  };

  const skillsToAdd = availableSkills.filter(skill => 
    !studentSkills.some(studentSkill => studentSkill.skillId === skill.id)
  );

  if (skillsLoading) return <div>Loading skills...</div>;

  return (
    <div className="space-y-6">
      {/* Current Skills */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Your Skills</h3>
        {studentSkills.length === 0 ? (
          <p className="text-gray-500">No skills added yet. Add your first skill below!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {studentSkills.map((studentSkill) => (
              <Card key={studentSkill.id} className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium">{studentSkill.skill.name}</h4>
                  <span className="text-sm text-gray-500">{studentSkill.skill.category}</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{studentSkill.skill.description}</p>
                
                <div className="flex items-center justify-between">
                  <select
                    value={studentSkill.proficiencyLevel}
                    onChange={(e) => handleUpdateSkill(
                      studentSkill.id, 
                      e.target.value as 'beginner' | 'intermediate' | 'advanced'
                    )}
                    className="text-sm border rounded px-2 py-1"
                    disabled={updateSkillMutation.isPending}
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                  
                  <span className="text-xs text-gray-400">
                    Added {new Date(studentSkill.acquiredAt).toLocaleDateString()}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Add New Skill */}
      {showAddSkill && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Add New Skill</h3>
            <Button
              onClick={() => setShowAddForm(!showAddForm)}
              variant="secondary"
            >
              {showAddForm ? 'Cancel' : 'Add Skill'}
            </Button>
          </div>

          {showAddForm && (
            <Card className="p-4">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Search Skills</label>
                  <Input
                    type="text"
                    placeholder="Search for skills..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                {searchQuery && !availableLoading && (
                  <div>
                    <label className="block text-sm font-medium mb-2">Available Skills</label>
                    <div className="max-h-48 overflow-y-auto border rounded">
                      {skillsToAdd.length === 0 ? (
                        <p className="p-3 text-gray-500">No skills found</p>
                      ) : (
                        skillsToAdd.map((skill) => (
                          <div
                            key={skill.id}
                            onClick={() => setSelectedSkill(skill)}
                            className={`p-3 cursor-pointer hover:bg-gray-50 border-b ${
                              selectedSkill?.id === skill.id ? 'bg-blue-50' : ''
                            }`}
                          >
                            <div className="font-medium">{skill.name}</div>
                            <div className="text-sm text-gray-500">{skill.category}</div>
                            {skill.description && (
                              <div className="text-sm text-gray-600 mt-1">{skill.description}</div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {selectedSkill && (
                  <div>
                    <label className="block text-sm font-medium mb-2">Proficiency Level</label>
                    <select
                      value={proficiencyLevel}
                      onChange={(e) => setProficiencyLevel(e.target.value as any)}
                      className="w-full border rounded px-3 py-2"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                )}

                {selectedSkill && (
                  <div className="flex justify-end space-x-2">
                    <Button
                      onClick={() => {
                        setSelectedSkill(null);
                        setShowAddForm(false);
                      }}
                      variant="secondary"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleAddSkill}
                      disabled={addSkillMutation.isPending}
                    >
                      {addSkillMutation.isPending ? 'Adding...' : 'Add Skill'}
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}