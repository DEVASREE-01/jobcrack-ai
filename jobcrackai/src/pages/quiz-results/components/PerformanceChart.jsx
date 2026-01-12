import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Icon from '../../../components/AppIcon';

const PerformanceChart = ({ performanceHistory, categoryBreakdown }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg shadow-modal p-3">
          <p className="text-sm font-medium text-foreground">{`Quiz ${label}`}</p>
          <p className="text-sm text-primary">
            Score: {payload[0].value}%
          </p>
        </div>
      );
    }
    return null;
  };

  const CategoryTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg shadow-modal p-3">
          <p className="text-sm font-medium text-foreground">{label}</p>
          <p className="text-sm text-primary">
            Accuracy: {payload[0].value}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg shadow-card p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Performance Trends</h3>
        <div className="flex items-center space-x-2 text-muted-foreground">
          <Icon name="TrendingUp" size={18} />
          <span className="text-sm">Progress Over Time</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance History Line Chart */}
        <div>
          <h4 className="font-medium text-foreground mb-4">Quiz Performance History</h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceHistory}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="quiz" 
                  tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                />
                <YAxis 
                  domain={[0, 100]}
                  tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="var(--color-primary)" 
                  strokeWidth={3}
                  dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          {/* Performance Insights */}
          <div className="mt-4 p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="TrendingUp" size={16} className="text-success" />
              <span className="text-sm font-medium text-foreground">Performance Insight</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {performanceHistory.length > 1 && 
                performanceHistory[performanceHistory.length - 1].score > performanceHistory[performanceHistory.length - 2].score
                ? "Great improvement! You're on an upward trend."
                : performanceHistory.length > 1 && 
                  performanceHistory[performanceHistory.length - 1].score < performanceHistory[performanceHistory.length - 2].score
                ? "Keep practicing to improve your scores." :"This is your first quiz. Keep taking more to track your progress!"
              }
            </p>
          </div>
        </div>

        {/* Category Breakdown Bar Chart */}
        <div>
          <h4 className="font-medium text-foreground mb-4">Category Performance</h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryBreakdown} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  type="number" 
                  domain={[0, 100]}
                  tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                />
                <YAxis 
                  type="category" 
                  dataKey="category" 
                  width={80}
                  tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
                />
                <Tooltip content={<CategoryTooltip />} />
                <Bar 
                  dataKey="accuracy" 
                  fill="var(--color-primary)"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Category Insights */}
          <div className="mt-4 p-3 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Target" size={16} className="text-accent" />
              <span className="text-sm font-medium text-foreground">Category Insight</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {(() => {
                const bestCategory = categoryBreakdown.reduce((prev, current) => 
                  prev.accuracy > current.accuracy ? prev : current
                );
                const worstCategory = categoryBreakdown.reduce((prev, current) => 
                  prev.accuracy < current.accuracy ? prev : current
                );
                return `Strongest in ${bestCategory.category} (${bestCategory.accuracy}%). Focus more on ${worstCategory.category} (${worstCategory.accuracy}%).`;
              })()}
            </p>
          </div>
        </div>
      </div>

      {/* Performance Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">
            {performanceHistory.length}
          </div>
          <div className="text-xs text-muted-foreground">Quizzes Taken</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-success">
            {performanceHistory.length > 0 
              ? Math.round(performanceHistory.reduce((sum, quiz) => sum + quiz.score, 0) / performanceHistory.length)
              : 0}%
          </div>
          <div className="text-xs text-muted-foreground">Average Score</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-warning">
            {performanceHistory.length > 0 
              ? Math.max(...performanceHistory.map(quiz => quiz.score))
              : 0}%
          </div>
          <div className="text-xs text-muted-foreground">Best Score</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-accent">
            {performanceHistory.length > 1
              ? performanceHistory[performanceHistory.length - 1].score - performanceHistory[performanceHistory.length - 2].score > 0
                ? `+${performanceHistory[performanceHistory.length - 1].score - performanceHistory[performanceHistory.length - 2].score}%`
                : `${performanceHistory[performanceHistory.length - 1].score - performanceHistory[performanceHistory.length - 2].score}%`
              : '0%'
            }
          </div>
          <div className="text-xs text-muted-foreground">Last Change</div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceChart;