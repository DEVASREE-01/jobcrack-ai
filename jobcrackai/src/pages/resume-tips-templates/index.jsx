import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import AuthenticatedHeader from '../../components/ui/AuthenticatedHeader';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import TipsSection from './components/TipsSection';
import TemplatesSection from './components/TemplatesSection';
import ExamplesSection from './components/ExamplesSection';
import SearchBar from './components/SearchBar';
import ProgressTracker from './components/ProgressTracker';

const ResumeTipsTemplates = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('tips');
  const [searchQuery, setSearchQuery] = useState('');
  const [showProgressTracker, setShowProgressTracker] = useState(false);

  // Mock user data
  const user = {
    name: "Devasree",
    email: "deva@gmail.com",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  };

  const tabs = [
    {
      id: 'tips',
      label: 'Tips & Guides',
      icon: 'BookOpen',
      description: 'Expert advice and writing guides'
    },
    {
      id: 'templates',
      label: 'Templates',
      icon: 'FileText',
      description: 'Professional resume layouts'
    },
    {
      id: 'examples',
      label: 'Examples',
      icon: 'Eye',
      description: 'Real resume samples'
    }
  ];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchQuery(''); // Clear search when switching tabs
  };

  const getSearchPlaceholder = () => {
    switch (activeTab) {
      case 'tips':
        return 'Search resume tips and guides...';
      case 'templates':
        return 'Search resume templates...';
      case 'examples':
        return 'Search resume examples...';
      default:
        return 'Search...';
    }
  };

  const renderActiveSection = () => {
    switch (activeTab) {
      case 'tips':
        return <TipsSection searchQuery={searchQuery} />;
      case 'templates':
        return <TemplatesSection searchQuery={searchQuery} />;
      case 'examples':
        return <ExamplesSection searchQuery={searchQuery} />;
      default:
        return <TipsSection searchQuery={searchQuery} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <AuthenticatedHeader user={user} />

      {/* Main Content */}
      <main className="pt-24 md:pt-28 pb-20 md:pb-8">
        <div className="container mx-auto px-4 md:px-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Resume Tips & Templates
                </h1>
                <p className="text-muted-foreground">
                  Create compelling resumes with expert guidance and professional templates
                </p>
              </div>
              
              {/* Desktop Progress Toggle */}
              <div className="hidden md:block">
                <button
                  onClick={() => setShowProgressTracker(!showProgressTracker)}
                  className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-micro hover-scale"
                >
                  <Icon name="BarChart3" size={18} />
                  <span className="text-sm font-medium">
                    {showProgressTracker ? 'Hide' : 'Show'} Progress
                  </span>
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              placeholder={getSearchPlaceholder()}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Content Area */}
            <div className={`${showProgressTracker ? 'lg:col-span-3' : 'lg:col-span-4'}`}>
              {/* Tab Navigation */}
              <div className="mb-6">
                {/* Mobile Tab Navigation */}
                <div className="md:hidden">
                  <select
                    value={activeTab}
                    onChange={(e) => handleTabChange(e.target.value)}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    {tabs.map((tab) => (
                      <option key={tab.id} value={tab.id}>
                        {tab.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Desktop Tab Navigation */}
                <div className="hidden md:flex bg-card border border-border rounded-lg p-1">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => handleTabChange(tab.id)}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-md transition-micro hover-scale ${
                        activeTab === tab.id
                          ? 'bg-primary text-primary-foreground shadow-sm'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                    >
                      <Icon name={tab.icon} size={18} />
                      <div className="text-left">
                        <div className="text-sm font-medium">{tab.label}</div>
                        <div className="text-xs opacity-80">{tab.description}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Section Content */}
              <div className="animate-fade-in">
                {renderActiveSection()}
              </div>
            </div>

            {/* Progress Tracker Sidebar */}
            {showProgressTracker && (
              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  <ProgressTracker />
                </div>
              </div>
            )}
          </div>

          {/* Mobile Progress Tracker */}
          <div className="md:hidden mt-6">
            <button
              onClick={() => setShowProgressTracker(!showProgressTracker)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-border rounded-lg hover:bg-muted transition-micro"
            >
              <Icon name="BarChart3" size={18} />
              <span className="text-sm font-medium">
                {showProgressTracker ? 'Hide' : 'View'} Your Progress
              </span>
              <Icon 
                name={showProgressTracker ? 'ChevronUp' : 'ChevronDown'} 
                size={16} 
              />
            </button>
            
            {showProgressTracker && (
              <div className="mt-4 animate-fade-in">
                <ProgressTracker />
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="mt-8 p-6 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg border border-primary/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  Ready to Practice Your Interview Skills?
                </h3>
                <p className="text-muted-foreground text-sm">
                  Test your knowledge with our interactive quiz platform
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => navigate('/quiz-interface')}
                  className="px-6 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-micro hover-scale"
                >
                  Take Quiz
                </button>
                <button
                  onClick={() => navigate('/mock-interview-booking')}
                  className="px-6 py-2 border border-border text-foreground text-sm font-medium rounded-lg hover:bg-muted transition-micro hover-scale"
                >
                  Book Interview
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomTabNavigation />
    </div>
  );
};

export default ResumeTipsTemplates;