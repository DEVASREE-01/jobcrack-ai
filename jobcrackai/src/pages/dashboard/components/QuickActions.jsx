import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const QuickActions = () => {
  const navigate = useNavigate();

  const handleScheduleInterview = () => {
    navigate('/mock-interview-booking');
  };

  const handleRandomQuiz = () => {
    navigate('/quiz-interface');
  };

  return (
    <div className="bg-card rounded-xl p-6 shadow-card mb-6">
      <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 border border-primary/20">
          <div className="mb-3">
            <h3 className="font-semibold text-foreground mb-1">Mock Interview</h3>
            <p className="text-sm text-muted-foreground">
              Practice with AI-powered mock interviews
            </p>
          </div>
          <Button 
            variant="default" 
            fullWidth 
            onClick={handleScheduleInterview}
            iconName="Calendar"
            iconPosition="left"
          >
            Schedule Now
          </Button>
        </div>

        <div className="bg-gradient-to-r from-accent/10 to-warning/10 rounded-lg p-4 border border-accent/20">
          <div className="mb-3">
            <h3 className="font-semibold text-foreground mb-1">Random Quiz</h3>
            <p className="text-sm text-muted-foreground">
              Test your knowledge with mixed questions
            </p>
          </div>
          <Button 
            variant="outline" 
            fullWidth 
            onClick={handleRandomQuiz}
            iconName="Shuffle"
            iconPosition="left"
          >
            Start Quiz
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;