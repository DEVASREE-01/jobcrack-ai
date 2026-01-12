import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeSection = ({ userName = "Devasree", currentStreak = 7 }) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-6 text-primary-foreground mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            {getGreeting()}, {userName}! 👋
          </h1>
          <p className="text-primary-foreground/80 text-sm md:text-base">
            Ready to ace your next interview?
          </p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center w-16 h-16 bg-primary-foreground/20 rounded-full mb-2">
            <Icon name="Flame" size={24} className="text-accent" />
          </div>
          <div className="text-xs font-medium">
            <span className="text-2xl font-bold">{currentStreak}</span>
            <br />
            Day Streak
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;