import React, { useState, useEffect } from 'react';
import AuthenticatedHeader from '../../components/ui/AuthenticatedHeader';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import InterviewTypeCard from './components/InterviewTypeCard';
import CalendarComponent from './components/CalendarComponent';
import TimeSlotGrid from './components/TimeSlotGrid';
import PreferencesSection from './components/PreferencesSection';
import BookingConfirmationModal from './components/BookingConfirmationModal';
import Icon from '../../components/AppIcon';
import RecordingPanel from './components/RecordingPanel';

const MockInterviewBooking = () => {
  const [selectedInterviewType, setSelectedInterviewType] = useState('technical');
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [preferences, setPreferences] = useState({
    focusAreas: [],
    experienceLevel: '',
    targetIndustry: '',
    specialRequirements: '',
    recordSession: false,
    detailedFeedback: true,
    followUpRecommendations: true,
    emailReminders: true,
    smsNotifications: false,
    calendarIntegration: true
  });
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [isBookingLoading, setIsBookingLoading] = useState(false);
  const [aiFeedback, setAiFeedback] = useState(null);
  const [availabilityData, setAvailabilityData] = useState({});
  const [sessionScheduled, setSessionScheduled] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedDomain, setSelectedDomain] = useState('java');
  const [questions, setQuestions] = useState([]);
  const [questionsLoading, setQuestionsLoading] = useState(false);
  const [questionsError, setQuestionsError] = useState('');
  const [feedbackHistory, setFeedbackHistory] = useState([]);

  // Fetch questions from backend
  const fetchQuestions = async (type, domain) => {
    try {
      setQuestionsError('');
      setQuestionsLoading(true);
      setQuestions([]);
      const params = new URLSearchParams({ type: type || 'technical', domain: domain || 'java' });
      const res = await fetch(`/api/questions?${params.toString()}`);
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data?.error || 'Failed to load questions');
      setQuestions(Array.isArray(data.questions) ? data.questions : []);
      setCurrentQuestionIndex(0);
    } catch (e) {
      setQuestionsError(e.message || 'Error loading questions');
      setQuestions([]);
    } finally {
      setQuestionsLoading(false);
    }
  };

  // Generate rolling availability for next 90 days
  useEffect(() => {
    const generateAvailability = () => {
      const map = {};
      const today = new Date();
      today.setHours(0,0,0,0);
      for (let i = 0; i < 90; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        const dateStr = d.toISOString().split('T')[0];
        const day = d.getDay();
        // Example distribution: weekends medium, weekdays high/medium/low mix
        let status = 'medium';
        if (day === 0 || day === 6) status = 'medium';
        else {
          const r = Math.random();
          status = r > 0.7 ? 'low' : r > 0.3 ? 'high' : 'medium';
        }
        map[dateStr] = status;
      }
      return map;
    };
    setAvailabilityData(generateAvailability());
  }, []);

  // Load questions whenever type or domain changes, or when session starts
  useEffect(() => {
    if (!sessionScheduled) return; // avoid prefetch until user starts session
    if (selectedInterviewType === 'technical') {
      fetchQuestions('technical', selectedDomain);
    } else {
      fetchQuestions(selectedInterviewType, 'general');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionScheduled, selectedInterviewType, selectedDomain]);

  // Mock AI bots (virtual interviewers)
  const mockMentors = [
    {
      id: 101,
      name: "Astra Bot",
      title: "AI Interviewer • Java/System Design",
      avatar: "https://robohash.org/astrabot.png?set=set2&size=150x150",
      rating: 4.9,
      reviewCount: 1027,
      experience: 999,
      expertise: ["Java", "System Design", "Algorithms", "Distributed Systems"],
      bio: "Astra is a virtual interviewer trained on expert rubrics and top interview patterns.",
      studentsHelped: 5000,
      responseTime: "Instant",
      timezone: "UTC",
      isOnline: true,
      isAvailable: true
    },
    {
      id: 102,
      name: "Neo Bot",
      title: "AI Interviewer • Spring/API Design",
      avatar: "https://robohash.org/neobot.png?set=set2&size=150x150",
      rating: 4.8,
      reviewCount: 889,
      experience: 999,
      expertise: ["Spring", "API Design", "Java", "Cloud Architecture"],
      bio: "Neo evaluates backend architecture decisions and code reasoning under time pressure.",
      studentsHelped: 4200,
      responseTime: "Instant",
      timezone: "UTC",
      isOnline: true,
      isAvailable: true
    },
    {
      id: 103,
      name: "Echo Bot",
      title: "AI Interviewer • Behavioral/Communication",
      avatar: "https://robohash.org/echobot.png?set=set2&size=150x150",
      rating: 4.9,
      reviewCount: 1203,
      experience: 999,
      expertise: ["Behavioral", "Leadership", "Collaboration"],
      bio: "Echo focuses on clarity, tone, and real-world STAR responses.",
      studentsHelped: 6000,
      responseTime: "Instant",
      timezone: "UTC",
      isOnline: true,
      isAvailable: true
    }
  ];

  // Generate time slots based on selected date
  const getTimeSlotsForDate = (date) => {
    if (!date) return [];

    const dateStr = date.toISOString().split('T')[0];
    const availability = availabilityData[dateStr];

    if (!availability || availability === 'unavailable') return [];

    const baseSlots = [
      { time: '9:00 AM - 10:00 AM', mentors: [mockMentors[0], mockMentors[2]] },
      { time: '10:30 AM - 11:30 AM', mentors: [mockMentors[1]] },
      { time: '2:00 PM - 3:00 PM', mentors: [mockMentors[0], mockMentors[1], mockMentors[2]] },
      { time: '3:30 PM - 4:30 PM', mentors: [mockMentors[2]] },
      { time: '5:00 PM - 6:00 PM', mentors: [mockMentors[0], mockMentors[1]] }
    ];

    // Filter slots based on availability
    switch (availability) {
      case 'high':
        return baseSlots;
      case 'medium':
        return baseSlots.slice(0, 3);
      case 'low':
        return baseSlots.slice(0, 2);
      default:
        return [];
    }
  };

  const timeSlots = getTimeSlotsForDate(selectedDate);

  const handleBookSession = (mentor, timeSlot) => {
    setSelectedSlot({ mentorId: mentor.id, mentor, time: timeSlot });
    setShowConfirmationModal(true);
  };

  const handleConfirmBooking = async () => {
    setIsBookingLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsBookingLoading(false);
    setShowConfirmationModal(false);
    
    // Show success message (you could implement a toast notification here)
    alert('Booking confirmed! You will receive a confirmation email shortly.');
    
    // Reset form
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  const startAiInterview = () => {
    if (!selectedDate) {
      alert('Please select a date from the calendar first.');
      return;
    }
    if (!selectedSlot) {
      alert('Please select an available session slot.');
      return;
    }
    setSessionScheduled(true);
    setAiFeedback(null);
    setCurrentQuestionIndex(0);
    // Reset default domain for technical interviews
    setSelectedDomain('java');
    // Scroll to the practice section
    const el = document.getElementById('practice-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const nextQuestion = () => {
    const count = questions.length;
    if (count === 0) return;
    setCurrentQuestionIndex((i) => (i + 1) % count);
  };

  const getCurrentQuestion = () => {
    return questions[currentQuestionIndex] || '';
  };

  const handleFeedback = (fb) => {
    setAiFeedback(fb);
    const q = getCurrentQuestion();
    setFeedbackHistory((prev) => [
      { question: q, feedback: fb, ts: new Date().toISOString() },
      ...prev,
    ]);
  };

  const bookingDetails = selectedSlot ? {
    mentor: selectedSlot.mentor,
    date: selectedDate,
    timeSlot: selectedSlot.time,
    interviewType: selectedInterviewType,
    preferences
  } : null;

  return (
    <div className="min-h-screen bg-background">
      <AuthenticatedHeader />
      
      {/* Main Content */}
      <main className="pt-20 md:pt-32 pb-20 md:pb-8">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Calendar" size={20} className="text-primary" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                  Book Mock Interview
                </h1>
                <p className="text-muted-foreground">
                  Schedule a personalized interview session with expert mentors
                </p>
              </div>
            </div>
          </div>

          {/* Interview Type Selection */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Choose Interview Type
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {['technical', 'hr', 'behavioral'].map((type) => (
                <InterviewTypeCard
                  key={type}
                  type={type}
                  isSelected={selectedInterviewType === type}
                  onSelect={setSelectedInterviewType}
                />
              ))}
            </div>
          </div>

          {/* Calendar and Time Slots */}
          <div className="grid gap-8 lg:grid-cols-5 mb-8">
            {/* Calendar */}
            <div className="lg:col-span-2">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Select Date
              </h2>
              <CalendarComponent
                selectedDate={selectedDate}
                onDateSelect={setSelectedDate}
                availabilityData={availabilityData}
              />
            </div>

            {/* Time Slots */}
            <div className="lg:col-span-3">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Available Sessions
              </h2>
              <TimeSlotGrid
                selectedDate={selectedDate}
                timeSlots={timeSlots}
                onBookSession={handleBookSession}
                selectedSlot={selectedSlot}
              />
              <div className="mt-4 flex items-center gap-3">
                <button
                  onClick={startAiInterview}
                  className="px-5 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90"
                >
                  Start AI Interview
                </button>
                <span className="text-xs text-muted-foreground">
                  Select a date and session slot to begin.
                </span>
              </div>
            </div>
          </div>

          {/* Practice Recording & AI Feedback */}
          <div id="practice-section" className="grid gap-8 lg:grid-cols-5 mb-8">
            <div className="lg:col-span-3">
              {sessionScheduled ? (
                <div className="mb-4 p-3 rounded-md border border-border bg-card/50">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Current Question</div>
                      <div className="font-medium text-foreground">{getCurrentQuestion() || 'Answer the question and press Stop & Analyze to get feedback.'}</div>
                    </div>
                    <button onClick={nextQuestion} className="px-3 py-2 border border-border rounded-md text-sm hover:bg-muted">
                      Next Question
                    </button>
                  </div>
                  {selectedInterviewType === 'technical' && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-xs text-muted-foreground">Domain:</span>
                      {['java','spring','system_design'].map((d)=> (
                        <button
                          key={d}
                          onClick={() => { setSelectedDomain(d); setCurrentQuestionIndex(0); }}
                          className={`px-2 py-1 rounded-md text-xs border ${selectedDomain===d? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:bg-muted'}`}
                        >
                          {d.replace('_',' ')}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="mb-4 p-3 rounded-md border border-dashed border-border text-sm text-muted-foreground">
                  Book a session (date and slot) to unlock the AI interview practice panel.
                </div>
              )}
              <RecordingPanel
                interviewType={selectedInterviewType}
                onFeedback={handleFeedback}
                questionText={getCurrentQuestion()}
                autoSpeak={sessionScheduled}
                autoStartCamera={sessionScheduled}
                showQuestionOverlay={true}
              />
              {questionsLoading && (
                <div className="mt-2 text-xs text-muted-foreground">Loading questions...</div>
              )}
              {questionsError && (
                <div className="mt-2 text-xs text-red-600">{questionsError}</div>
              )}
              {/* Current Feedback under camera */}
              <div className="mt-4">
                <div className="bg-card rounded-lg border border-border p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Icon name="Sparkles" size={18} />
                    <h3 className="font-semibold text-foreground">Instant AI Feedback</h3>
                  </div>
                  {!aiFeedback ? (
                    <p className="text-sm text-muted-foreground">Record a response to see feedback on tone, confidence, expressions, and relevance.</p>
                  ) : (
                    <div className="space-y-3">
                      <div className="text-xs text-muted-foreground">For question:</div>
                      <div className="text-sm font-medium">{getCurrentQuestion()}</div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                        <div className="p-3 rounded-md border border-border">
                          <div className="text-xs text-muted-foreground">Tone</div>
                          <div className="font-medium">{aiFeedback.metrics?.tone}</div>
                        </div>
                        <div className="p-3 rounded-md border border-border">
                          <div className="text-xs text-muted-foreground">Confidence</div>
                          <div className="font-medium">{Math.round((aiFeedback.metrics?.confidence||0)*100)}%</div>
                        </div>
                        <div className="p-3 rounded-md border border-border">
                          <div className="text-xs text-muted-foreground">Expression</div>
                          <div className="font-medium">{aiFeedback.metrics?.facialExpression}</div>
                        </div>
                        <div className="p-3 rounded-md border border-border">
                          <div className="text-xs text-muted-foreground">Relevance</div>
                          <div className="font-medium">{Math.round((aiFeedback.metrics?.answerRelevance||0)*100)}%</div>
                        </div>
                      </div>
                      {Array.isArray(aiFeedback.suggestions) && aiFeedback.suggestions.length > 0 && (
                        <div>
                          <div className="text-xs text-muted-foreground mb-2">Suggestions</div>
                          <ul className="list-disc pl-5 space-y-1 text-sm">
                            {aiFeedback.suggestions.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Next Question */}
              <div className="mt-4 flex items-center justify-end">
                <button onClick={nextQuestion} className="px-4 py-2 border border-border rounded-md text-sm hover:bg-muted">
                  Next Question
                </button>
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="bg-card rounded-lg border border-border p-4 h-full">
                <div className="flex items-center gap-2 mb-3">
                  <Icon name="Clock" size={18} />
                  <h3 className="font-semibold text-foreground">Previous Responses</h3>
                </div>
                {feedbackHistory.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Your feedback history will appear here after each response.</p>
                ) : (
                  <div className="space-y-3">
                    {feedbackHistory.map((item, idx) => (
                      <div key={idx} className="border border-border rounded-md p-3">
                        <div className="text-xs text-muted-foreground">{new Date(item.ts).toLocaleString()}</div>
                        <div className="text-sm font-medium mt-1 mb-2">{item.question}</div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                          <div className="p-2 rounded-md border border-border">
                            <div className="opacity-70">Tone</div>
                            <div className="font-medium text-foreground">{item.feedback.metrics?.tone}</div>
                          </div>
                          <div className="p-2 rounded-md border border-border">
                            <div className="opacity-70">Confidence</div>
                            <div className="font-medium text-foreground">{Math.round((item.feedback.metrics?.confidence||0)*100)}%</div>
                          </div>
                          <div className="p-2 rounded-md border border-border">
                            <div className="opacity-70">Expression</div>
                            <div className="font-medium text-foreground">{item.feedback.metrics?.facialExpression}</div>
                          </div>
                          <div className="p-2 rounded-md border border-border">
                            <div className="opacity-70">Relevance</div>
                            <div className="font-medium text-foreground">{Math.round((item.feedback.metrics?.answerRelevance||0)*100)}%</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Preferences Section */}
          <div className="mb-8">
            <PreferencesSection
              preferences={preferences}
              onPreferenceChange={setPreferences}
            />
          </div>

          {/* Quick Stats */}
          <div className="grid gap-4 md:grid-cols-3 mb-8">
            <div className="bg-card rounded-lg border border-border p-4 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Icon name="Users" size={20} className="text-green-600" />
              </div>
              <h3 className="font-semibold text-foreground">500+ Mentors</h3>
              <p className="text-sm text-muted-foreground">Industry experts ready to help</p>
            </div>
            
            <div className="bg-card rounded-lg border border-border p-4 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Icon name="Star" size={20} className="text-blue-600" />
              </div>
              <h3 className="font-semibold text-foreground">4.8/5 Rating</h3>
              <p className="text-sm text-muted-foreground">Average mentor rating</p>
            </div>
            
            <div className="bg-card rounded-lg border border-border p-4 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Icon name="Clock" size={20} className="text-purple-600" />
              </div>
              <h3 className="font-semibold text-foreground">24/7 Support</h3>
              <p className="text-sm text-muted-foreground">Round-the-clock assistance</p>
            </div>
          </div>
        </div>
      </main>

      {/* Booking Confirmation Modal */}
      <BookingConfirmationModal
        isOpen={showConfirmationModal}
        onClose={() => setShowConfirmationModal(false)}
        onConfirm={handleConfirmBooking}
        bookingDetails={bookingDetails}
        isLoading={isBookingLoading}
      />

      <BottomTabNavigation />
    </div>
  );
};

export default MockInterviewBooking;