import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bot } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  
  // Check if user is admin (simple localStorage check)
  const isAdmin = localStorage.getItem('role') === 'admin';
  
  const navigationItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Find Employers', path: '/find-employers' },
    { name: 'Find Candidates', path: '/find-candidates' },
    { name: 'Matchmaking', path: '/matchmaking' },
    { name: 'Settings', path: '/settings' },
    ...(isAdmin ? [{ name: 'Admin', path: '/admin' }] : []),
  ];

  return (
    <div className="w-64 sidebar-gradient border-r border-gray-200 flex flex-col py-8 px-6 shadow-sm">
      {/* Logo */}
      <div className="mb-12">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-3 shadow-lg">
          <Bot className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-gray-800 text-xl font-semibold">RecruitAI</h2>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col space-y-2">
        {navigationItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={index}
              to={item.path}
              className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                isActive
                  ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-500 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100 hover:shadow-sm'
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Bottom spacing */}
      <div className="mt-auto"></div>
    </div>
  );
};

export default Sidebar;