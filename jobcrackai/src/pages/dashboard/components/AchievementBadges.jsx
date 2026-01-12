import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const AchievementBadges = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const achievements = [
    {
      id: 1,
      title: "First Steps",
      description: "Completed your first quiz",
      icon: "Award",
      color: "bg-blue-500",
      unlocked: true,
      unlockedDate: "Jan 20, 2025"
    },
    {
      id: 2,
      title: "Week Warrior",
      description: "7-day learning streak",
      icon: "Flame",
      color: "bg-orange-500",
      unlocked: true,
      unlockedDate: "Jan 25, 2025"
    },
    {
      id: 3,
      title: "Quiz Master",
      description: "Scored 90%+ in 5 quizzes",
      icon: "Trophy",
      color: "bg-yellow-500",
      unlocked: true,
      unlockedDate: "Jan 26, 2025"
    },
    {
      id: 4,
      title: "Technical Pro",
      description: "Complete all technical modules",
      icon: "Code",
      color: "bg-green-500",
      unlocked: false,
      progress: 75
    },
    {
      id: 5,
      title: "Interview Ready",
      description: "Complete 3 mock interviews",
      icon: "MessageSquare",
      color: "bg-purple-500",
      unlocked: false,
      progress: 33
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.ceil(achievements.length / 3));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.ceil(achievements.length / 3)) % Math.ceil(achievements.length / 3));
  };

  const visibleAchievements = achievements.slice(currentIndex * 3, (currentIndex + 1) * 3);

  return (
    <div className="bg-card rounded-xl p-6 shadow-card mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-foreground">Achievements</h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={prevSlide}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-muted hover:bg-muted/80 transition-micro"
            disabled={achievements.length <= 3}
          >
            <Icon name="ChevronLeft" size={16} className="text-muted-foreground" />
          </button>
          <button
            onClick={nextSlide}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-muted hover:bg-muted/80 transition-micro"
            disabled={achievements.length <= 3}
          >
            <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {visibleAchievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`relative p-4 rounded-lg border-2 transition-all duration-300 ${
              achievement.unlocked
                ? 'border-success/30 bg-success/5 hover-scale' :'border-muted bg-muted/30'
            }`}
          >
            {achievement.unlocked && (
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                <Icon name="Check" size={12} className="text-success-foreground" />
              </div>
            )}
            
            <div className="text-center">
              <div className={`w-16 h-16 ${achievement.color} rounded-full flex items-center justify-center mx-auto mb-3 ${
                achievement.unlocked ? '' : 'opacity-50 grayscale'
              }`}>
                <Icon 
                  name={achievement.icon} 
                  size={24} 
                  className="text-white" 
                />
              </div>
              
              <h3 className={`font-semibold text-sm mb-1 ${
                achievement.unlocked ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {achievement.title}
              </h3>
              
              <p className="text-xs text-muted-foreground mb-2">
                {achievement.description}
              </p>
              
              {achievement.unlocked ? (
                <p className="text-xs text-success font-medium">
                  Unlocked {achievement.unlockedDate}
                </p>
              ) : (
                <div className="space-y-1">
                  <div className="w-full bg-muted rounded-full h-1">
                    <div
                      className={`h-1 rounded-full ${achievement.color}`}
                      style={{ width: `${achievement.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {achievement.progress}% complete
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AchievementBadges;