import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CalendarComponent = ({ selectedDate, onDateSelect, availabilityData }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getAvailabilityStatus = (date) => {
    if (!date) return null;
    const dateStr = date.toISOString().split('T')[0];
    return availabilityData[dateStr] || 'unavailable';
  };

  const getAvailabilityColor = (status) => {
    switch (status) {
      case 'high': return 'bg-green-100 text-green-800 border-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'unavailable': return 'bg-gray-100 text-gray-400 border-gray-200';
      default: return 'bg-gray-50 text-gray-600 border-gray-200';
    }
  };

  const isToday = (date) => {
    if (!date) return false;
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date) => {
    if (!date || !selectedDate) return false;
    return date.toDateString() === selectedDate.toDateString();
  };

  const isPastDate = (date) => {
    if (!date) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const navigateMonth = (direction) => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      newMonth.setMonth(prev.getMonth() + direction);
      return newMonth;
    });
  };

  const days = getDaysInMonth(currentMonth);

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => navigateMonth(-1)}
          className="p-2 hover:bg-muted rounded-lg transition-micro hover-scale"
        >
          <Icon name="ChevronLeft" size={18} />
        </button>
        
        <h3 className="text-lg font-semibold text-foreground">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h3>
        
        <button
          onClick={() => navigateMonth(1)}
          className="p-2 hover:bg-muted rounded-lg transition-micro hover-scale"
        >
          <Icon name="ChevronRight" size={18} />
        </button>
      </div>

      {/* Days of Week Header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((date, index) => {
          if (!date) {
            return <div key={index} className="aspect-square" />;
          }

          const availability = getAvailabilityStatus(date);
          const availabilityColor = getAvailabilityColor(availability);
          const disabled = isPastDate(date) || availability === 'unavailable';

          return (
            <button
              key={index}
              onClick={() => !disabled && onDateSelect(date)}
              disabled={disabled}
              className={`aspect-square flex items-center justify-center text-sm font-medium rounded-lg border transition-micro hover-scale relative ${
                isSelected(date)
                  ? 'bg-primary text-primary-foreground border-primary'
                  : disabled
                  ? 'cursor-not-allowed opacity-50'
                  : `${availabilityColor} hover:opacity-80`
              }`}
            >
              <span className="relative z-10">{date.getDate()}</span>
              
              {isToday(date) && !isSelected(date) && (
                <div className="absolute inset-0 rounded-lg border-2 border-primary/50" />
              )}
              
              {availability !== 'unavailable' && !disabled && !isSelected(date) && (
                <div className={`absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full ${
                  availability === 'high' ? 'bg-green-500' :
                  availability === 'medium'? 'bg-yellow-500' : 'bg-orange-500'
                }`} />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-muted-foreground">High availability</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-yellow-500 rounded-full" />
            <span className="text-muted-foreground">Limited slots</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-orange-500 rounded-full" />
            <span className="text-muted-foreground">Few slots</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarComponent;