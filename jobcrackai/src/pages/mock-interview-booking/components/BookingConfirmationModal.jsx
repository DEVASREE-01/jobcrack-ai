import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const BookingConfirmationModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  bookingDetails, 
  isLoading 
}) => {
  if (!isOpen || !bookingDetails) return null;

  const { mentor, date, timeSlot, interviewType, preferences } = bookingDetails;

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const preparationTips = [
    "Test your camera and microphone 15 minutes before the session",
    "Prepare your resume and have it ready to share",
    "Research common questions for your interview type",
    "Have a pen and paper ready for notes",
    "Ensure stable internet connection",
    "Find a quiet, well-lit space for the interview"
  ];

  const sessionDetails = [
    { label: 'Date', value: formatDate(date), icon: 'Calendar' },
    { label: 'Time', value: `${timeSlot} (${mentor.timezone})`, icon: 'Clock' },
    { label: 'Duration', value: '60 minutes', icon: 'Timer' },
    { label: 'Type', value: interviewType.charAt(0).toUpperCase() + interviewType.slice(1), icon: 'FileText' },
    { label: 'Platform', value: 'Google Meet', icon: 'Video' }
  ];

  return (
    <div className="fixed inset-0 z-1100 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-card rounded-lg shadow-modal max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border p-6 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-foreground">Confirm Your Booking</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Review your session details before confirming
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-micro hover-scale"
            >
              <Icon name="X" size={20} />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Mentor Information */}
          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="font-semibold text-foreground mb-3">Your Mentor</h3>
            <div className="flex items-start space-x-4">
              <div className="relative">
                <Image
                  src={mentor.avatar}
                  alt={mentor.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-card" />
              </div>
              
              <div className="flex-1">
                <h4 className="font-semibold text-foreground">{mentor.name}</h4>
                <p className="text-sm text-muted-foreground mb-2">{mentor.title}</p>
                
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={12} className="text-yellow-500 fill-current" />
                    <span>{mentor.rating} ({mentor.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Briefcase" size={12} />
                    <span>{mentor.experience} years exp.</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1 mt-2">
                  {mentor.expertise.slice(0, 4).map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Session Details */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Session Details</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {sessionDetails.map((detail, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name={detail.icon} size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{detail.label}</p>
                    <p className="text-sm font-medium text-foreground">{detail.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Focus Areas */}
          {preferences.focusAreas && preferences.focusAreas.length > 0 && (
            <div>
              <h3 className="font-semibold text-foreground mb-3">Focus Areas</h3>
              <div className="flex flex-wrap gap-2">
                {preferences.focusAreas.map((area, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-secondary/10 text-secondary text-sm rounded-full font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Preparation Tips */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Preparation Tips</h3>
            <div className="space-y-2">
              {preparationTips.map((tip, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <Icon name="CheckCircle" size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">{tip}</p>
                </div>
              ))}
            </div>
          </div>

          {/* What Happens Next */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-800 mb-2 flex items-center space-x-2">
              <Icon name="Info" size={16} />
              <span>What happens next?</span>
            </h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• You'll receive a confirmation email with meeting details</li>
              <li>• Calendar invite will be sent with Google Meet link</li>
              <li>• Reminder notifications 24 hours and 1 hour before</li>
              <li>• Preparation materials will be shared via email</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-card border-t border-border p-6 rounded-b-lg">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              <p>Session fee: <span className="font-semibold text-foreground">Free</span></p>
              <p className="text-xs">No cancellation fee if cancelled 24h+ in advance</p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={onClose}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button
                onClick={onConfirm}
                loading={isLoading}
                iconName="Calendar"
                iconPosition="left"
              >
                Confirm Booking
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmationModal;