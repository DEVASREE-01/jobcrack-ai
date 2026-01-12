import React from 'react';
import Icon from '../../../components/AppIcon';

const PerformanceBreakdown = ({ 
  correct, 
  incorrect, 
  unanswered, 
  totalQuestions, 
  timeSpent, 
  averageTimePerQuestion 
}) => {
  const stats = [
    {
      label: 'Correct Answers',
      value: correct,
      percentage: (correct / totalQuestions) * 100,
      icon: 'CheckCircle',
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20'
    },
    {
      label: 'Incorrect Answers',
      value: incorrect,
      percentage: (incorrect / totalQuestions) * 100,
      icon: 'XCircle',
      color: 'text-destructive',
      bgColor: 'bg-destructive/10',
      borderColor: 'border-destructive/20'
    },
    {
      label: 'Unanswered',
      value: unanswered,
      percentage: (unanswered / totalQuestions) * 100,
      icon: 'MinusCircle',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted',
      borderColor: 'border-muted'
    }
  ];

  return (
    <div className="bg-card rounded-lg shadow-card p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Performance Breakdown</h3>
        <div className="flex items-center space-x-2 text-muted-foreground">
          <Icon name="BarChart3" size={18} />
          <span className="text-sm">Detailed Analysis</span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`${stat.bgColor} ${stat.borderColor} border rounded-lg p-4 transition-micro hover-scale`}
          >
            <div className="flex items-center justify-between mb-3">
              <Icon name={stat.icon} size={24} className={stat.color} />
              <span className={`text-2xl font-bold ${stat.color}`}>
                {stat.value}
              </span>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">{stat.label}</p>
              <div className="w-full bg-background rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    stat.color.replace('text-', 'bg-')
                  }`}
                  style={{ width: `${stat.percentage}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                {stat.percentage.toFixed(1)}% of total
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Time Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
          <div className="flex items-center space-x-3 mb-2">
            <Icon name="Clock" size={20} className="text-accent" />
            <span className="font-medium text-foreground">Total Time</span>
          </div>
          <div className="text-2xl font-bold text-accent mb-1">{timeSpent}</div>
          <p className="text-xs text-muted-foreground">
            Time spent on this quiz
          </p>
        </div>

        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
          <div className="flex items-center space-x-3 mb-2">
            <Icon name="Timer" size={20} className="text-primary" />
            <span className="font-medium text-foreground">Avg. per Question</span>
          </div>
          <div className="text-2xl font-bold text-primary mb-1">{averageTimePerQuestion}</div>
          <p className="text-xs text-muted-foreground">
            Average time per question
          </p>
        </div>
      </div>
    </div>
  );
};

export default PerformanceBreakdown;