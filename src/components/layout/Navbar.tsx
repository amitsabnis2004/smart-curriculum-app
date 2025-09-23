// import { UserNavMenu } from './UserNavMenu';

export function Navbar() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center">
          <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
        </div>
        {/* <UserNavMenu /> */}
        <div className="relative">
          <button className="flex items-center space-x-2 text-gray-700 hover:text-gray-900">
            <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
            <span>User Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}