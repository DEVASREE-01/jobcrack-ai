import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const CreateAccountSection = () => {
  const navigate = useNavigate();

  const handleCreateAccount = () => {
    // In a real app, this would navigate to signup page
    alert('Create account functionality would navigate to signup page');
  };

  return (
    <div className="w-full max-w-md text-center space-y-4">
      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-background text-muted-foreground">
            New to JobCrack.AI?
          </span>
        </div>
      </div>

      {/* Create Account Button */}
      <Button
        variant="outline"
        fullWidth
        onClick={handleCreateAccount}
        className="h-12"
      >
        Create Account
      </Button>

      {/* Additional Info */}
      <p className="text-xs text-muted-foreground">
        Join thousands of job seekers who have successfully prepared for their interviews with our comprehensive platform.
      </p>
    </div>
  );
};

export default CreateAccountSection;