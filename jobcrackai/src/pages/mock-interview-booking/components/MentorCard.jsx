import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const MentorCard = ({ mentor, timeSlot, onBook, isSelected }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={12}
        className={index < Math.floor(rating) ? 'text-yellow-500 fill-current' : 'text-gray-300'}
      />
    ));
  };

  return (
    <div className={`bg-card rounded-lg border transition-micro hover-scale ${
      isSelected ? 'border-primary shadow-md' : 'border-border hover:border-primary/50'
    }`}>
      <div className="p-4">
        {/* Mentor Header */}
        <div className="flex items-start space-x-3 mb-3">
          <div className="relative">
            <Image
              src={mentor.avatar}
              alt={mentor.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-card ${
              mentor.isOnline ? 'bg-green-500' : 'bg-gray-400'
            }`} />
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-foreground text-sm mb-1 flex items-center gap-2">
              {mentor.name}
              <span className="px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wide bg-purple-600/10 text-purple-700 border border-purple-600/20">AI Bot</span>
            </h4>
            <p className="text-xs text-muted-foreground mb-1">{mentor.title}</p>
            <div className="flex items-center space-x-1">
              {renderStars(mentor.rating)}
              <span className="text-xs text-muted-foreground ml-1">
                {mentor.rating} ({mentor.reviewCount})
              </span>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-sm font-semibold text-foreground">{timeSlot}</div>
            <div className="text-xs text-muted-foreground">{mentor.timezone}</div>
          </div>
        </div>

        {/* Experience & Expertise */}
        <div className="mb-3">
          <div className="flex items-center space-x-1 mb-2">
            <Icon name="Briefcase" size={12} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              {mentor.experience} years experience
            </span>
          </div>
          
          <div className="flex flex-wrap gap-1">
            {mentor.expertise.slice(0, 3).map((skill, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
              >
                {skill}
              </span>
            ))}
            {mentor.expertise.length > 3 && (
              <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                +{mentor.expertise.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Bio */}
        <p className="text-xs text-muted-foreground mb-4 line-clamp-2">
          {mentor.bio}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between mb-4 text-xs">
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={12} className="text-muted-foreground" />
            <span className="text-muted-foreground">{mentor.studentsHelped} students</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={12} className="text-muted-foreground" />
            <span className="text-muted-foreground">{mentor.responseTime}</span>
          </div>
        </div>

        {/* Book Button */}
        <button
          onClick={() => onBook(mentor, timeSlot)}
          className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-micro hover-scale ${
            mentor.isAvailable
              ? 'bg-primary text-primary-foreground hover:bg-primary/90'
              : 'bg-muted text-muted-foreground cursor-not-allowed'
          }`}
          disabled={!mentor.isAvailable}
        >
          {mentor.isAvailable ? 'Book AI Session' : 'Not Available'}
        </button>
      </div>
    </div>
  );
};

export default MentorCard;