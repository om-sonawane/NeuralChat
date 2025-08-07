import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import VoiceInputInterface from './pages/voice-input-interface';
import SettingsDashboard from './pages/settings-dashboard';
import MainChatInterface from './pages/main-chat-interface';
import ThemeCustomization from './pages/theme-customization';
import ResponseGallery from './pages/response-gallery';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<MainChatInterface />} />
        <Route path="/voice-input-interface" element={<VoiceInputInterface />} />
        <Route path="/settings-dashboard" element={<SettingsDashboard />} />
        <Route path="/main-chat-interface" element={<MainChatInterface />} />
        <Route path="/theme-customization" element={<ThemeCustomization />} />
        <Route path="/response-gallery" element={<ResponseGallery />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
