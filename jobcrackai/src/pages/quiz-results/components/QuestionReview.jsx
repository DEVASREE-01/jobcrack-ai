import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const QuestionReview = ({ questions, userAnswers }) => {
  const [filter, setFilter] = useState('all');
  const [expandedQuestions, setExpandedQuestions] = useState(new Set());
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState(new Set());

  const filteredQuestions = questions.filter(question => {
    if (filter === 'incorrect') {
      return userAnswers[question.id] !== question.correctAnswer;
    }
    if (filter === 'correct') {
      return userAnswers[question.id] === question.correctAnswer;
    }
    if (filter === 'unanswered') {
      return !userAnswers[question.id];
    }
    return true;
  });

  const toggleExpanded = (questionId) => {
    const newExpanded = new Set(expandedQuestions);
    if (newExpanded.has(questionId)) {
      newExpanded.delete(questionId);
    } else {
      newExpanded.add(questionId);
    }
    setExpandedQuestions(newExpanded);
  };

  const toggleBookmark = (questionId) => {
    const newBookmarked = new Set(bookmarkedQuestions);
    if (newBookmarked.has(questionId)) {
      newBookmarked.delete(questionId);
    } else {
      newBookmarked.add(questionId);
    }
    setBookmarkedQuestions(newBookmarked);
  };

  const getAnswerStatus = (question) => {
    const userAnswer = userAnswers[question.id];
    if (!userAnswer) return 'unanswered';
    return userAnswer === question.correctAnswer ? 'correct' : 'incorrect';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'correct': return { icon: 'CheckCircle', color: 'text-success' };
      case 'incorrect': return { icon: 'XCircle', color: 'text-destructive' };
      default: return { icon: 'MinusCircle', color: 'text-muted-foreground' };
    }
  };

  const filterOptions = [
    { key: 'all', label: 'All Questions', count: questions.length },
    { key: 'incorrect', label: 'Incorrect', count: questions.filter(q => userAnswers[q.id] !== q.correctAnswer).length },
    { key: 'correct', label: 'Correct', count: questions.filter(q => userAnswers[q.id] === q.correctAnswer).length },
    { key: 'unanswered', label: 'Unanswered', count: questions.filter(q => !userAnswers[q.id]).length }
  ];

  return (
    <div className="bg-card rounded-lg shadow-card p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Question Review</h3>
        <div className="flex items-center space-x-2 text-muted-foreground">
          <Icon name="BookOpen" size={18} />
          <span className="text-sm">{filteredQuestions.length} Questions</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filterOptions.map(option => (
          <button
            key={option.key}
            onClick={() => setFilter(option.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-micro hover-scale ${
              filter === option.key
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
            }`}
          >
            {option.label} ({option.count})
          </button>
        ))}
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.map((question, index) => {
          const status = getAnswerStatus(question);
          const statusConfig = getStatusIcon(status);
          const isExpanded = expandedQuestions.has(question.id);
          const isBookmarked = bookmarkedQuestions.has(question.id);

          return (
            <div
              key={question.id}
              className="border border-border rounded-lg overflow-hidden transition-micro hover:shadow-md"
            >
              {/* Question Header */}
              <div className="p-4 bg-muted/30">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-muted-foreground">
                        Q{index + 1}
                      </span>
                      <Icon 
                        name={statusConfig.icon} 
                        size={18} 
                        className={statusConfig.color} 
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground mb-2">
                        {question.question}
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span>Category: {question.category}</span>
                        <span>Difficulty: {question.difficulty}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleBookmark(question.id)}
                      className={`p-2 rounded-lg transition-micro hover-scale ${
                        isBookmarked 
                          ? 'text-warning bg-warning/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                    >
                      <Icon name="Bookmark" size={16} />
                    </button>
                    <button
                      onClick={() => toggleExpanded(question.id)}
                      className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-micro hover-scale"
                    >
                      <Icon 
                        name="ChevronDown" 
                        size={16} 
                        className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="p-4 space-y-4">
                  {/* Options */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground mb-3">Options:</p>
                    {question.options.map((option, optionIndex) => {
                      const isUserAnswer = userAnswers[question.id] === option;
                      const isCorrectAnswer = question.correctAnswer === option;
                      
                      let optionClass = 'bg-muted/30 text-foreground';
                      if (isCorrectAnswer) {
                        optionClass = 'bg-success/10 text-success border-success/20';
                      } else if (isUserAnswer && !isCorrectAnswer) {
                        optionClass = 'bg-destructive/10 text-destructive border-destructive/20';
                      }

                      return (
                        <div
                          key={optionIndex}
                          className={`p-3 rounded-lg border ${optionClass} flex items-center space-x-3`}
                        >
                          <span className="text-sm font-medium">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>
                          <span className="text-sm flex-1">{option}</span>
                          {isCorrectAnswer && (
                            <Icon name="Check" size={16} className="text-success" />
                          )}
                          {isUserAnswer && !isCorrectAnswer && (
                            <Icon name="X" size={16} className="text-destructive" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation */}
                  {question.explanation && (
                    <div className="bg-primary/5 border border-primary/10 rounded-lg p-4">
                      <div className="flex items-start space-x-3">
                        <Icon name="Lightbulb" size={18} className="text-primary mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground mb-2">Explanation:</p>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {question.explanation}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Study Materials */}
                  {question.studyLinks && question.studyLinks.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      <span className="text-sm font-medium text-foreground">Study Materials:</span>
                      {question.studyLinks.map((link, linkIndex) => (
                        <a
                          key={linkIndex}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 px-3 py-1 bg-accent/10 text-accent rounded-full text-xs hover:bg-accent/20 transition-micro hover-scale"
                        >
                          <Icon name="ExternalLink" size={12} />
                          <span>{link.title}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredQuestions.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No questions match the selected filter.</p>
        </div>
      )}
    </div>
  );
};

export default QuestionReview;