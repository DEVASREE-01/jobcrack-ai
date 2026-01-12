import React from 'react';
import Icon from '../../../components/AppIcon';

const AchievementSection = ({ newBadges, progressToNext, allBadges }) => {
  const badgeIcons = {
    'First Quiz': 'Award',
    'Perfect Score': 'Star',
    'Speed Demon': 'Zap',
    'Consistent Performer': 'Target',
    'Knowledge Seeker': 'BookOpen',
    'Quiz Master': 'Crown',
    'Improvement Champion': 'TrendingUp',
    'Category Expert': 'Shield'
  };

  const getBadgeColor = (badge) => {
    const colors = {
      'First Quiz': 'text-primary bg-primary/10',
      'Perfect Score': 'text-warning bg-warning/10',
      'Speed Demon': 'text-accent bg-accent/10',
      'Consistent Performer': 'text-success bg-success/10',
      'Knowledge Seeker': 'text-secondary bg-secondary/10',
      'Quiz Master': 'text-warning bg-warning/10',
      'Improvement Champion': 'text-success bg-success/10',
      'Category Expert': 'text-primary bg-primary/10'
    };
    return colors[badge] || 'text-muted-foreground bg-muted';
  };

  return (
    <div className="bg-card rounded-lg shadow-card p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Achievements</h3>
        <div className="flex items-center space-x-2 text-muted-foreground">
          <Icon name="Trophy" size={18} />
          <span className="text-sm">Badges & Progress</span>
        </div>
      </div>

      {/* New Badges */}
      {newBadges && newBadges.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="Sparkles" size={18} className="text-warning" />
            <h4 className="font-medium text-foreground">New Badges Earned!</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {newBadges.map((badge, index) => (
              <div
                key={index}
                className="border border-warning/20 bg-warning/5 rounded-lg p-4 animate-pulse"
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-3 rounded-full ${getBadgeColor(badge.name)}`}>
                    <Icon 
                      name={badgeIcons[badge.name] || 'Award'} 
                      size={24} 
                    />
                  </div>
                  <div className="flex-1">
                    <h5 className="font-medium text-foreground">{badge.name}</h5>
                    <p className="text-sm text-muted-foreground">{badge.description}</p>
                    <p className="text-xs text-warning font-medium mt-1">
                      Just earned!
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Progress to Next Milestone */}
      <div className="mb-6">
        <h4 className="font-medium text-foreground mb-4">Progress to Next Milestone</h4>
        <div className="space-y-4">
          {progressToNext.map((progress, index) => (
            <div key={index} className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${getBadgeColor(progress.badge)}`}>
                    <Icon 
                      name={badgeIcons[progress.badge] || 'Target'} 
                      size={20} 
                    />
                  </div>
                  <div>
                    <h5 className="font-medium text-foreground">{progress.badge}</h5>
                    <p className="text-sm text-muted-foreground">{progress.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">
                    {progress.current}/{progress.required}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {progress.remaining} more needed
                  </p>
                </div>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(progress.current / progress.required) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Badges Overview */}
      <div>
        <h4 className="font-medium text-foreground mb-4">Badge Collection</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {allBadges.map((badge, index) => (
            <div
              key={index}
              className={`border rounded-lg p-3 text-center transition-micro hover-scale ${
                badge.earned 
                  ? 'border-primary/20 bg-primary/5' :'border-muted bg-muted/30 opacity-60'
              }`}
            >
              <div className={`p-2 rounded-full mx-auto mb-2 w-fit ${
                badge.earned 
                  ? getBadgeColor(badge.name)
                  : 'text-muted-foreground bg-muted'
              }`}>
                <Icon 
                  name={badgeIcons[badge.name] || 'Award'} 
                  size={20} 
                />
              </div>
              <p className={`text-xs font-medium ${
                badge.earned ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {badge.name}
              </p>
              {badge.earned && badge.earnedDate && (
                <p className="text-xs text-muted-foreground mt-1">
                  {badge.earnedDate}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AchievementSection;