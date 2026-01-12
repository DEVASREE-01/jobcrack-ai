import React from 'react';

const QuizProgressBar = ({ 
  totalQuestions, 
  currentQuestion, 
  answeredQuestions, 
  markedQuestions 
}) => {
  const progressPercentage = ((currentQuestion + 1) / totalQuestions) * 100;
  const answeredPercentage = (answeredQuestions.length / totalQuestions) * 100;
  const markedPercentage = (markedQuestions.length / totalQuestions) * 100;

  return (
    <div className="w-full bg-muted rounded-full h-3 relative overflow-hidden">
      {/* Base progress */}
      <div
        className="bg-primary/30 h-full transition-all duration-300 ease-out"
        style={{ width: `${progressPercentage}%` }}
      />
      
      {/* Answered questions overlay */}
      <div
        className="absolute top-0 left-0 bg-success h-full transition-all duration-300 ease-out"
        style={{ width: `${answeredPercentage}%` }}
      />
      
      {/* Current position indicator */}
      <div
        className="absolute top-0 w-1 bg-primary h-full transition-all duration-300 ease-out"
        style={{ left: `${progressPercentage}%` }}
      />
      
      {/* Progress segments (visual grid) */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: totalQuestions - 1 }, (_, index) => (
          <div
            key={index}
            className="border-r border-background/20"
            style={{ width: `${100 / totalQuestions}%` }}
          />
        ))}
      </div>
    </div>
  );
};

export default QuizProgressBar;