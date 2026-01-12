import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuizSubmitModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  totalQuestions, 
  answeredQuestions, 
  markedQuestions,
  timeRemaining 
}) => {
  if (!isOpen) return null;

  const unansweredCount = totalQuestions - answeredQuestions.length;
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-1100 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card rounded-lg shadow-modal max-w-md w-full animate-scale-in">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center">
              <Icon name="AlertTriangle" size={24} className="text-warning" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">Submit Quiz?</h3>
              <p className="text-sm text-muted-foreground">
                Review your progress before submitting
              </p>
            </div>
          </div>

          {/* Quiz Summary */}
          <div className="space-y-4 mb-6">
            <div className="bg-muted/50 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Questions:</span>
                  <span className="font-medium text-foreground">{totalQuestions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time Remaining:</span>
                  <span className="font-medium text-foreground font-mono">
                    {formatTime(timeRemaining)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-success">Answered:</span>
                  <span className="font-medium text-success">{answeredQuestions.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-warning">Marked:</span>
                  <span className="font-medium text-warning">{markedQuestions.length}</span>
                </div>
              </div>
            </div>

            {unansweredCount > 0 && (
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="AlertCircle" size={16} className="text-warning" />
                  <span className="text-sm font-medium text-warning">
                    {unansweredCount} question{unansweredCount > 1 ? 's' : ''} unanswered
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  You can still go back and answer remaining questions.
                </p>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
            >
              Review Answers
            </Button>
            <Button
              variant="success"
              iconName="Check"
              iconPosition="right"
              onClick={onConfirm}
            >
              Submit Quiz
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizSubmitModal;