import SkillsManager from '@/components/features/student/skills/SkillsManager';

export default function StudentSkills() {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Skills Management</h1>
        <p className="text-gray-600 mt-2">
          Manage your skills profile and track your learning progress
        </p>
      </div>
      <SkillsManager />
    </div>
  );
}