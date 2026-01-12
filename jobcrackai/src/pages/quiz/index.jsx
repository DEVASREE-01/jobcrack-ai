import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button, Card, Space, Typography } from 'antd';
import { ArrowLeftOutlined, ReloadOutlined } from '@ant-design/icons';
import './QuizPage.css';

const { Title, Text } = Typography;

// Questions database
const QUESTIONS = {
  hr: [
    "Tell me about yourself.",
    "What are your greatest strengths?",
    "What is your biggest weakness?",
    "Why do you want to work here?",
    "Where do you see yourself in 5 years?",
    "Why should we hire you?",
    "How do you handle stress and pressure?",
    "Describe a difficult work situation and how you overcame it.",
    "What are your salary expectations?",
    "Do you have any questions for us?",
    "How do you handle criticism?",
    "What are your career goals?",
    "Describe your ideal work environment.",
    "How do you prioritize your work?",
    "What motivates you?"
  ],
  technical: [
    "Explain the concept of closures in JavaScript.",
    "What is the difference between let, const, and var in JavaScript?",
    "How does React's virtual DOM work?",
    "Explain the concept of hoisting in JavaScript.",
    "What is the difference between == and === in JavaScript?",
    "Explain the concept of promises in JavaScript.",
    "What is the difference between null and undefined?",
    "How does the event loop work in JavaScript?",
    "What are higher-order functions?",
    "Explain the concept of 'this' in JavaScript.",
    "What are the differences between SQL and NoSQL databases?",
    "Explain the concept of RESTful APIs.",
    "What is the difference between authentication and authorization?",
    "How would you optimize a slow-loading website?",
    "Explain the concept of Big O notation."
  ]
};

const QuizPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get the initial question from navigation state or use default
  const initialQuestion = location.state?.question || "Tell me about yourself.";
  const [currentQuestion, setCurrentQuestion] = useState(initialQuestion);
  const [previousQuestions, setPreviousQuestions] = useState([initialQuestion]);
  const [questionType, setQuestionType] = useState(initialQuestion in QUESTIONS.hr ? 'hr' : 'technical');

  // Function to get a random question that hasn't been asked recently
  const getRandomQuestion = () => {
    const availableQuestions = QUESTIONS[questionType].filter(
      q => !previousQuestions.includes(q)
    );
    
    // If we've shown all questions, reset the history
    if (availableQuestions.length === 0) {
      setPreviousQuestions([]);
      return getRandomQuestion();
    }
    
    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    const newQuestion = availableQuestions[randomIndex];
    
    // Update previous questions (keep last 5 to avoid repetition)
    setPreviousQuestions(prev => [newQuestion, ...prev].slice(0, 5));
    
    return newQuestion;
  };

  const handleNextQuestion = () => {
    const nextQuestion = getRandomQuestion();
    setCurrentQuestion(nextQuestion);
  };

  const toggleQuestionType = () => {
    const newType = questionType === 'hr' ? 'technical' : 'hr';
    setQuestionType(newType);
    
    // Get a random question from the new type
    const availableQuestions = QUESTIONS[newType];
    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    const newQuestion = availableQuestions[randomIndex];
    
    setCurrentQuestion(newQuestion);
    setPreviousQuestions([newQuestion]);
  };

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <Button 
          type="text" 
          icon={<ArrowLeftOutlined />} 
          onClick={() => navigate('/practice')}
          className="back-button"
        >
          Back to Practice
        </Button>
        <div className="question-type-tag">
          {questionType === 'hr' ? 'HR Question' : 'Technical Question'}
        </div>
      </div>
      
      <Card className="question-card">
        <div className="question-content">
          <Title level={3} className="question-text">{currentQuestion}</Title>
          
          <div className="question-actions">
            <Space size="large">
              <Button 
                type="primary" 
                size="large" 
                onClick={handleNextQuestion}
                icon={<ReloadOutlined />}
              >
                Next Question
              </Button>
              
              <Button 
                type="default" 
                size="large"
                onClick={toggleQuestionType}
              >
                Switch to {questionType === 'hr' ? 'Technical' : 'HR'} Question
              </Button>
              
              <Button 
                type="default" 
                size="large"
                onClick={() => navigate('/practice')}
              >
                Exit Practice
              </Button>
            </Space>
          </div>
        </div>
      </Card>
      
      <div className="quiz-tips">
        <Text type="secondary">
          <strong>Tip:</strong> Practice speaking your answers out loud. Try to structure your response using the STAR method 
          (Situation, Task, Action, Result) for behavioral questions.
        </Text>
      </div>
    </div>
  );
};

export default QuizPage;
