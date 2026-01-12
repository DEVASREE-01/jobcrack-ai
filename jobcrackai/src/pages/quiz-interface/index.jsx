import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import QuizNavigationOverride from '../../components/ui/QuizNavigationOverride';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import QuestionCard from './components/QuestionCard';
import QuestionPalette from './components/QuestionPalette';
import QuizTimer from './components/QuizTimer';
import QuizProgressBar from './components/QuizProgressBar';
import QuizNavigation from './components/QuizNavigation';
import QuizSubmitModal from './components/QuizSubmitModal';

// Domain-specific questions
// Sample questions for each domain
const domainQuestions = {
  technical: [
    {
      id: 'tech1',
      category: 'Technical',
      difficulty: 'Medium',
      text: 'What is the time complexity of a binary search algorithm?',
      points: 2,
      estimatedTime: 2,
      options: [
        { id: 'a', text: 'O(n)' },
        { id: 'b', text: 'O(log n)', isCorrect: true },
        { id: 'c', text: 'O(n log n)' },
        { id: 'd', text: 'O(1)' }
      ],
      correctAnswer: 'b',
      explanation: 'Binary search has a time complexity of O(log n) as it divides the search space in half with each comparison.'
    },
    {
      id: 'tech2',
      category: 'Technical',
      difficulty: 'Easy',
      text: 'Which data structure uses LIFO (Last In First Out) principle?',
      points: 1,
      estimatedTime: 1,
      options: [
        { id: 'a', text: 'Queue' },
        { id: 'b', text: 'Stack', isCorrect: true },
        { id: 'c', text: 'Array' },
        { id: 'd', text: 'Linked List' }
      ],
      correctAnswer: 'b',
      explanation: 'A Stack follows the LIFO principle where the last element added is the first one to be removed.'
    },
    {
      id: 'tech3',
      category: 'Technical',
      difficulty: 'Hard',
      text: 'Which of the following is NOT a valid React hook?',
      points: 3,
      estimatedTime: 3,
      options: [
        { id: 'a', text: 'useState' },
        { id: 'b', text: 'useEffect' },
        { id: 'c', text: 'useComponent' },
        { id: 'd', text: 'useContext' }
      ],
      correctAnswer: 'c'
    }
  ],
  aptitude: [
    {
      id: 'apt1',
      category: 'Aptitude',
      difficulty: 'Easy',
      text: 'If a train travels 300 km in 5 hours, what is its speed?',
      points: 1,
      estimatedTime: 2,
      options: [
        { id: 'a', text: '50 km/h' },
        { id: 'b', text: '60 km/h' },
        { id: 'c', text: '70 km/h' },
        { id: 'd', text: '80 km/h' }
      ],
      correctAnswer: 'b'
    }
  ],
  hr: [
    {
      id: 'hr1',
      category: 'HR',
      difficulty: 'Medium',
      text: 'How do you handle working under pressure?',
      points: 2,
      estimatedTime: 4,
      options: [
        { id: 'a', text: 'I prioritize tasks and stay organized' },
        { id: 'b', text: 'I take a short break to clear my mind' },
        { id: 'c', text: 'I ask for help when needed' },
        { id: 'd', text: 'All of the above' }
      ],
      correctAnswer: 'd'
    }
  ],
  coding: [
    {
      id: 'code1',
      category: 'Coding',
      difficulty: 'Hard',
      text: 'Write a function to find the longest substring without repeating characters.',
      points: 5,
      estimatedTime: 10,
      isCodingQuestion: true,
      initialCode: `function lengthOfLongestSubstring(s) {
  // Your code here
}`,
      testCases: [
        { input: '"abcabcbb"', expected: 3 },
        { input: '"bbbbb"', expected: 1 },
        { input: '"pwwkew"', expected: 3 }
      ]
    }
  ]
};

