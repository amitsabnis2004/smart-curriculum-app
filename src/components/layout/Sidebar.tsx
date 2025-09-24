import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Sidebar() {
  const pathname = usePathname();
  
  const isActive = (path: string) => pathname.startsWith(path);
  
  const studentNavItems = [
    { href: '/student/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/student/skills', label: 'Skills', icon: '🎯' },
    { href: '/student/learning-paths', label: 'Learning Paths', icon: '🛤️' },
    { href: '/student/recommendations', label: 'Recommendations', icon: '💡' },
    { href: '/student/schedule', label: 'Schedule', icon: '📅' },
    { href: '/student/timetable', label: 'Timetable', icon: '🗓️' },
    { href: '/student/profile', label: 'Profile', icon: '👤' },
  ];

  const teacherNavItems = [
    { href: '/teacher/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/teacher/classes', label: 'Classes', icon: '🏫' },
    { href: '/teacher/proposals', label: 'Proposals', icon: '📝' },
    { href: '/teacher/timetable', label: 'Timetable', icon: '🗓️' },
    { href: '/teacher/profile', label: 'Profile', icon: '👤' },
  ];

  const adminNavItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/admin/proposals', label: 'Proposals', icon: '📋' },
  ];

  const getNavItems = () => {
    if (pathname.startsWith('/student')) return studentNavItems;
    if (pathname.startsWith('/teacher')) return teacherNavItems;
    if (pathname.startsWith('/admin')) return adminNavItems;
    return [];
  };

  const navItems = getNavItems();

  return (
    <div className="bg-gray-800 text-white w-64 space-y-6 py-7 px-2 absolute inset-y-0 left-0 transform -translate-x-full md:relative md:translate-x-0 transition duration-200 ease-in-out">
      <h2 className="text-2xl font-semibold text-center">Smart Curriculum</h2>
      <nav>
        <div className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-2 rounded-lg transition-colors ${
                isActive(item.href)
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}