import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActionButtons = ({ quizData, userPerformance }) => {
  const navigate = useNavigate();
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);

  const handleRetakeQuiz = () => {
    navigate('/quiz-interface', { 
      state: { 
        category: quizData.category,
        difficulty: quizData.difficulty,
        retake: true 
      } 
    });
  };

  const handlePracticeWeakAreas = () => {
    const weakCategories = userPerformance.categoryPerformance
      .filter(cat => cat.percentage < 60)
      .map(cat => cat.name);
    
    navigate('/quiz-interface', { 
      state: { 
        categories: weakCategories,
        focusMode: true 
      } 
    });
  };

  const handleShareResults = () => {
    setShowShareModal(true);
  };

  const shareToSocial = (platform) => {
    const shareText = `I just scored ${userPerformance.percentage}% on JobCrack.AI quiz! 🎯 #JobCrackAI #InterviewPrep`;
    const shareUrl = window.location.href;
    
    let url = '';
    switch (platform) {
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'linkedin':
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      default:
        return;
    }
    
    window.open(url, '_blank', 'width=600,height=400');
    setShareSuccess(true);
    setTimeout(() => {
      setShareSuccess(false);
      setShowShareModal(false);
    }, 2000);
  };

  const copyToClipboard = () => {
    const shareText = `I just scored ${userPerformance.percentage}% on JobCrack.AI quiz! Check it out: ${window.location.href}`;
    navigator.clipboard.writeText(shareText).then(() => {
      setShareSuccess(true);
      setTimeout(() => {
        setShareSuccess(false);
        setShowShareModal(false);
      }, 2000);
    });
  };

  const goToDashboard = () => {
    navigate('/dashboard');
  };

  const goToResources = () => {
    navigate('/resume-tips-templates');
  };

  return (
    <>
      <div className="bg-card rounded-lg shadow-card p-6 mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">What's Next?</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Retake Quiz */}
          <Button
            variant="outline"
            onClick={handleRetakeQuiz}
            iconName="RotateCcw"
            iconPosition="left"
            className="h-auto p-4 flex-col space-y-2"
          >
            <div className="text-center">
              <div className="font-medium">Retake Quiz</div>
              <div className="text-xs text-muted-foreground mt-1">
                Try again to improve your score
              </div>
            </div>
          </Button>

          {/* Practice Weak Areas */}
          <Button
            variant="default"
            onClick={handlePracticeWeakAreas}
            iconName="Target"
            iconPosition="left"
            className="h-auto p-4 flex-col space-y-2"
          >
            <div className="text-center">
              <div className="font-medium">Practice Weak Areas</div>
              <div className="text-xs opacity-80 mt-1">
                Focus on areas needing improvement
              </div>
            </div>
          </Button>

          {/* Share Results */}
          <Button
            variant="secondary"
            onClick={handleShareResults}
            iconName="Share2"
            iconPosition="left"
            className="h-auto p-4 flex-col space-y-2"
          >
            <div className="text-center">
              <div className="font-medium">Share Results</div>
              <div className="text-xs opacity-80 mt-1">
                Share your achievement
              </div>
            </div>
          </Button>

          {/* View Resources */}
          <Button
            variant="ghost"
            onClick={goToResources}
            iconName="BookOpen"
            iconPosition="left"
            className="h-auto p-4 flex-col space-y-2"
          >
            <div className="text-center">
              <div className="font-medium">Study Resources</div>
              <div className="text-xs text-muted-foreground mt-1">
                Access tips and templates
              </div>
            </div>
          </Button>
        </div>

        {/* Additional Actions */}
        <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-6 border-t border-border">
          <Button
            variant="outline"
            onClick={goToDashboard}
            iconName="Home"
            iconPosition="left"
            className="flex-1"
          >
            Back to Dashboard
          </Button>
          
          <Button
            variant="outline"
            onClick={() => navigate('/mock-interview-booking')}
            iconName="Calendar"
            iconPosition="left"
            className="flex-1"
          >
            Book Mock Interview
          </Button>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-1100 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowShareModal(false)} />
          <div className="relative bg-card rounded-lg shadow-modal max-w-md w-full animate-scale-in">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Share Your Results</h3>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-micro"
                >
                  <Icon name="X" size={18} />
                </button>
              </div>

              {shareSuccess ? (
                <div className="text-center py-8">
                  <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-4" />
                  <p className="text-foreground font-medium">Shared successfully!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-muted/30 rounded-lg p-4 text-center">
                    <p className="text-sm text-muted-foreground mb-2">Your Score</p>
                    <p className="text-2xl font-bold text-foreground">
                      {userPerformance.percentage}%
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {userPerformance.score}/{userPerformance.totalQuestions} correct
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => shareToSocial('twitter')}
                      className="flex flex-col items-center space-y-2 p-4 border border-border rounded-lg hover:bg-muted transition-micro hover-scale"
                    >
                      <Icon name="Twitter" size={24} className="text-primary" />
                      <span className="text-xs font-medium">Twitter</span>
                    </button>
                    
                    <button
                      onClick={() => shareToSocial('linkedin')}
                      className="flex flex-col items-center space-y-2 p-4 border border-border rounded-lg hover:bg-muted transition-micro hover-scale"
                    >
                      <Icon name="Linkedin" size={24} className="text-primary" />
                      <span className="text-xs font-medium">LinkedIn</span>
                    </button>
                    
                    <button
                      onClick={() => shareToSocial('facebook')}
                      className="flex flex-col items-center space-y-2 p-4 border border-border rounded-lg hover:bg-muted transition-micro hover-scale"
                    >
                      <Icon name="Facebook" size={24} className="text-primary" />
                      <span className="text-xs font-medium">Facebook</span>
                    </button>
                  </div>

                  <button
                    onClick={copyToClipboard}
                    className="w-full flex items-center justify-center space-x-2 p-3 border border-border rounded-lg hover:bg-muted transition-micro hover-scale"
                  >
                    <Icon name="Copy" size={18} />
                    <span className="text-sm font-medium">Copy Link</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ActionButtons;