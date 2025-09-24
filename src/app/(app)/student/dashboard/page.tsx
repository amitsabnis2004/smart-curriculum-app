import StudentDashboardOverview from '@/components/features/student/dashboard/StudentDashboardOverview';

export default function StudentDashboard() {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Track your learning progress and discover new opportunities
        </p>
      </div>
      <StudentDashboardOverview />
    </div>
  );
}