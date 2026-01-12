import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
// Add your imports here
import LoginScreen from "pages/login-screen";
import Dashboard from "pages/dashboard";
import QuizInterface from "pages/quiz-interface";
import MockInterviewBooking from "pages/mock-interview-booking";
import QuizResults from "pages/quiz-results";
import ResumeTipsTemplates from "pages/resume-tips-templates";
import NotFound from "pages/NotFound";
import NotificationsPage from "pages/notifications";
import ProfileSettings from "pages/profile-settings";
import PreferencesPage from "pages/preferences";
import HelpSupportPage from "pages/help-support";
import PracticePage from "pages/practice";
import QuizPage from "pages/quiz";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your routes here */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/login-screen" element={<LoginScreen />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/domain-selection" element={<DomainSelection />} />
        <Route path="/quiz-interface/:domain" element={<QuizInterface />} />
        <Route path="/quiz-interface" element={<QuizInterface />} />
        <Route path="/mock-interview-booking" element={<MockInterviewBooking />} />
        <Route path="/quiz-results" element={<QuizResults />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/profile-settings" element={<ProfileSettings />} />
        <Route path="/preferences" element={<PreferencesPage />} />
        <Route path="/help-support" element={<HelpSupportPage />} />
        <Route path="/resume-tips-templates" element={<ResumeTipsTemplates />} />
        <Route path="/practice" element={<PracticePage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;