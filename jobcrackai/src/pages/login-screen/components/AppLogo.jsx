import React from 'react';
import Icon from '../../../components/AppIcon';

const AppLogo = () => {
  return (
    <div className="text-center space-y-4 mb-8">
      {/* Logo Icon */}
      <div className="flex justify-center">
        <div className="flex items-center justify-center w-16 h-16 bg-primary rounded-2xl shadow-card">
          <svg
            viewBox="0 0 24 24"
            className="w-8 h-8 text-primary-foreground"
            fill="currentColor"
          >
            <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
            <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" fill="none"/>
          </svg>
        </div>
      </div>

      {/* App Name and Tagline */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">
          JobCrack.AI
        </h1>
        <p className="text-muted-foreground text-sm">
          Master Your Interview Preparation
        </p>
      </div>

      {/* Welcome Message */}
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-foreground">
          Welcome Back
        </h2>
        <p className="text-sm text-muted-foreground">
          Sign in to continue your interview preparation journey
        </p>
      </div>
    </div>
  );
};

export default AppLogo;