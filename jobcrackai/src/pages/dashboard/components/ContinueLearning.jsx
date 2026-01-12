import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const ContinueLearning = () => {
  const navigate = useNavigate();

  const recentContent = [
    {
      id: 1,
      title: "JavaScript Fundamentals Quiz",
      category: "Technical",
      progress: 60,
      lastAccessed: "2 hours ago",
      type: "quiz",
      route: "/quiz-interface"
    },
    {
      id: 2,
      title: "Behavioral Interview Questions",
      category: "HR",
      progress: 80,
      lastAccessed: "Yesterday",
      type: "practice",
      route: "/quiz-interface"
    },
    {
      id: 3,
      title: "Resume Template - Software Engineer",
      category: "Resume",
      progress: 100,
      lastAccessed: "3 days ago",
      type: "template",
      route: "/resume-tips-templates"
    }
  ];

  const bookmarkedContent = [
    {
      id: 1,
      title: "System Design Interview Tips",
      category: "Technical",
      type: "guide"
    },
    {
      id: 2,
      title: "Salary Negotiation Strategies",
      category: "HR",
      type: "tips"
    }
  ];

  const getTypeIcon = (type) => {
    switch (type) {
      case 'quiz': return 'Brain';
      case 'practice': return 'MessageSquare';
      case 'template': return 'FileText';
      case 'guide': return 'BookOpen';
      case 'tips': return 'Lightbulb';
      default: return 'Circle';
    }
  };

  const handleContentClick = (item) => {
    navigate(item.route || '/dashboard');
  };

  return (
    <div className="bg-card rounded-xl p-6 shadow-card mb-6">
      <h2 className="text-xl font-semibold text-foreground mb-4">Continue Learning</h2>
      
      {/* Recent Content */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wide">
          Recently Accessed
        </h3>
        <div className="space-y-3">
          {recentContent.map((item) => (
            <div
              key={item.id}
              onClick={() => handleContentClick(item)}
              className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-micro cursor-pointer hover-scale"
            >
              <div className="flex items-center space-x-3 flex-1">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={getTypeIcon(item.type)} size={16} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm text-foreground truncate">{item.title}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xs text-muted-foreground">{item.category}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{item.lastAccessed}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {item.progress < 100 && (
                  <div className="w-16 bg-muted rounded-full h-1">
                    <div
                      className="bg-primary h-1 rounded-full"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                )}
                <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bookmarked Content */}
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wide">
          Bookmarked
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {bookmarkedContent.map((item) => (
            <div
              key={item.id}
              className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-micro cursor-pointer hover-scale"
            >
              <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                <Icon name={getTypeIcon(item.type)} size={14} className="text-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm text-foreground truncate">{item.title}</h4>
                <span className="text-xs text-muted-foreground">{item.category}</span>
              </div>
              <Icon name="Bookmark" size={14} className="text-accent" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContinueLearning;