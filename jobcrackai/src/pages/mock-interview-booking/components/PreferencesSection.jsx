import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const PreferencesSection = ({ preferences, onPreferenceChange }) => {
  const focusAreaOptions = [
    { value: 'algorithms', label: 'Data Structures & Algorithms' },
    { value: 'system-design', label: 'System Design' },
    { value: 'behavioral', label: 'Behavioral Questions' },
    { value: 'leadership', label: 'Leadership & Management' },
    { value: 'technical-depth', label: 'Technical Deep Dive' },
    { value: 'problem-solving', label: 'Problem Solving' },
    { value: 'communication', label: 'Communication Skills' },
    { value: 'company-culture', label: 'Company Culture Fit' }
  ];

  const experienceLevelOptions = [
    { value: 'entry', label: 'Entry Level (0-2 years)' },
    { value: 'mid', label: 'Mid Level (3-5 years)' },
    { value: 'senior', label: 'Senior Level (6-10 years)' },
    { value: 'lead', label: 'Lead/Principal (10+ years)' },
    { value: 'executive', label: 'Executive/Director' }
  ];

  const industryOptions = [
    { value: 'technology', label: 'Technology' },
    { value: 'finance', label: 'Finance & Banking' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'retail', label: 'Retail & E-commerce' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'education', label: 'Education' },
    { value: 'startup', label: 'Startup' }
  ];

  const handleInputChange = (field, value) => {
    onPreferenceChange({
      ...preferences,
      [field]: value
    });
  };

  const handleCheckboxChange = (field, checked) => {
    onPreferenceChange({
      ...preferences,
      [field]: checked
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Interview Preferences</h3>
        <p className="text-sm text-muted-foreground">
          Help us match you with the right mentor by specifying your preferences.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Focus Areas */}
        <Select
          label="Primary Focus Areas"
          description="Select up to 3 areas you want to focus on"
          multiple
          searchable
          options={focusAreaOptions}
          value={preferences.focusAreas || []}
          onChange={(value) => handleInputChange('focusAreas', value)}
          className="col-span-full"
        />

        {/* Experience Level */}
        <Select
          label="Your Experience Level"
          description="This helps mentors tailor questions appropriately"
          options={experienceLevelOptions}
          value={preferences.experienceLevel || ''}
          onChange={(value) => handleInputChange('experienceLevel', value)}
        />

        {/* Target Industry */}
        <Select
          label="Target Industry"
          description="Industry you're interviewing for"
          options={industryOptions}
          value={preferences.targetIndustry || ''}
          onChange={(value) => handleInputChange('targetIndustry', value)}
        />
      </div>

      {/* Special Requirements */}
      <Input
        label="Special Requirements or Notes"
        type="text"
        placeholder="e.g., specific technologies, interview format preferences, accessibility needs..."
        description="Any specific requirements or additional information for your mentor"
        value={preferences.specialRequirements || ''}
        onChange={(e) => handleInputChange('specialRequirements', e.target.value)}
        className="col-span-full"
      />

      {/* Additional Preferences */}
      <div className="space-y-4">
        <h4 className="font-medium text-foreground">Additional Preferences</h4>
        
        <div className="space-y-3">
          <Checkbox
            label="Record session for review"
            description="Allow recording of the session for your personal review (with mentor consent)"
            checked={preferences.recordSession || false}
            onChange={(e) => handleCheckboxChange('recordSession', e.target.checked)}
          />
          
          <Checkbox
            label="Receive detailed feedback report"
            description="Get a comprehensive written feedback report after the session"
            checked={preferences.detailedFeedback || false}
            onChange={(e) => handleCheckboxChange('detailedFeedback', e.target.checked)}
          />
          
          <Checkbox
            label="Follow-up session recommendations"
            description="Receive suggestions for follow-up sessions based on performance"
            checked={preferences.followUpRecommendations || false}
            onChange={(e) => handleCheckboxChange('followUpRecommendations', e.target.checked)}
          />
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="pt-4 border-t border-border">
        <h4 className="font-medium text-foreground mb-3">Notification Preferences</h4>
        
        <div className="space-y-3">
          <Checkbox
            label="Email reminders"
            description="Receive email reminders 24 hours and 1 hour before your session"
            checked={preferences.emailReminders !== false}
            onChange={(e) => handleCheckboxChange('emailReminders', e.target.checked)}
          />
          
          <Checkbox
            label="SMS notifications"
            description="Get SMS notifications for session confirmations and reminders"
            checked={preferences.smsNotifications || false}
            onChange={(e) => handleCheckboxChange('smsNotifications', e.target.checked)}
          />
          
          <Checkbox
            label="Calendar integration"
            description="Automatically add sessions to your calendar with meeting links"
            checked={preferences.calendarIntegration !== false}
            onChange={(e) => handleCheckboxChange('calendarIntegration', e.target.checked)}
          />
        </div>
      </div>
    </div>
  );
};

export default PreferencesSection;