const QuizInterface = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { domain = 'technical' } = useParams();
  
  // Debug log
  console.log('QuizInterface mounted with domain:', domain);
  console.log('Current location:', location);
  
  // Log the domain for debugging
  console.log('Selected domain:', domain);
  console.log('Available domains:', Object.keys(domainQuestions));
  
  // Get domain-specific questions or default to technical
  const domainQuestionSet = React.useMemo(() => {
    console.log('Available domains:', Object.keys(domainQuestions));
    const questions = domainQuestions[domain];
    console.log(`Questions for domain '${domain}':`, questions);
    return questions || [];
  }, [domain]);
  
  // Debug effect
  React.useEffect(() => {
    console.log('Domain question set updated:', domainQuestionSet);
  }, [domainQuestionSet]);
  
  // Log the questions for debugging
  console.log('Domain questions:', domainQuestionSet);
  
  // Quiz configuration
  const quizData = React.useMemo(() => {
    const questions = Array.isArray(domainQuestionSet) ? domainQuestionSet : [];
    console.log('Processed questions:', questions);
    return {
      category: domain ? domain.charAt(0).toUpperCase() + domain.slice(1) : 'Technical',
      difficulty: 'Mixed',
      duration: 1800, // 30 minutes
      questions: questions
    };
  }, [domain, domainQuestionSet]);
  
  // Debug effect for quiz data
  React.useEffect(() => {
    console.log('Quiz data:', quizData);
  }, [quizData]);
  
  // Log the quiz data for debugging
  console.log('Quiz data:', quizData);

  // State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(quizData.duration);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [code, setCode] = useState('');
  
  // Get current question
  const currentQuestion = quizData.questions[currentQuestionIndex];
  
  // Handle answer selection
  const handleAnswerSelect = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };
  
  // Navigation between questions
  const goToNextQuestion = () => {
    if (currentQuestionIndex < quizData.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };
  
  const goToPrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };
  
  const goToQuestion = (index) => {
    setCurrentQuestionIndex(index);
  };
  
  // Timer effect
  useEffect(() => {
    if (timeLeft > 0 && !quizSubmitted) {
      const timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !quizSubmitted) {
      handleSubmitQuiz();
    }
  }, [timeLeft, quizSubmitted]);
  
  // Handle quiz submission
  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    // Here you would typically send the answers to your backend
    console.log('Quiz submitted with answers:', answers);
    navigate('/quiz-results', { 
      state: { 
        answers, 
        questions: quizData.questions,
        domain: quizData.category,
        timeSpent: quizData.duration - timeLeft
      } 
    });
  };
  
  // Format time (MM:SS)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  // Calculate score
  const calculateScore = () => {
    return quizData.questions.reduce((score, question) => {
      if (answers[question.id] === question.correctAnswer) {
        return score + (question.points || 1);
      }
      return score;
    }, 0);
  };
  
  // Calculate total possible score
  const totalPossibleScore = quizData.questions.reduce(
    (total, question) => total + (question.points || 1), 0
  );
  
  // If no questions are available, show a message
  if (!quizData.questions || quizData.questions.length === 0) {
    return (
      <div className="quiz-container" style={{ padding: '2rem', textAlign: 'center' }}>
        <div className="no-questions" style={{ 
          background: '#f8f9fa', 
          padding: '2rem', 
          borderRadius: '8px',
          maxWidth: '600px',
          margin: '0 auto',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ color: '#343a40', marginBottom: '1rem' }}>No Questions Available</h2>
          <p style={{ color: '#6c757d', marginBottom: '1.5rem' }}>
            We couldn't find any questions for the <strong>{quizData.category}</strong> domain.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button 
              className="btn-primary"
              onClick={() => navigate('/domain-selection')}
              style={{
                padding: '0.5rem 1.5rem',
                background: '#4F46E5',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: '500'
              }}
            >
              Back to Domain Selection
            </button>
            <button 
              className="btn-secondary"
              onClick={() => window.location.reload()}
              style={{
                padding: '0.5rem 1.5rem',
                background: '#e9ecef',
                color: '#495057',
                border: '1px solid #dee2e6',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: '500'
              }}
            >
              Try Again
            </button>
          </div>
          <div style={{ marginTop: '2rem', textAlign: 'left', background: '#fff', padding: '1rem', borderRadius: '4px' }}>
            <h4 style={{ marginBottom: '0.5rem' }}>Debug Information:</h4>
            <pre style={{ 
              background: '#f8f9fa', 
              padding: '1rem', 
              borderRadius: '4px',
              overflowX: 'auto',
              fontSize: '0.85rem',
              color: '#495057'
            }}>
              Domain: {domain}
              
              Available Domains: {Object.keys(domainQuestions).join(', ')}
              
              Questions Found: {quizData.questions ? quizData.questions.length : 0}
            </pre>
          </div>
        </div>
      </div>
    );
  }

  // If quiz is submitted, show results
  if (quizSubmitted) {
    const score = calculateScore();
    const percentage = Math.round((score / totalPossibleScore) * 100);
    
    return (
      <div className="quiz-container">
        <div className="quiz-results">
          <h2>Quiz Submitted Successfully!</h2>
          <div className="score-display">
            <div className="score-circle">
              <span className="score-percentage">{percentage}%</span>
              <span className="score-fraction">{score}/{totalPossibleScore} points</span>
            </div>
            <p>You've completed the {quizData.category} quiz!</p>
          </div>
          <div className="results-actions">
            <button 
              className="btn-primary"
              onClick={() => navigate('/')}
            >
              Back to Home
            </button>
            <button 
              className="btn-secondary"
              onClick={() => navigate('/domain-selection')}
            >
              Try Another Domain
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <QuizNavigationOverride />
      
      {/* Quiz Header */}
      <header className="quiz-header">
        <div className="quiz-info">
          <h1>{quizData.category} Quiz</h1>
          <p>Question {currentQuestionIndex + 1} of {quizData.questions.length}</p>
        </div>
        <div className="quiz-timer">
          <span>⏱️ {formatTime(timeLeft)}</span>
        </div>
      </header>
      
      {/* Progress Bar */}
      <QuizProgressBar 
        current={currentQuestionIndex + 1}
        total={quizData.questions.length}
      />
      
      {/* Main Quiz Content */}
      <main className="quiz-content">
        <QuestionCard 
          question={currentQuestion}
          selectedAnswer={answers[currentQuestion.id]}
          onAnswerSelect={handleAnswerSelect}
          code={code}
          onCodeChange={setCode}
        />
        
        <QuizNavigation 
          onNext={goToNextQuestion}
          onPrev={goToPrevQuestion}
          onSubmit={() => setShowSubmitModal(true)}
          isFirst={currentQuestionIndex === 0}
          isLast={currentQuestionIndex === quizData.questions.length - 1}
        />
      </main>
      
      {/* Question Palette */}
      <QuestionPalette 
        questions={quizData.questions}
        currentIndex={currentQuestionIndex}
        answers={answers}
        onQuestionSelect={goToQuestion}
      />
      
      {/* Mobile Bottom Navigation */}
      <BottomTabNavigation />
      
      {/* Submit Confirmation Modal */}
      <QuizSubmitModal 
        isOpen={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
        onSubmit={handleSubmitQuiz}
        questionsAnswered={Object.keys(answers).length}
        totalQuestions={quizData.questions.length}
      />
    </div>
  );
};

export default QuizInterface;