import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const QuizNavigationOverride = ({ 
  currentQuestion = 1, 
  totalQuestions = 10, 
  timeRemaining = '15:30',
  onExit,
  onPrevious,
  onNext,
  canGoBack = true,
  canGoNext = true,
  isLastQuestion = false
}) => {
  const navigate = useNavigate();
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const handleExitClick = () => {
    setShowExitConfirm(true);
  };

  const handleConfirmExit = () => {
    if (onExit) {
      onExit();
    } else {
      navigate('/dashboard');
    }
    setShowExitConfirm(false);
  };

  const handleCancelExit = () => {
    setShowExitConfirm(false);
  };

  const progressPercentage = (currentQuestion / totalQuestions) * 100;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-1002 bg-card border-b border-border">
        <div className="flex items-center justify-between h-16 px-4 md:px-6">
          {/* Left Section - Exit Button */}
          <button
            onClick={handleExitClick}
            className="flex items-center space-x-2 px-3 py-2 text-muted-foreground hover:text-foreground transition-micro hover-scale rounded-lg hover:bg-muted"
          >
            <Icon name="X" size={18} />
            <span className="hidden sm:inline text-sm font-medium">Exit Quiz</span>
          </button>

          {/* Center Section - Progress */}
          <div className="flex-1 max-w-md mx-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">
                Question {currentQuestion} of {totalQuestions}
              </span>
              <span className="text-sm font-mono text-muted-foreground">
                {Math.round(progressPercentage)}%
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          {/* Right Section - Timer */}
          <div className="flex items-center space-x-2 px-3 py-2 bg-accent/10 rounded-lg">
            <Icon name="Clock" size={18} className="text-accent" />
            <span className="font-mono text-sm font-medium text-accent">
              {timeRemaining}
            </span>
          </div>
        </div>

        {/* Navigation Controls - Mobile */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-border md:hidden">
          <button
            onClick={onPrevious}
            disabled={!canGoBack}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-micro ${
              canGoBack
                ? 'text-foreground hover:bg-muted hover-scale'
                : 'text-muted-foreground cursor-not-allowed opacity-50'
            }`}
          >
            <Icon name="ChevronLeft" size={18} />
            <span className="text-sm font-medium">Previous</span>
          </button>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-muted-foreground">
              {currentQuestion}/{totalQuestions}
            </span>
          </div>

          <button
            onClick={onNext}
            disabled={!canGoNext}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-micro ${
              canGoNext
                ? 'bg-primary text-primary-foreground hover:bg-primary/90 hover-scale'
                : 'bg-muted text-muted-foreground cursor-not-allowed'
            }`}
          >
            <span className="text-sm font-medium">
              {isLastQuestion ? 'Finish' : 'Next'}
            </span>
            <Icon name={isLastQuestion ? 'Check' : 'ChevronRight'} size={18} />
          </button>
        </div>
      </header>

      {/* Desktop Navigation Controls */}
      <div className="hidden md:flex fixed top-20 left-0 right-0 z-1001 bg-card/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between py-4">
            <button
              onClick={onPrevious}
              disabled={!canGoBack}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-micro ${
                canGoBack
                  ? 'text-foreground hover:bg-muted hover-scale'
                  : 'text-muted-foreground cursor-not-allowed opacity-50'
              }`}
            >
              <Icon name="ChevronLeft" size={18} />
              <span className="text-sm font-medium">Previous Question</span>
            </button>

            <div className="flex items-center space-x-6">
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Current Progress</p>
                <p className="text-sm font-medium text-foreground">
                  {currentQuestion} of {totalQuestions} questions
                </p>
              </div>
            </div>

            <button
              onClick={onNext}
              disabled={!canGoNext}
              className={`flex items-center space-x-2 px-6 py-2 rounded-lg transition-micro ${
                canGoNext
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90 hover-scale'
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
            >
              <span className="text-sm font-medium">
                {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
              </span>
              <Icon name={isLastQuestion ? 'Check' : 'ChevronRight'} size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-1100 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={handleCancelExit} />
          <div className="relative bg-card rounded-lg shadow-modal max-w-md w-full animate-scale-in">
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
                  <Icon name="AlertTriangle" size={20} className="text-warning" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Exit Quiz?</h3>
                  <p className="text-sm text-muted-foreground">
                    Your progress will be lost if you exit now.
                  </p>
                </div>
              </div>
              
              <div className="flex items-center justify-end space-x-3">
                <button
                  onClick={handleCancelExit}
                  className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg transition-micro hover-scale"
                >
                  Continue Quiz
                </button>
                <button
                  onClick={handleConfirmExit}
                  className="px-4 py-2 text-sm font-medium bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-lg transition-micro hover-scale"
                >
                  Exit Quiz
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QuizNavigationOverride;