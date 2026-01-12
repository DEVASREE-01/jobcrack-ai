import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/DomainSelection.css';

const domains = [
  {
    id: 'technical',
    name: 'Technical',
    description: 'Programming, Algorithms, Data Structures, System Design',
    icon: '💻',
    color: '#4F46E5'
  },
  {
    id: 'aptitude',
    name: 'Aptitude',
    description: 'Quantitative, Logical, Verbal, and Reasoning',
    icon: '🧮',
    color: '#10B981'
  },
  {
    id: 'hr',
    name: 'HR Interview',
    description: 'Behavioral, Situational, and HR Questions',
    icon: '👔',
    color: '#F59E0B'
  },
  {
    id: 'coding',
    name: 'Coding',
    description: 'DSA Problems, Algorithm Challenges',
    icon: '👨‍💻',
    color: '#8B5CF6'
  }
];

const DomainSelection = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleDomainSelect = async (domainId) => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Add a small delay to show loading state
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Navigate to the quiz interface with the selected domain
      navigate(`/quiz-interface/${domainId}`);
    } catch (err) {
      console.error('Error navigating to quiz:', err);
      setError('Failed to load the quiz. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="domain-selection-container">
      <h1>Select Your Domain</h1>
      <p className="subtitle">Choose a domain to start your practice session</p>
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
      
      <div className="domains-grid">
        {domains.map((domain) => (
          <div 
            key={domain.id}
            className={`domain-card ${isLoading ? 'loading' : ''}`}
            onClick={() => !isLoading && handleDomainSelect(domain.id)}
            style={{ '--domain-color': domain.color }}
          >
            {isLoading ? (
              <div className="loading-spinner">
                <div className="spinner"></div>
              </div>
            ) : (
              <>
                <div className="domain-icon">{domain.icon}</div>
                <h3>{domain.name}</h3>
                <p>{domain.description}</p>
                <div className="domain-footer">
                  <span>Start Practice →</span>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DomainSelection;
