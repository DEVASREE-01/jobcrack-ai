import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressOverview = () => {
  const progressData = [
    {
      category: "Aptitude",
      progress: 75,
      icon: "Calculator",
      color: "bg-blue-500",
      completed: 15,
      total: 20
    },
    {
      category: "Technical",
      progress: 60,
      icon: "Code",
      color: "bg-green-500",
      completed: 12,
      total: 20
    },
    {
      category: "HR",
      progress: 85,
      icon: "Users",
      color: "bg-purple-500",
      completed: 17,
      total: 20
    },
    {
      category: "Resume",
      progress: 40,
      icon: "FileText",
      color: "bg-orange-500",
      completed: 8,
      total: 20
    }
  ];

  return (
    <div className="bg-card rounded-xl p-6 shadow-card mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-foreground">Your Progress</h2>
        <Icon name="TrendingUp" size={20} className="text-success" />
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {progressData.map((item, index) => (
          <div key={index} className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-muted rounded-lg mb-3 mx-auto">
              <Icon name={item.icon} size={20} className="text-foreground" />
            </div>
            <h3 className="font-medium text-sm text-foreground mb-2">{item.category}</h3>
            <div className="w-full bg-muted rounded-full h-2 mb-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${item.color}`}
                style={{ width: `${item.progress}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              {item.completed}/{item.total} completed
            </p>
            <p className="text-xs font-medium text-foreground">{item.progress}%</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressOverview;