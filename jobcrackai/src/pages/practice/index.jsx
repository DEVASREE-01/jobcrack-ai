import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout, Card, Button, Tabs, Typography, Space } from 'antd';
import { 
  BookOutlined,
  TeamOutlined,
  CodeOutlined,
  ArrowRightOutlined
} from '@ant-design/icons';
import './PracticePage.css';

const { Content } = Layout;
const { Title, Text } = Typography;
const { TabPane } = Tabs;

const PracticePage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('technical');
  
  // Sample questions for the practice page
  const sampleQuestions = {
    technical: [
      "Explain the concept of closures in JavaScript.",
      "What is the difference between let, const, and var?",
      "How does React's virtual DOM work?"
    ],
    hr: [
      "Tell me about yourself.",
      "What are your greatest strengths?",
      "Why do you want to work here?"
    ]
  };
  
  const handleStartPractice = () => {
    // Get a random question from the selected category
    const questions = sampleQuestions[activeTab];
    const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
    
    // Navigate to quiz page with the selected question
    navigate("/quiz", { 
      state: { 
        question: randomQuestion,
        type: activeTab
      } 
    });
  };
  
  const handleTabChange = (key) => {
    setActiveTab(key);
  };

  return (
    <div className="practice-page-root">
    <Layout className="practice-layout">
      <Content className="practice-content">
        <div className="practice-container">
          <div className="practice-header">
            <Title level={2} className="practice-title">
              <BookOutlined className="header-icon" />
              Interview Practice
            </Title>
            <Text type="secondary" className="practice-subtitle">
              Practice with real interview questions and get better at your next interview
            </Text>
          </div>
          
          <Card className="practice-card">
            <Tabs 
              activeKey={activeTab}
              onChange={handleTabChange}
              centered
              className="practice-tabs"
            >
              <TabPane 
                tab={
                  <span className="tab-label">
                    <CodeOutlined /> Technical Questions
                  </span>
                } 
                key="technical"
              />
              <TabPane 
                tab={
                  <span className="tab-label">
                    <TeamOutlined /> HR Questions
                  </span>
                } 
                key="hr"
              />
            </Tabs>
            
            <div className="practice-content-container">
              <div className="question-preview">
                <Title level={4} className="preview-title">
                  Sample {activeTab === 'hr' ? 'HR' : 'Technical'} Question:
                </Title>
                <Card className="sample-question-card">
                  <Text className="sample-question">
                    {sampleQuestions[activeTab][0]}
                  </Text>
                </Card>
                <Text type="secondary" className="preview-note">
                  {activeTab === 'hr' 
                    ? "Practice your behavioral and situational responses." 
                    : "Test your technical knowledge and problem-solving skills."}
                </Text>
              </div>
              
              <div className="practice-actions">
                <Button 
                  type="primary" 
                  size="large" 
                  onClick={handleStartPractice}
                  className="start-practice-btn"
                  icon={<ArrowRightOutlined />}
                >
                  Start Practice
                </Button>
                
                <Text type="secondary" className="practice-tip">
                  {activeTab === 'hr' 
                    ? "Tip: Structure your answers using the STAR method (Situation, Task, Action, Result)." 
                    : "Tip: Explain your thought process clearly and concisely."}
                </Text>
              </div>
            </div>
          </Card>
          
          <div className="practice-features">
            <Title level={4} className="features-title">Practice Features</Title>
            <div className="features-grid">
              <Card className="feature-card">
                <div className="feature-icon">
                  <CodeOutlined />
                </div>
                <Title level={5} className="feature-title">Technical Questions</Title>
                <Text className="feature-description">
                  Practice coding problems, system design, and technical concepts commonly asked in tech interviews.
                </Text>
              </Card>
              
              <Card className="feature-card">
                <div className="feature-icon">
                  <TeamOutlined />
                </div>
                <Title level={5} className="feature-title">HR Questions</Title>
                <Text className="feature-description">
                  Prepare for behavioral and situational questions that assess your soft skills and cultural fit.
                </Text>
              </Card>
              
              <Card className="feature-card">
                <div className="feature-icon">
                  <BookOutlined />
                </div>
                <Title level={5} className="feature-title">Unlimited Practice</Title>
                <Text className="feature-description">
                  Get a new random question each time you click "Next Question" to keep practicing.
                </Text>
              </Card>
            </div>
          </div>
        </div>
      </Content>
    </Layout>
    </div>
  );
};

export default PracticePage;
