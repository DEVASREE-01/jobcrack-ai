import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressTracker = () => {
  const defaults = {
    articlesRead: 0,
    totalArticles: 15,
    templatesDownloaded: 0,
    examplesViewed: 0,
    bookmarkedItems: 0,
  };
  let store = {};
  try { store = JSON.parse(localStorage.getItem('resources_progress') || '{}'); } catch {}
  const merged = { ...defaults, ...store };
  const completionRaw = (
    (merged.articlesRead / merged.totalArticles) * 40 +
    Math.min(merged.templatesDownloaded, 10) * 4 +
    Math.min(merged.examplesViewed, 20) * 2 +
    Math.min(merged.bookmarkedItems, 20) * 2
  );
  const progressData = { ...merged, completionPercentage: Math.max(0, Math.min(100, Math.round(completionRaw))) };

  const achievements = [
    {
      id: 1,
      title: "First Steps",
      description: "Read your first resume tip",
      icon: "BookOpen",
      completed: true,
      date: "Jan 15, 2025"
    },
    {
      id: 2,
      title: "Template Explorer",
      description: "Downloaded 3 resume templates",
      icon: "Download",
      completed: (progressData.templatesDownloaded || 0) >= 3,
      date: (progressData.templatesDownloaded || 0) >= 3 ? "Just now" : undefined
    },
    {
      id: 3,
      title: "Knowledge Seeker",
      description: "Read 10 resume articles",
      icon: "Brain",
      completed: (progressData.articlesRead || 0) >= 10,
      progress: progressData.articlesRead || 0,
      target: 10
    },
    {
      id: 4,
      title: "Example Analyst",
      description: "Viewed 15 resume examples",
      icon: "Eye",
      completed: (progressData.examplesViewed || 0) >= 15,
      progress: progressData.examplesViewed || 0,
      target: 15
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Your Progress</h2>
        <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full">
          <Icon name="TrendingUp" size={16} />
          <span className="text-sm font-medium">{progressData.completionPercentage}% Complete</span>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Overall Progress</span>
          <span className="text-sm text-muted-foreground">
            {progressData.completionPercentage}%
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressData.completionPercentage}%` }}
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-2">
            <Icon name="BookOpen" size={20} className="text-blue-600" />
          </div>
          <div className="text-lg font-semibold text-foreground">
            {progressData.articlesRead}
          </div>
          <div className="text-xs text-muted-foreground">Articles Read</div>
        </div>

        <div className="text-center">
          <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mx-auto mb-2">
            <Icon name="Download" size={20} className="text-green-600" />
          </div>
          <div className="text-lg font-semibold text-foreground">
            {progressData.templatesDownloaded}
          </div>
          <div className="text-xs text-muted-foreground">Templates</div>
        </div>

        <div className="text-center">
          <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mx-auto mb-2">
            <Icon name="Eye" size={20} className="text-purple-600" />
          </div>
          <div className="text-lg font-semibold text-foreground">
            {progressData.examplesViewed}
          </div>
          <div className="text-xs text-muted-foreground">Examples</div>
        </div>

        <div className="text-center">
          <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center mx-auto mb-2">
            <Icon name="Bookmark" size={20} className="text-orange-600" />
          </div>
          <div className="text-lg font-semibold text-foreground">
            {progressData.bookmarkedItems}
          </div>
          <div className="text-xs text-muted-foreground">Bookmarked</div>
        </div>
      </div>

      {/* Achievements */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Achievements</h3>
        <div className="space-y-3">
          {achievements.map((achievement) => (
            <div key={achievement.id} className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                achievement.completed 
                  ? 'bg-success/10 text-success' :'bg-muted text-muted-foreground'
              }`}>
                <Icon 
                  name={achievement.completed ? 'CheckCircle' : achievement.icon} 
                  size={18} 
                />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className={`text-sm font-medium ${
                    achievement.completed ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {achievement.title}
                  </h4>
                  {achievement.completed && (
                    <span className="text-xs text-muted-foreground">
                      {achievement.date}
                    </span>
                  )}
                </div>
                
                <p className="text-xs text-muted-foreground">
                  {achievement.description}
                </p>
                
                {!achievement.completed && achievement.progress && (
                  <div className="mt-1">
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                      <span>{achievement.progress}/{achievement.target}</span>
                      <span>{Math.round((achievement.progress / achievement.target) * 100)}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1">
                      <div
                        className="bg-primary h-1 rounded-full transition-all duration-300"
                        style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Next Steps */}
      <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
        <div className="flex items-center gap-2 mb-2">
          <Icon name="Target" size={16} className="text-primary" />
          <h4 className="text-sm font-medium text-foreground">Next Steps</h4>
        </div>
        <p className="text-xs text-muted-foreground mb-3">
          Complete 2 more articles to unlock the "Knowledge Master" achievement
        </p>
        <button className="text-xs text-primary hover:text-primary/80 font-medium transition-micro">
          Continue Reading →
        </button>
      </div>
    </div>
  );
};

export default ProgressTracker;