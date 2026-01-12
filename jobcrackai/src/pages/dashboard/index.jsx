import React, { useState, useEffect } from 'react';
import AuthenticatedHeader from '../../components/ui/AuthenticatedHeader';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import WelcomeSection from './components/WelcomeSection';
import ProgressOverview from './components/ProgressOverview';
import CategoryCard from './components/CategoryCard';
import ContinueLearning from './components/ContinueLearning';
import QuickActions from './components/QuickActions';
import AchievementBadges from './components/AchievementBadges';

const Dashboard = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [user] = useState({
    name: "Devasree T",
    email: "deva@gmail.com"
  });

  const categories = [
    {
      title: "Aptitude Tests",
      description: "Logical reasoning, quantitative aptitude, and verbal ability questions to sharpen your analytical skills.",
      icon: "Calculator",
      route: "/domain-selection",
      recentActivity: true,
      nextStep: "Complete Logical Reasoning Module",
      bgColor: "bg-card",
      iconColor: "text-blue-600"
    },
    {
      title: "Technical Skills",
      description: "Programming concepts, data structures, algorithms, and system design questions for technical roles.",
      icon: "Code",
      route: "/domain-selection",
      recentActivity: false,
      nextStep: "Practice JavaScript Fundamentals",
      bgColor: "bg-card",
      iconColor: "text-green-600"
    },
    {
      title: "HR Interviews",
      description: "Behavioral questions, situational scenarios, and soft skills assessment for HR rounds.",
      icon: "Users",
      route: "/domain-selection",
      recentActivity: true,
      nextStep: "Review Common HR Questions",
      bgColor: "bg-card",
      iconColor: "text-purple-600"
    },
    {
      title: "Resume Builder",
      description: "Professional templates, writing tips, and formatting guidelines to create impressive resumes.",
      icon: "FileText",
      route: "/resume-tips-templates",
      recentActivity: false,
      nextStep: "Download Software Engineer Template",
      bgColor: "bg-card",
      iconColor: "text-orange-600"
    }
  ];

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  useEffect(() => {
    // Simulate loading user data and progress
    const loadDashboardData = async () => {
      // This would typically fetch user progress, recent activities, etc.
      console.log('Loading dashboard data...');
    };

    loadDashboardData();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <AuthenticatedHeader user={user} />
      
      {/* Main Content */}
      <main className="pt-16 md:pt-32 pb-20 md:pb-8">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          {/* Pull to Refresh Indicator */}
          {isRefreshing && (
            <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
              Refreshing...
            </div>
          )}

          {/* Welcome Section */}
          <WelcomeSection userName={user.name.split(' ')[0]} currentStreak={7} />

          {/* Progress Overview */}
          <ProgressOverview />

          {/* Category Cards */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">Practice Categories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {categories.map((category, index) => (
                <CategoryCard
                  key={index}
                  title={category.title}
                  description={category.description}
                  icon={category.icon}
                  route={category.route}
                  recentActivity={category.recentActivity}
                  nextStep={category.nextStep}
                  bgColor={category.bgColor}
                  iconColor={category.iconColor}
                />
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <QuickActions />

          {/* Continue Learning */}
          <ContinueLearning />

          {/* Achievement Badges */}
          <AchievementBadges />

          {/* Additional Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-card rounded-xl p-6 shadow-card text-center">
              <div className="text-3xl font-bold text-primary mb-2">156</div>
              <p className="text-sm text-muted-foreground">Questions Solved</p>
            </div>
            <div className="bg-card rounded-xl p-6 shadow-card text-center">
              <div className="text-3xl font-bold text-success mb-2">87%</div>
              <p className="text-sm text-muted-foreground">Average Score</p>
            </div>
            <div className="bg-card rounded-xl p-6 shadow-card text-center">
              <div className="text-3xl font-bold text-accent mb-2">23</div>
              <p className="text-sm text-muted-foreground">Hours Practiced</p>
            </div>
          </div>
        </div>
      </main>

      <BottomTabNavigation />
    </div>
  );
};

export default Dashboard;