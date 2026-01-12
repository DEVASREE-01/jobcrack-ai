import React from 'react';
import Icon from '../../../components/AppIcon';

const QuestionPalette = ({ 
  questions, 
  currentQuestion, 
  answeredQuestions, 
  markedQuestions, 
  onQuestionSelect,
  isOpen,
  onToggle 
}) => {
  const getQuestionStatus = (questionIndex) => {
    const questionId = questions[questionIndex]?.id;
    if (questionIndex === currentQuestion) return 'current';
    if (answeredQuestions.includes(questionId)) return 'answered';
    if (markedQuestions.includes(questionId)) return 'marked';
    return 'unanswered';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'current': return 'bg-primary text-primary-foreground';
      case 'answered': return 'bg-success text-success-foreground';
      case 'marked': return 'bg-warning text-warning-foreground';
      default: return 'bg-muted text-muted-foreground hover:bg-muted/80';
    }
  };

  const getStatusCount = (status) => {
    return questions.filter((_, index) => getQuestionStatus(index) === status).length;
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={onToggle}
        className="md:hidden fixed bottom-20 right-4 z-50 w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-lg flex items-center justify-center transition-micro hover-scale"
      >
        <Icon name={isOpen ? "X" : "Grid3x3"} size={20} />
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={onToggle}
        />
      )}

      {/* Question Palette */}
      <div className={`
        fixed md:static inset-y-0 right-0 z-50 md:z-auto
        w-80 md:w-full bg-card border-l md:border-l-0 md:border border-border
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
        md:rounded-lg overflow-hidden
      `}>
        {/* Header */}
        <div className="p-4 border-b border-border bg-muted/30">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-foreground">Question Palette</h3>
            <button
              onClick={onToggle}
              className="md:hidden p-1 hover:bg-muted rounded"
            >
              <Icon name="X" size={18} />
            </button>
          </div>
          
          {/* Status Legend */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded"></div>
              <span className="text-muted-foreground">Answered ({getStatusCount('answered')})</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded"></div>
              <span className="text-muted-foreground">Marked ({getStatusCount('marked')})</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded"></div>
              <span className="text-muted-foreground">Current</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-muted rounded"></div>
              <span className="text-muted-foreground">Not Visited ({getStatusCount('unanswered')})</span>
            </div>
          </div>
        </div>

        {/* Question Grid */}
        <div className="p-4 max-h-96 md:max-h-full overflow-y-auto">
          <div className="grid grid-cols-5 gap-2">
            {questions.map((question, index) => {
              const status = getQuestionStatus(index);
              return (
                <button
                  key={question.id}
                  onClick={() => {
                    onQuestionSelect(index);
                    onToggle();
                  }}
                  className={`
                    w-10 h-10 rounded-lg text-sm font-medium transition-micro hover-scale
                    ${getStatusColor(status)}
                  `}
                  title={`Question ${index + 1} - ${status}`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Summary */}
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="text-sm text-muted-foreground space-y-1">
            <div className="flex justify-between">
              <span>Total Questions:</span>
              <span className="font-medium">{questions.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Attempted:</span>
              <span className="font-medium text-success">
                {getStatusCount('answered')}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Remaining:</span>
              <span className="font-medium text-warning">
                {getStatusCount('unanswered')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QuestionPalette;