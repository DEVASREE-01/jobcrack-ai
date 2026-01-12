import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const AuthenticatedHeader = ({ user = null }) => {
  const navigate = useNavigate();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem('theme') || 'light';
  });

  // apply theme
  React.useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
    try { localStorage.setItem('theme', theme); } catch {}
  }, [theme]);

  const handleLogoClick = () => {
    navigate('/dashboard');
  };

  const handleProfileClick = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen);
  };

  const handleLogout = () => {
    // Clear auth info and redirect
    try { localStorage.removeItem('auth_user'); } catch {}
    navigate('/login-screen');
    setIsProfileMenuOpen(false);
  };

  const handleNotifications = () => {
    navigate('/notifications');
  };

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  const profileMenuItems = [
    { label: 'Profile Settings', icon: 'User', action: () => navigate('/profile-settings') },
    { label: 'Preferences', icon: 'Settings', action: () => navigate('/preferences') },
    { label: 'Help & Support', icon: 'HelpCircle', action: () => navigate('/help-support') },
    { label: 'Sign Out', icon: 'LogOut', action: handleLogout, variant: 'destructive' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-1001 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="flex items-center justify-between h-16 md:h-20 px-4 md:px-6">
        {/* Logo Section */}
        <button
          onClick={handleLogoClick}
          className="flex items-center space-x-3 transition-micro hover-scale group"
        >
          <div className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-primary rounded-lg group-hover:bg-primary/90 transition-micro">
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground"
              fill="currentColor"
            >
              <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
              <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg md:text-xl font-bold text-foreground group-hover:text-primary transition-micro">
              JobCrack.AI
            </h1>
            <p className="text-xs text-muted-foreground -mt-1">
              Interview Preparation
            </p>
          </div>
        </button>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button onClick={handleNotifications} className="relative p-2 text-muted-foreground hover:text-foreground transition-micro hover-scale rounded-lg hover:bg-muted">
            <Icon name="Bell" size={20} />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-card"></span>
          </button>

          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="p-2 text-muted-foreground hover:text-foreground transition-micro hover-scale rounded-lg hover:bg-muted">
            <Icon name={theme === 'dark' ? 'Moon' : 'Sun'} size={20} />
          </button>

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={handleProfileClick}
              className="flex items-center space-x-2 p-2 rounded-lg transition-micro hover-scale hover:bg-muted group"
            >
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon name="User" size={16} className="text-primary" />
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-foreground">
                  {user?.name || 'DEVASREE'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {user?.email || 'user@example.com'}
                </p>
              </div>
              <Icon 
                name="ChevronDown" 
                size={16} 
                className={`text-muted-foreground transition-micro ${
                  isProfileMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Profile Dropdown */}
            {isProfileMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-popover border border-border rounded-lg shadow-modal animate-scale-in">
                <div className="p-2">
                  {profileMenuItems.map((item, index) => (
                    <button
                      key={index}
                      onClick={item.action}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm transition-micro hover-scale ${
                        item.variant === 'destructive' ?'text-destructive hover:bg-destructive/10' :'text-popover-foreground hover:bg-muted'
                      }`}
                    >
                      <Icon name={item.icon} size={16} />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Click outside to close profile menu */}
      {isProfileMenuOpen && (
        <div
          className="fixed inset-0 z-1000"
          onClick={() => setIsProfileMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default AuthenticatedHeader;