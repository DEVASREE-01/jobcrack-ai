import React from 'react';
import MentorCard from './MentorCard';

const TimeSlotGrid = ({ selectedDate, timeSlots, onBookSession, selectedSlot }) => {
  if (!selectedDate) {
    return (
      <div className="bg-card rounded-lg border border-border p-8 text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Select a Date</h3>
        <p className="text-muted-foreground">Choose a date from the calendar to view available time slots and mentors.</p>
      </div>
    );
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-4">
      {/* Selected Date Header */}
      <div className="bg-card rounded-lg border border-border p-4">
        <h3 className="text-lg font-semibold text-foreground mb-1">
          Available Sessions
        </h3>
        <p className="text-muted-foreground text-sm">
          {formatDate(selectedDate)}
        </p>
      </div>

      {/* Time Slots */}
      <div className="space-y-6">
        {timeSlots.map((slot, index) => (
          <div key={index} className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <h4 className="font-semibold text-foreground">{slot.time}</h4>
              <span className="text-xs text-muted-foreground">
                ({slot.mentors.length} mentor{slot.mentors.length !== 1 ? 's' : ''} available)
              </span>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {slot.mentors.map((mentor) => (
                <MentorCard
                  key={mentor.id}
                  mentor={mentor}
                  timeSlot={slot.time}
                  onBook={onBookSession}
                  isSelected={selectedSlot?.mentorId === mentor.id && selectedSlot?.time === slot.time}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {timeSlots.length === 0 && (
        <div className="bg-card rounded-lg border border-border p-8 text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No Sessions Available</h3>
          <p className="text-muted-foreground">
            There are no available time slots for the selected date. Please choose another date.
          </p>
        </div>
      )}
    </div>
  );
};

export default TimeSlotGrid;