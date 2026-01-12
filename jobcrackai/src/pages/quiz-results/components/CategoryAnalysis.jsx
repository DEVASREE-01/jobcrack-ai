import React from 'react';
import Icon from '../../../components/AppIcon';

const CategoryAnalysis = ({ categoryPerformance, recommendations }) => {
  const getStrengthLevel = (percentage) => {
    if (percentage >= 80) return { level: 'Strong', color: 'text-success', bgColor: 'bg-success/10', icon: 'TrendingUp' };
    if (percentage >= 60) return { level: 'Good', color: 'text-primary', bgColor: 'bg-primary/10', icon: 'Minus' };
    if (percentage >= 40) return { level: 'Average', color: 'text-warning', bgColor: 'bg-warning/10', icon: 'TrendingDown' };
    return { level: 'Needs Work', color: 'text-destructive', bgColor: 'bg-destructive/10', icon: 'AlertTriangle' };
  };

  return (
    <div className="bg-card rounded-lg shadow-card p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Category-wise Analysis</h3>
        <div className="flex items-center space-x-2 text-muted-foreground">
          <Icon name="PieChart" size={18} />
          <span className="text-sm">Strength Indicators</span>
        </div>
      </div>

      {/* Category Performance */}
      <div className="space-y-4 mb-6">
        {categoryPerformance.map((category, index) => {
          const strength = getStrengthLevel(category.percentage);
          
          return (
            <div key={index} className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${strength.bgColor}`}>
                    <Icon name={category.icon} size={20} className={strength.color} />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{category.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {category.correct}/{category.total} questions
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2">
                    <Icon name={strength.icon} size={16} className={strength.color} />
                    <span className={`text-sm font-medium ${strength.color}`}>
                      {strength.level}
                    </span>
                  </div>
                  <p className="text-lg font-bold text-foreground">
                    {category.percentage}%
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-muted rounded-full h-2 mb-3">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    strength.color.replace('text-', 'bg-')
                  }`}
                  style={{ width: `${category.percentage}%` }}
                />
              </div>

              {/* Category Details */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-xs text-muted-foreground">Correct</p>
                  <p className="text-sm font-medium text-success">{category.correct}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Incorrect</p>
                  <p className="text-sm font-medium text-destructive">
                    {category.total - category.correct}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Accuracy</p>
                  <p className="text-sm font-medium text-foreground">{category.percentage}%</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recommendations */}
      <div className="bg-accent/5 border border-accent/10 rounded-lg p-4">
        <div className="flex items-start space-x-3 mb-4">
          <Icon name="Target" size={20} className="text-accent mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-2">Recommendations</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Based on your performance, here are areas to focus on:
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {recommendations.map((recommendation, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground mb-1">
                  {recommendation.category}
                </p>
                <p className="text-sm text-muted-foreground mb-2">
                  {recommendation.suggestion}
                </p>
                {recommendation.resources && (
                  <div className="flex flex-wrap gap-2">
                    {recommendation.resources.map((resource, resourceIndex) => (
                      <button
                        key={resourceIndex}
                        className="inline-flex items-center space-x-1 px-2 py-1 bg-accent/10 text-accent rounded text-xs hover:bg-accent/20 transition-micro hover-scale"
                      >
                        <Icon name="BookOpen" size={12} />
                        <span>{resource}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryAnalysis;