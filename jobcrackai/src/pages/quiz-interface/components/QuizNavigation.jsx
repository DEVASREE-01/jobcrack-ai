import React from 'react';
import Button from '../../../components/ui/Button';

const QuizNavigation = ({ 
  currentQuestion, 
  totalQuestions, 
  onPrevious, 
  onNext, 
  onSubmit,
  canGoBack,
  canGoNext,
  hasAnswered 
}) => {
  const isLastQuestion = currentQuestion === totalQuestions - 1;

  return (
    <div className="flex items-center justify-between pt-6 border-t border-border">
      {/* Previous Button */}
      <Button
        variant="outline"
        iconName="ChevronLeft"
        iconPosition="left"
        onClick={onPrevious}
        disabled={!canGoBack}
        className="min-w-[120px]"
      >
        Previous
      </Button>

      {/* Question Counter */}
      <div className="flex items-center space-x-4">
        <div className="text-center">
          <div className="text-sm text-muted-foreground">Question</div>
          <div className="text-lg font-semibold text-foreground">
            {currentQuestion + 1} of {totalQuestions}
          </div>
        </div>
      </div>

      {/* Next/Submit Button */}
      {isLastQuestion ? (
        <Button
          variant="success"
          iconName="Check"
          iconPosition="right"
          onClick={onSubmit}
          className="min-w-[120px]"
        >
          Submit Quiz
        </Button>
      ) : (
        <Button
          variant="default"
          iconName="ChevronRight"
          iconPosition="right"
          onClick={onNext}
          disabled={!canGoNext}
          className="min-w-[120px]"
        >
          Next
        </Button>
      )}
    </div>
  );
};

export default QuizNavigation;