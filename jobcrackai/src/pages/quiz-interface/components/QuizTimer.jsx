import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const QuizTimer = ({ 
  initialTime = 1800, // 30 minutes in seconds
  onTimeUp,
  onWarning 
}) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isWarning, setIsWarning] = useState(false);
  const [isCritical, setIsCritical] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeUp?.();
          return 0;
        }
        
        // Warning at 5 minutes (300 seconds)
        if (prev === 300 && !isWarning) {
          setIsWarning(true);
          onWarning?.('5 minutes remaining');
        }
        
        // Critical at 1 minute (60 seconds)
        if (prev === 60 && !isCritical) {
          setIsCritical(true);
          onWarning?.('1 minute remaining');
        }
        
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onTimeUp, onWarning, isWarning, isCritical]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimerColor = () => {
    if (timeLeft <= 60) return 'text-destructive'; // Critical - red
    if (timeLeft <= 300) return 'text-warning'; // Warning - amber
    return 'text-foreground'; // Normal
  };

  const getProgressPercentage = () => {
    return ((initialTime - timeLeft) / initialTime) * 100;
  };

  return (
    <div className="flex items-center space-x-3">
      {/* Timer Icon */}
      <div className={`p-2 rounded-lg ${
        timeLeft <= 60 ? 'bg-destructive/10' : 
        timeLeft <= 300 ? 'bg-warning/10': 'bg-muted'
      }`}>
        <Icon 
          name="Clock" 
          size={18} 
          className={getTimerColor()}
        />
      </div>

      {/* Time Display */}
      <div className="flex flex-col">
        <span className={`font-mono text-lg font-bold ${getTimerColor()}`}>
          {formatTime(timeLeft)}
        </span>
        <span className="text-xs text-muted-foreground">
          Time Remaining
        </span>
      </div>

      {/* Progress Ring (Mobile) */}
      <div className="md:hidden relative w-8 h-8">
        <svg className="w-8 h-8 transform -rotate-90" viewBox="0 0 32 32">
          <circle
            cx="16"
            cy="16"
            r="14"
            stroke="currentColor"
            strokeWidth="2"
            fill="transparent"
            className="text-muted"
          />
          <circle
            cx="16"
            cy="16"
            r="14"
            stroke="currentColor"
            strokeWidth="2"
            fill="transparent"
            strokeDasharray={`${2 * Math.PI * 14}`}
            strokeDashoffset={`${2 * Math.PI * 14 * (1 - getProgressPercentage() / 100)}`}
            className={getTimerColor()}
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Warning Indicator */}
      {(isWarning || isCritical) && (
        <div className={`animate-pulse p-1 rounded-full ${
          isCritical ? 'bg-destructive' : 'bg-warning'
        }`}>
          <Icon 
            name="AlertTriangle" 
            size={14} 
            className="text-white"
          />
        </div>
      )}
    </div>
  );
};

export default QuizTimer;