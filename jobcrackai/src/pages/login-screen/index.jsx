import React from 'react';
import AppLogo from './components/AppLogo';
import LoginForm from './components/LoginForm';
import SocialLogin from './components/SocialLogin';
import CreateAccountSection from './components/CreateAccountSection';
import ThemeToggle from './components/ThemeToggle';

const LoginScreen = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
      
      {/* Theme Toggle */}
      <ThemeToggle />

      {/* Main Content */}
      <div className="relative w-full max-w-md">
        {/* Login Card */}
        <div className="bg-card border border-border rounded-2xl shadow-modal p-8">
          {/* App Logo and Branding */}
          <AppLogo />

          {/* Login Form */}
          <div className="space-y-6">
            <LoginForm />
            
            {/* Social Login Options */}
            <SocialLogin />
            
            {/* Create Account Section */}
            <CreateAccountSection />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} JobCrack.AI. All rights reserved.
          </p>
          <div className="flex items-center justify-center space-x-4 mt-2">
            <button className="text-xs text-muted-foreground hover:text-foreground transition-micro">
              Privacy Policy
            </button>
            <span className="text-xs text-muted-foreground">•</span>
            <button className="text-xs text-muted-foreground hover:text-foreground transition-micro">
              Terms of Service
            </button>
            <span className="text-xs text-muted-foreground">•</span>
            <button className="text-xs text-muted-foreground hover:text-foreground transition-micro">
              Support
            </button>
          </div>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-xl"></div>
      <div className="absolute top-1/2 left-4 w-16 h-16 bg-accent/10 rounded-full blur-lg"></div>
    </div>
  );
};

export default LoginScreen;