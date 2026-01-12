import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CategoryCard = ({ 
  title, 
  description, 
  icon, 
  route, 
  recentActivity, 
  nextStep,
  bgColor = "bg-card",
  iconColor = "text-primary"
}) => {
  const navigate = useNavigate();

  const handleStartPractice = () => {
    navigate(route);
  };

  return (
    <div className={`${bgColor} rounded-xl p-6 shadow-card hover:shadow-md transition-all duration-300 hover-scale border border-border`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${iconColor === 'text-primary' ? 'bg-primary/10' : 'bg-muted'} rounded-lg flex items-center justify-center`}>
          <Icon name={icon} size={24} className={iconColor} />
        </div>
        {recentActivity && (
          <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
        )}
      </div>
      
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>
      
      {nextStep && (
        <div className="mb-4 p-3 bg-muted/50 rounded-lg">
          <p className="text-xs font-medium text-foreground mb-1">Next Step:</p>
          <p className="text-xs text-muted-foreground">{nextStep}</p>
        </div>
      )}
      
      <Button 
        variant="outline" 
        fullWidth 
        onClick={handleStartPractice}
        iconName="Play"
        iconPosition="left"
      >
        Start Practice
      </Button>
    </div>
  );
};

export default CategoryCard;