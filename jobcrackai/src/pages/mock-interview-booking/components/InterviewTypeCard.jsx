import React from 'react';
import Icon from '../../../components/AppIcon';

const InterviewTypeCard = ({ type, isSelected, onSelect }) => {
  const typeConfig = {
    technical: {
      icon: 'Code',
      title: 'Technical Interview',
      description: 'Coding challenges, system design, and technical problem-solving',
      duration: '60-90 minutes',
      color: 'bg-blue-50 border-blue-200 text-blue-800',
      selectedColor: 'bg-blue-100 border-blue-400'
    },
    hr: {
      icon: 'Users',
      title: 'HR Interview',
      description: 'Behavioral questions, company culture fit, and career goals',
      duration: '30-45 minutes',
      color: 'bg-green-50 border-green-200 text-green-800',
      selectedColor: 'bg-green-100 border-green-400'
    },
    behavioral: {
      icon: 'MessageCircle',
      title: 'Behavioral Interview',
      description: 'Situational questions, leadership scenarios, and soft skills',
      duration: '45-60 minutes',
      color: 'bg-purple-50 border-purple-200 text-purple-800',
      selectedColor: 'bg-purple-100 border-purple-400'
    }
  };

  const config = typeConfig[type];

  return (
    <button
      onClick={() => onSelect(type)}
      className={`w-full p-4 rounded-lg border-2 transition-micro hover-scale text-left ${
        isSelected ? config.selectedColor : `${config.color} hover:opacity-80`
      }`}
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/50 flex items-center justify-center">
          <Icon name={config.icon} size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm mb-1">{config.title}</h3>
          <p className="text-xs opacity-80 mb-2 line-clamp-2">{config.description}</p>
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={12} />
            <span className="text-xs font-medium">{config.duration}</span>
          </div>
        </div>
        {isSelected && (
          <div className="flex-shrink-0">
            <Icon name="Check" size={16} className="text-current" />
          </div>
        )}
      </div>
    </button>
  );
};

export default InterviewTypeCard;