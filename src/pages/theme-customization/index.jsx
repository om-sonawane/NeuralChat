import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import FloatingNavigationHub from '../../components/ui/FloatingNavigationHub';
import ThemePreviewCard from './components/ThemePreviewCard';
import CustomizationControls from './components/CustomizationControls';
import LivePreviewPanel from './components/LivePreviewPanel';

const ThemeCustomization = () => {
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [customSettings, setCustomSettings] = useState({
    ambientIntensity: 75,
    particleDensity: 50,
    backgroundBlur: 25,
    dynamicBackground: true,
    animationSpeed: 100,
    microInteractions: 80,
    hapticFeedback: false,
    soundEffects: false,
    bubbleStyle: 'organic',
    typographyScale: 100,
    thoughtClouds: false,
    moodResponsive: true,
    reducedMotion: false,
    highContrast: false,
    uiOpacity: 95
  });
  const [isFloatingNavExpanded, setIsFloatingNavExpanded] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // Mock theme data
  const availableThemes = [
    {
      id: 'cosmic',
      name: 'Cosmic Depth',
      description: 'Deep blues and purples with neon accents for an immersive space-like experience',
      isNew: false,
      category: 'futuristic'
    },
    {
      id: 'minimalist',
      name: 'Clean Minimalist',
      description: 'Crisp whites and subtle grays with blue accents for focused productivity',
      isNew: false,
      category: 'minimalist'
    },
    {
      id: 'organic',
      name: 'Natural Organic',
      description: 'Earth tones and green accents with flowing organic shapes',
      isNew: true,
      category: 'organic'
    },
    {
      id: 'retro',
      name: 'Retro Futuristic',
      description: 'Dark backgrounds with orange and red accents inspired by 80s aesthetics',
      isNew: true,
      category: 'retro'
    }
  ];

  useEffect(() => {
    // Set default theme on load
    setSelectedTheme(availableThemes?.[0]);
  }, []);

  const handleThemeSelect = (theme) => {
    setSelectedTheme(theme);
  };

  const handleSettingsChange = (newSettings) => {
    setCustomSettings(newSettings);
  };

  const handleApplyTheme = async () => {
    if (!selectedTheme) return;

    setIsApplying(true);
    
    // Simulate API call to save theme settings
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Save to localStorage for persistence
    localStorage.setItem('neuralchat-theme', JSON.stringify({
      theme: selectedTheme,
      settings: customSettings,
      appliedAt: new Date()?.toISOString()
    }));

    setIsApplying(false);
    setShowSuccessMessage(true);
    
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 3000);
  };

  const handleNavigation = (path) => {
    window.location.href = path;
  };

  const handleResetToDefaults = () => {
    setCustomSettings({
      ambientIntensity: 75,
      particleDensity: 50,
      backgroundBlur: 25,
      dynamicBackground: true,
      animationSpeed: 100,
      microInteractions: 80,
      hapticFeedback: false,
      soundEffects: false,
      bubbleStyle: 'organic',
      typographyScale: 100,
      thoughtClouds: false,
      moodResponsive: true,
      reducedMotion: false,
      highContrast: false,
      uiOpacity: 95
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Success Message */}
      {showSuccessMessage && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50"
        >
          <div className="bg-success text-success-foreground px-6 py-3 rounded-organic-lg shadow-cosmic-lg flex items-center space-x-2">
            <Icon name="Check" size={18} />
            <span className="font-medium">Theme applied successfully!</span>
          </div>
        </motion.div>
      )}
      <main className="pt-20 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-organic-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-cosmic">
                  <Icon name="Palette" size={24} color="white" strokeWidth={2.5} />
                </div>
                <h1 className="text-fluid-3xl font-bold text-foreground">
                  Theme Customization
                </h1>
              </div>
              
              <p className="text-fluid-lg text-muted-foreground max-w-2xl mx-auto">
                Personalize your chat experience with visual aesthetics that align with your creative workflow
              </p>
            </motion.div>
          </div>

          {/* Theme Selection Grid */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-fluid-xl font-semibold text-foreground">
                Choose Your Theme
              </h2>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">
                  {availableThemes?.length} themes available
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {availableThemes?.map((theme, index) => (
                <motion.div
                  key={theme?.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <ThemePreviewCard
                    theme={theme}
                    isSelected={selectedTheme?.id === theme?.id}
                    onSelect={handleThemeSelect}
                  />
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Customization Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Controls */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-2"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-fluid-xl font-semibold text-foreground">
                  Customization Options
                </h2>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleResetToDefaults}
                  className="text-sm"
                >
                  <Icon name="RotateCcw" size={14} className="mr-2" />
                  Reset to Defaults
                </Button>
              </div>

              <CustomizationControls
                settings={customSettings}
                onSettingsChange={handleSettingsChange}
              />
            </motion.div>

            {/* Live Preview */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-24">
                <LivePreviewPanel
                  selectedTheme={selectedTheme}
                  settings={customSettings}
                />
              </div>
            </motion.div>
          </div>

          {/* Apply Theme Section */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 text-center"
          >
            <div className="bg-card/50 border border-border rounded-organic-lg p-8">
              <h3 className="text-fluid-lg font-semibold text-foreground mb-4">
                Ready to Apply Your Theme?
              </h3>
              
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Your customized theme will be applied across all chat interfaces and saved for future sessions.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
                <Button
                  variant="outline"
                  onClick={() => handleNavigation('/main-chat-interface')}
                  className="w-full sm:w-auto"
                >
                  <Icon name="ArrowLeft" size={16} className="mr-2" />
                  Back to Chat
                </Button>
                
                <Button
                  variant="default"
                  onClick={handleApplyTheme}
                  disabled={!selectedTheme || isApplying}
                  loading={isApplying}
                  className="w-full sm:w-auto min-w-[140px]"
                >
                  {isApplying ? (
                    <>
                      <Icon name="Loader2" size={16} className="mr-2 animate-spin" />
                      Applying...
                    </>
                  ) : (
                    <>
                      <Icon name="Check" size={16} className="mr-2" />
                      Apply Theme
                    </>
                  )}
                </Button>
              </div>

              {selectedTheme && (
                <div className="mt-6 p-4 bg-muted/30 rounded-organic border border-border">
                  <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="Info" size={14} />
                    <span>
                      Applying <strong className="text-accent">{selectedTheme?.name}</strong> theme with your custom settings
                    </span>
                  </div>
                </div>
              )}
            </div>
          </motion.section>
        </div>
      </main>
      {/* Floating Navigation */}
      <FloatingNavigationHub
        isExpanded={isFloatingNavExpanded}
        onToggle={() => setIsFloatingNavExpanded(!isFloatingNavExpanded)}
        onNavigate={handleNavigation}
      />
    </div>
  );
};

export default ThemeCustomization;