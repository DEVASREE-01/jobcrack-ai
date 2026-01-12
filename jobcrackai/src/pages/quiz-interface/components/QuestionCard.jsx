import React from 'react';
import Button from '../../../components/ui/Button';

const QuestionCard = ({ 
  question, 
  selectedAnswer, 
  onAnswerSelect, 
  isMarkedForReview,
  onMarkForReview 
}) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6 md:p-8">
      {/* Question Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-4">
            <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
              {question.category}
            </span>
            <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full">
              {question.difficulty}
            </span>
          </div>
          <h2 className="text-lg md:text-xl font-semibold text-foreground leading-relaxed">
            {question.text}
          </h2>
        </div>
        
        <Button
          variant={isMarkedForReview ? "warning" : "outline"}
          size="sm"
          iconName="Flag"
          onClick={onMarkForReview}
          className="ml-4 shrink-0"
        >
          {isMarkedForReview ? 'Marked' : 'Mark'}
        </Button>
      </div>

      {/* Code Block (if present) */}
      {question.codeBlock && (
        <div className="mb-6 bg-muted rounded-lg p-4 overflow-x-auto">
          <pre className="text-sm font-mono text-foreground whitespace-pre-wrap">
            <code>{question.codeBlock}</code>
          </pre>
        </div>
      )}

      {/* Answer Options */}
      <div className="space-y-3">
        {question.options.map((option, index) => {
          const optionLetter = String.fromCharCode(65 + index); // A, B, C, D
          const isSelected = selectedAnswer === option.id;
          
          return (
            <button
              key={option.id}
              onClick={() => onAnswerSelect(option.id)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 hover-scale ${
                isSelected
                  ? 'border-primary bg-primary/5 text-foreground'
                  : 'border-border bg-card hover:border-primary/50 hover:bg-muted/50 text-foreground'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${
                  isSelected
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {optionLetter}
                </div>
                <span className="text-sm md:text-base leading-relaxed">
                  {option.text}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Question Info */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Points: {question.points}</span>
          <span>Time: ~{question.estimatedTime} min</span>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;