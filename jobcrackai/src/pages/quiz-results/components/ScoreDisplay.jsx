import React from 'react';
import Icon from '../../../components/AppIcon';

const ScoreDisplay = ({ score, totalQuestions, percentage, grade, timeSpent }) => {
  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A': return 'text-success';
      case 'B': return 'text-primary';
      case 'C': return 'text-warning';
      case 'D': return 'text-accent';
      default: return 'text-destructive';
    }
  };

  const getGradeBackground = (grade) => {
    switch (grade) {
      case 'A': return 'bg-success/10';
      case 'B': return 'bg-primary/10';
      case 'C': return 'bg-warning/10';
      case 'D': return 'bg-accent/10';
      default: return 'bg-destructive/10';
    }
  };

  const circumference = 2 * Math.PI * 45;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-card rounded-lg shadow-card p-6 mb-6">
      <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
        {/* Score Circle */}
        <div className="relative flex items-center justify-center">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-muted opacity-20"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              className={getGradeColor(grade)}
              style={{
                strokeDasharray,
                strokeDashoffset,
                transition: 'stroke-dashoffset 1s ease-in-out'
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-foreground">{percentage}%</span>
            <span className={`text-lg font-semibold ${getGradeColor(grade)}`}>
              Grade {grade}
            </span>
          </div>
        </div>

        {/* Score Details */}
        <div className="flex-1 md:ml-8">
          <div className="text-center md:text-left mb-4">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {percentage >= 80 ? 'Excellent Work!' : percentage >= 60 ? 'Good Job!' : 'Keep Practicing!'}
            </h2>
            <p className="text-muted-foreground">
              You scored {score} out of {totalQuestions} questions correctly
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className={`${getGradeBackground(grade)} rounded-lg p-3 text-center`}>
              <div className={`text-2xl font-bold ${getGradeColor(grade)}`}>
                {score}
              </div>
              <div className="text-xs text-muted-foreground">Correct</div>
            </div>
            <div className="bg-destructive/10 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-destructive">
                {totalQuestions - score}
              </div>
              <div className="text-xs text-muted-foreground">Incorrect</div>
            </div>
            <div className="bg-muted rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-foreground">
                {totalQuestions}
              </div>
              <div className="text-xs text-muted-foreground">Total</div>
            </div>
            <div className="bg-accent/10 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-accent">
                {timeSpent}
              </div>
              <div className="text-xs text-muted-foreground">Time</div>
            </div>
          </div>
        </div>

        {/* Celebration Animation for High Scores */}
        {percentage >= 80 && (
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
            <div className="animate-bounce absolute top-4 left-4">
              <Icon name="Star" size={20} className="text-warning" />
            </div>
            <div className="animate-bounce absolute top-8 right-8" style={{ animationDelay: '0.2s' }}>
              <Icon name="Trophy" size={24} className="text-warning" />
            </div>
            <div className="animate-bounce absolute bottom-8 left-8" style={{ animationDelay: '0.4s' }}>
              <Icon name="Award" size={18} className="text-success" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScoreDisplay;