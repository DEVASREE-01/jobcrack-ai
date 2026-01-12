import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const BottomTabNavigation = ({ isQuizMode = false }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: 'Home',
      tooltip: 'View your progress and overview'
    },
    {
      label: 'Practice',
      path: '/quiz-interface',
      icon: 'Brain',
      tooltip: 'Take practice quizzes'
    },
    {
      label: 'Resources',
      path: '/resume-tips-templates',
      icon: 'FileText',
      tooltip: 'Resume tips and templates'
    },
    {
      label: 'Schedule',
      path: '/mock-interview-booking',
      icon: 'Calendar',
      tooltip: 'Book mock interviews'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const isActive = (path) => {
    if (path === '/quiz-interface') {
      return location.pathname === '/quiz-interface' || location.pathname === '/quiz-results';
    }
    return location.pathname === path;
  };

  if (isQuizMode) {
    return null;
  }

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-1000 bg-card border-t border-border md:hidden">
        <div className="flex items-center justify-around px-4 py-2">
          {navigationItems.map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`flex flex-col items-center justify-center min-w-0 flex-1 py-2 px-1 transition-micro hover-scale group ${
                  active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                }`}
                title={item.tooltip}
              >
                <div className={`p-1 rounded-lg transition-micro ${
                  active ? 'bg-primary/10' : 'group-hover:bg-muted'
                }`}>
                  <Icon 
                    name={item.icon} 
                    size={20} 
                    strokeWidth={active ? 2.5 : 2}
                  />
                </div>
                <span className={`text-xs mt-1 font-medium truncate ${
                  active ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop Horizontal Navigation */}
      <nav className="hidden md:flex fixed top-20 left-0 right-0 z-1000 bg-card/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex items-center space-x-8 py-4">
            {navigationItems.map((item) => {
              const active = isActive(item.path);
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavigation(item.path)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-micro hover-scale group ${
                    active 
                      ? 'text-primary bg-primary/10 font-medium' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                  title={item.tooltip}
                >
                  <Icon 
                    name={item.icon} 
                    size={18} 
                    strokeWidth={active ? 2.5 : 2}
                  />
                  <span className="text-sm font-medium">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
};

export default BottomTabNavigation;