import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthenticatedHeader from '../../components/ui/AuthenticatedHeader';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import ScoreDisplay from './components/ScoreDisplay';
import PerformanceBreakdown from './components/PerformanceBreakdown';
import QuestionReview from './components/QuestionReview';
import CategoryAnalysis from './components/CategoryAnalysis';
import AchievementSection from './components/AchievementSection';
import ActionButtons from './components/ActionButtons';
import PerformanceChart from './components/PerformanceChart';
import Icon from '../../components/AppIcon';

const QuizResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('en');

  // Mock user data
  const mockUser = {
    name: "Devasree T",
    email: "deva@gmail.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  };

  // Get quiz results from navigation state or use mock data
  const quizResults = location.state?.results || {
    score: 8,
    totalQuestions: 10,
    percentage: 80,
    grade: 'B',
    timeSpent: '12:45',
    averageTimePerQuestion: '1:17',
    category: 'Technical',
    difficulty: 'Medium'
  };

  // Mock quiz questions with user answers
  const mockQuestions = [
    {
      id: 1,
      question: "What is the time complexity of binary search algorithm?",
      options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
      correctAnswer: "O(log n)",
      category: "Algorithms",
      difficulty: "Medium",
      explanation: `Binary search works by repeatedly dividing the search interval in half. If the value is less than the item in the middle of the interval, it narrows the interval to the lower half. Otherwise, it narrows it to the upper half. The search continues until the value is found or the interval is empty.`,
      studyLinks: [
        { title: "Binary Search Tutorial", url: "#" },
        { title: "Time Complexity Guide", url: "#" }
      ]
    },
    {
      id: 2,
      question: "Which HTTP method is used to update a resource?",
      options: ["GET", "POST", "PUT", "DELETE"],
      correctAnswer: "PUT",
      category: "Web Development",
      difficulty: "Easy",
      explanation: "PUT is the HTTP method used to update or replace a resource. It's idempotent, meaning multiple identical requests should have the same effect as a single request.",
      studyLinks: [
        { title: "HTTP Methods Guide", url: "#" }
      ]
    },
    {
      id: 3,
      question: "What is the purpose of React hooks?",
      options: [
        "To add styling to components",
        "To manage state and lifecycle in functional components",
        "To create class components",
        "To handle routing"
      ],
      correctAnswer: "To manage state and lifecycle in functional components",
      category: "React",
      difficulty: "Medium",
      explanation: "React hooks allow you to use state and other React features in functional components. They were introduced in React 16.8 as a way to write components without classes.",
      studyLinks: [
        { title: "React Hooks Documentation", url: "#" },
        { title: "useState Hook Guide", url: "#" }
      ]
    }
  ];

  // Mock user answers
  const mockUserAnswers = {
    1: "O(log n)",     // Correct
    2: "POST",         // Incorrect
    3: "To manage state and lifecycle in functional components", // Correct
    4: "O(n)",         // Incorrect
    5: "PUT",          // Correct
    6: "",             // Unanswered
    7: "React",        // Correct
    8: "JavaScript",   // Correct
    9: "CSS",          // Incorrect
    10: "HTML"         // Correct
  };

  // Calculate performance metrics
  const correct = Object.values(mockUserAnswers).filter((answer, index) => 
    answer && answer === mockQuestions[index]?.correctAnswer
  ).length;
  const incorrect = Object.values(mockUserAnswers).filter((answer, index) => 
    answer && answer !== mockQuestions[index]?.correctAnswer
  ).length;
  const unanswered = Object.values(mockUserAnswers).filter(answer => !answer).length;

  // Mock category performance data
  const mockCategoryPerformance = [
    {
      name: "Algorithms",
      icon: "Code",
      correct: 3,
      total: 4,
      percentage: 75
    },
    {
      name: "Web Development",
      icon: "Globe",
      correct: 2,
      total: 3,
      percentage: 67
    },
    {
      name: "React",
      icon: "Zap",
      correct: 2,
      total: 2,
      percentage: 100
    },
    {
      name: "Database",
      icon: "Database",
      correct: 1,
      total: 1,
      percentage: 100
    }
  ];

  // Mock recommendations
  const mockRecommendations = [
    {
      category: "Web Development",
      suggestion: "Focus on HTTP methods and RESTful API concepts. Practice with real API implementations.",
      resources: ["HTTP Guide", "REST API Tutorial", "Postman Practice"]
    },
    {
      category: "Algorithms",
      suggestion: "Strengthen your understanding of time complexity analysis and common algorithms.",
      resources: ["Big O Notation", "Algorithm Visualizer", "LeetCode Practice"]
    }
  ];

  // Mock achievement data
  const mockNewBadges = [
    {
      name: "Consistent Performer",
      description: "Scored above 70% in 3 consecutive quizzes"
    }
  ];

  const mockProgressToNext = [
    {
      badge: "Quiz Master",
      description: "Complete 10 quizzes with 80%+ score",
      current: 7,
      required: 10,
      remaining: 3
    },
    {
      badge: "Perfect Score",
      description: "Achieve 100% in any quiz",
      current: 0,
      required: 1,
      remaining: 1
    }
  ];

  const mockAllBadges = [
    { name: "First Quiz", earned: true, earnedDate: "2025-01-15" },
    { name: "Perfect Score", earned: false },
    { name: "Speed Demon", earned: true, earnedDate: "2025-01-20" },
    { name: "Consistent Performer", earned: true, earnedDate: "2025-01-26" },
    { name: "Knowledge Seeker", earned: false },
    { name: "Quiz Master", earned: false },
    { name: "Improvement Champion", earned: true, earnedDate: "2025-01-22" },
    { name: "Category Expert", earned: false }
  ];

  // Mock performance history for charts
  const mockPerformanceHistory = [
    { quiz: 1, score: 65, date: "2025-01-15" },
    { quiz: 2, score: 72, date: "2025-01-18" },
    { quiz: 3, score: 68, date: "2025-01-20" },
    { quiz: 4, score: 78, date: "2025-01-22" },
    { quiz: 5, score: 80, date: "2025-01-26" }
  ];

  const mockCategoryBreakdown = [
    { category: "React", accuracy: 100 },
    { category: "Database", accuracy: 100 },
    { category: "Algorithms", accuracy: 75 },
    { category: "Web Dev", accuracy: 67 }
  ];

  // Check for saved language preference
  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  // Redirect to dashboard if no quiz results
  useEffect(() => {
    if (!location.state?.results && !quizResults) {
      navigate('/dashboard');
    }
  }, [location.state, navigate, quizResults]);

  return (
    <div className="min-h-screen bg-background">
      <AuthenticatedHeader user={mockUser} />
      
      {/* Main Content */}
      <main className="pt-16 md:pt-32 pb-20 md:pb-8">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-success/10 rounded-lg">
                <Icon name="CheckCircle" size={24} className="text-success" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                  Quiz Completed!
                </h1>
                <p className="text-muted-foreground">
                  Here's your detailed performance analysis
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* Score Display */}
              <ScoreDisplay
                score={quizResults.score}
                totalQuestions={quizResults.totalQuestions}
                percentage={quizResults.percentage}
                grade={quizResults.grade}
                timeSpent={quizResults.timeSpent}
              />

              {/* Performance Breakdown */}
              <PerformanceBreakdown
                correct={correct}
                incorrect={incorrect}
                unanswered={unanswered}
                totalQuestions={quizResults.totalQuestions}
                timeSpent={quizResults.timeSpent}
                averageTimePerQuestion={quizResults.averageTimePerQuestion}
              />

              {/* Performance Chart */}
              <PerformanceChart
                performanceHistory={mockPerformanceHistory}
                categoryBreakdown={mockCategoryBreakdown}
              />

              {/* Question Review */}
              <QuestionReview
                questions={mockQuestions}
                userAnswers={mockUserAnswers}
              />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Category Analysis */}
              <CategoryAnalysis
                categoryPerformance={mockCategoryPerformance}
                recommendations={mockRecommendations}
              />

              {/* Achievement Section */}
              <AchievementSection
                newBadges={mockNewBadges}
                progressToNext={mockProgressToNext}
                allBadges={mockAllBadges}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <ActionButtons
            quizData={quizResults}
            userPerformance={{
              percentage: quizResults.percentage,
              score: quizResults.score,
              totalQuestions: quizResults.totalQuestions,
              categoryPerformance: mockCategoryPerformance
            }}
          />
        </div>
      </main>

      <BottomTabNavigation />
    </div>
  );
};

export default QuizResults;