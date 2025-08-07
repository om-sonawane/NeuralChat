import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import Header from '../../components/ui/Header';
import FloatingNavigationHub from '../../components/ui/FloatingNavigationHub';
import SettingsSection from './components/SettingsSection';
import SettingToggle from './components/SettingToggle';
import SettingSlider from './components/SettingSlider';
import ThemePreview from './components/ThemePreview';
import AccountSection from './components/AccountSection';
import PreviewArea from './components/PreviewArea';

const SettingsDashboard = () => {
  const navigate = useNavigate();
  const [isFloatingNavExpanded, setIsFloatingNavExpanded] = useState(false);
  const [activeCategory, setActiveCategory] = useState('theme');
  const [showPreview, setShowPreview] = useState(true);

  // Settings state
  const [settings, setSettings] = useState({
    theme: {
      selectedTheme: 'cosmic',
      animationIntensity: 75,
      reducedMotion: false,
      particleEffects: true,
      ambientLighting: true
    },
    voice: {
      language: 'en-US',
      microphoneSensitivity: 60,
      voiceFeedback: true,
      speechRate: 1.0,
      voiceModel: 'neural'
    },
    chat: {
      responseFormat: 'rich',
      interactionComplexity: 'adaptive',
      contextRetention: 10,
      bubbleStyle: 'organic',
      showTimestamps: true,
      autoScroll: true
    },
    privacy: {
      dataStorage: 'local',
      conversationHistory: true,
      shareAnalytics: false,
      encryptData: true,
      autoDelete: false,
      deleteAfterDays: 30
    }
  });

  const categories = [
    { id: 'theme', label: 'Theme & Appearance', icon: 'Palette' },
    { id: 'voice', label: 'Voice & Audio', icon: 'Mic' },
    { id: 'chat', label: 'Chat Behavior', icon: 'MessageCircle' },
    { id: 'privacy', label: 'Privacy & Data', icon: 'Shield' },
    { id: 'account', label: 'Account Management', icon: 'User' }
  ];

  const themeOptions = [
    { 
      id: 'cosmic', 
      name: 'Cosmic Depth', 
      description: 'Deep space aesthetic with neon accents' 
    },
    { 
      id: 'light', 
      name: 'Light Mode', 
      description: 'Clean and bright interface' 
    },
    { 
      id: 'dark', 
      name: 'Dark Mode', 
      description: 'Easy on the eyes dark theme' 
    },
    { 
      id: 'retro', 
      name: 'Retro Future', 
      description: 'Synthwave inspired design' 
    }
  ];

  const languageOptions = [
    { value: 'en-US', label: 'English (US)' },
    { value: 'en-GB', label: 'English (UK)' },
    { value: 'es-ES', label: 'Spanish' },
    { value: 'fr-FR', label: 'French' },
    { value: 'de-DE', label: 'German' },
    { value: 'ja-JP', label: 'Japanese' }
  ];

  const responseFormatOptions = [
    { value: 'simple', label: 'Simple Text' },
    { value: 'rich', label: 'Rich Formatting' },
    { value: 'interactive', label: 'Interactive Components' }
  ];

  const complexityOptions = [
    { value: 'basic', label: 'Basic Responses' },
    { value: 'adaptive', label: 'Adaptive Complexity' },
    { value: 'advanced', label: 'Advanced Features' }
  ];

  const dataStorageOptions = [
    { value: 'local', label: 'Local Storage Only' },
    { value: 'cloud', label: 'Cloud Sync' },
    { value: 'hybrid', label: 'Hybrid Storage' }
  ];

  const voiceModelOptions = [
    { value: 'standard', label: 'Standard Voice' },
    { value: 'neural', label: 'Neural Voice' },
    { value: 'premium', label: 'Premium Voice' }
  ];

  useEffect(() => {
    document.title = 'Settings Dashboard - NeuralChat';
  }, []);

  const handleFloatingNavigation = (path) => {
    navigate(path);
  };

  const handleSettingChange = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev?.[category],
        [key]: value
      }
    }));
  };

  const handleThemeSelect = (themeId) => {
    handleSettingChange('theme', 'selectedTheme', themeId);
  };

  const resetToDefaults = () => {
    if (window.confirm('Are you sure you want to reset all settings to default values?')) {
      setSettings({
        theme: {
          selectedTheme: 'cosmic',
          animationIntensity: 75,
          reducedMotion: false,
          particleEffects: true,
          ambientLighting: true
        },
        voice: {
          language: 'en-US',
          microphoneSensitivity: 60,
          voiceFeedback: true,
          speechRate: 1.0,
          voiceModel: 'neural'
        },
        chat: {
          responseFormat: 'rich',
          interactionComplexity: 'adaptive',
          contextRetention: 10,
          bubbleStyle: 'organic',
          showTimestamps: true,
          autoScroll: true
        },
        privacy: {
          dataStorage: 'local',
          conversationHistory: true,
          shareAnalytics: false,
          encryptData: true,
          autoDelete: false,
          deleteAfterDays: 30
        }
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-fluid-3xl font-bold text-foreground mb-2">
                  Settings Dashboard
                </h1>
                <p className="text-fluid-base text-muted-foreground">
                  Customize your NeuralChat experience and manage your preferences
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowPreview(!showPreview)}
                  iconName={showPreview ? "EyeOff" : "Eye"}
                  iconPosition="left"
                >
                  {showPreview ? 'Hide' : 'Show'} Preview
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetToDefaults}
                  iconName="RotateCcw"
                  iconPosition="left"
                >
                  Reset to Defaults
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Categories Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-2">
                {categories?.map((category) => (
                  <Button
                    key={category?.id}
                    variant="ghost"
                    onClick={() => setActiveCategory(category?.id)}
                    className={`
                      w-full justify-start p-4 rounded-organic-lg transition-all duration-200
                      ${activeCategory === category?.id 
                        ? 'bg-primary/20 text-primary border border-primary/30 shadow-glow-primary' 
                        : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                      }
                    `}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon 
                        name={category?.icon} 
                        size={20} 
                        className={activeCategory === category?.id ? 'text-primary' : 'text-muted-foreground'}
                      />
                      <span className="font-medium">{category?.label}</span>
                    </div>
                  </Button>
                ))}
              </div>
            </div>

            {/* Settings Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Theme & Appearance */}
              {activeCategory === 'theme' && (
                <div className="space-y-6">
                  <SettingsSection
                    title="Theme Selection"
                    description="Choose your preferred visual theme"
                    icon="Palette"
                    isCollapsible={false}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      {themeOptions?.map((theme) => (
                        <ThemePreview
                          key={theme?.id}
                          theme={theme}
                          isSelected={settings?.theme?.selectedTheme === theme?.id}
                          onSelect={handleThemeSelect}
                        />
                      ))}
                    </div>
                  </SettingsSection>

                  <SettingsSection
                    title="Animation & Effects"
                    description="Control visual animations and effects"
                    icon="Sparkles"
                  >
                    <div className="space-y-4">
                      <SettingSlider
                        label="Animation Intensity"
                        description="Control the intensity of UI animations and transitions"
                        value={settings?.theme?.animationIntensity}
                        onChange={(value) => handleSettingChange('theme', 'animationIntensity', value)}
                        min={0}
                        max={100}
                        unit="%"
                      />
                      
                      <SettingToggle
                        label="Reduced Motion"
                        description="Minimize animations for accessibility"
                        checked={settings?.theme?.reducedMotion}
                        onChange={(e) => handleSettingChange('theme', 'reducedMotion', e?.target?.checked)}
                      />
                      
                      <SettingToggle
                        label="Particle Effects"
                        description="Enable ambient particle animations in the background"
                        checked={settings?.theme?.particleEffects}
                        onChange={(e) => handleSettingChange('theme', 'particleEffects', e?.target?.checked)}
                      />
                      
                      <SettingToggle
                        label="Ambient Lighting"
                        description="Dynamic lighting effects that respond to conversation tone"
                        checked={settings?.theme?.ambientLighting}
                        onChange={(e) => handleSettingChange('theme', 'ambientLighting', e?.target?.checked)}
                      />
                    </div>
                  </SettingsSection>
                </div>
              )}

              {/* Voice & Audio */}
              {activeCategory === 'voice' && (
                <div className="space-y-6">
                  <SettingsSection
                    title="Voice Input Settings"
                    description="Configure voice recognition and input preferences"
                    icon="Mic"
                    isCollapsible={false}
                  >
                    <div className="space-y-4">
                      <div>
                        <Select
                          label="Voice Language"
                          description="Select your preferred language for voice recognition"
                          options={languageOptions}
                          value={settings?.voice?.language}
                          onChange={(value) => handleSettingChange('voice', 'language', value)}
                        />
                      </div>
                      
                      <SettingSlider
                        label="Microphone Sensitivity"
                        description="Adjust how sensitive the microphone is to your voice"
                        value={settings?.voice?.microphoneSensitivity}
                        onChange={(value) => handleSettingChange('voice', 'microphoneSensitivity', value)}
                        min={0}
                        max={100}
                        unit="%"
                      />
                      
                      <SettingToggle
                        label="Voice Feedback"
                        description="Play audio confirmation when voice input is detected"
                        checked={settings?.voice?.voiceFeedback}
                        onChange={(e) => handleSettingChange('voice', 'voiceFeedback', e?.target?.checked)}
                      />
                    </div>
                  </SettingsSection>

                  <SettingsSection
                    title="Speech Output"
                    description="Configure AI voice response settings"
                    icon="Volume2"
                  >
                    <div className="space-y-4">
                      <div>
                        <Select
                          label="Voice Model"
                          description="Choose the AI voice model for responses"
                          options={voiceModelOptions}
                          value={settings?.voice?.voiceModel}
                          onChange={(value) => handleSettingChange('voice', 'voiceModel', value)}
                        />
                      </div>
                      
                      <SettingSlider
                        label="Speech Rate"
                        description="Control how fast the AI speaks"
                        value={settings?.voice?.speechRate}
                        onChange={(value) => handleSettingChange('voice', 'speechRate', value)}
                        min={0.5}
                        max={2.0}
                        step={0.1}
                        unit="x"
                      />
                    </div>
                  </SettingsSection>
                </div>
              )}

              {/* Chat Behavior */}
              {activeCategory === 'chat' && (
                <div className="space-y-6">
                  <SettingsSection
                    title="Response Configuration"
                    description="Control how the AI formats and delivers responses"
                    icon="MessageCircle"
                    isCollapsible={false}
                  >
                    <div className="space-y-4">
                      <div>
                        <Select
                          label="Response Format"
                          description="Choose how responses are displayed"
                          options={responseFormatOptions}
                          value={settings?.chat?.responseFormat}
                          onChange={(value) => handleSettingChange('chat', 'responseFormat', value)}
                        />
                      </div>
                      
                      <div>
                        <Select
                          label="Interaction Complexity"
                          description="Set the complexity level of AI interactions"
                          options={complexityOptions}
                          value={settings?.chat?.interactionComplexity}
                          onChange={(value) => handleSettingChange('chat', 'interactionComplexity', value)}
                        />
                      </div>
                      
                      <SettingSlider
                        label="Context Retention"
                        description="Number of previous messages to remember in conversation"
                        value={settings?.chat?.contextRetention}
                        onChange={(value) => handleSettingChange('chat', 'contextRetention', value)}
                        min={1}
                        max={50}
                        unit=" messages"
                      />
                    </div>
                  </SettingsSection>

                  <SettingsSection
                    title="Interface Behavior"
                    description="Customize chat interface behavior and appearance"
                    icon="Layout"
                  >
                    <div className="space-y-4">
                      <SettingToggle
                        label="Show Timestamps"
                        description="Display timestamps for each message"
                        checked={settings?.chat?.showTimestamps}
                        onChange={(e) => handleSettingChange('chat', 'showTimestamps', e?.target?.checked)}
                      />
                      
                      <SettingToggle
                        label="Auto Scroll"
                        description="Automatically scroll to new messages"
                        checked={settings?.chat?.autoScroll}
                        onChange={(e) => handleSettingChange('chat', 'autoScroll', e?.target?.checked)}
                      />
                    </div>
                  </SettingsSection>
                </div>
              )}

              {/* Privacy & Data */}
              {activeCategory === 'privacy' && (
                <div className="space-y-6">
                  <SettingsSection
                    title="Data Storage"
                    description="Control how your data is stored and managed"
                    icon="Database"
                    isCollapsible={false}
                  >
                    <div className="space-y-4">
                      <div>
                        <Select
                          label="Storage Method"
                          description="Choose where your conversation data is stored"
                          options={dataStorageOptions}
                          value={settings?.privacy?.dataStorage}
                          onChange={(value) => handleSettingChange('privacy', 'dataStorage', value)}
                        />
                      </div>
                      
                      <SettingToggle
                        label="Conversation History"
                        description="Save conversation history for future reference"
                        checked={settings?.privacy?.conversationHistory}
                        onChange={(e) => handleSettingChange('privacy', 'conversationHistory', e?.target?.checked)}
                      />
                      
                      <SettingToggle
                        label="Encrypt Data"
                        description="Use end-to-end encryption for stored conversations"
                        checked={settings?.privacy?.encryptData}
                        onChange={(e) => handleSettingChange('privacy', 'encryptData', e?.target?.checked)}
                      />
                    </div>
                  </SettingsSection>

                  <SettingsSection
                    title="Privacy Controls"
                    description="Manage your privacy and data sharing preferences"
                    icon="Shield"
                  >
                    <div className="space-y-4">
                      <SettingToggle
                        label="Share Analytics"
                        description="Help improve the service by sharing anonymous usage data"
                        checked={settings?.privacy?.shareAnalytics}
                        onChange={(e) => handleSettingChange('privacy', 'shareAnalytics', e?.target?.checked)}
                      />
                      
                      <SettingToggle
                        label="Auto Delete"
                        description="Automatically delete old conversations"
                        checked={settings?.privacy?.autoDelete}
                        onChange={(e) => handleSettingChange('privacy', 'autoDelete', e?.target?.checked)}
                      />
                      
                      {settings?.privacy?.autoDelete && (
                        <SettingSlider
                          label="Delete After"
                          description="Number of days to keep conversations before auto-deletion"
                          value={settings?.privacy?.deleteAfterDays}
                          onChange={(value) => handleSettingChange('privacy', 'deleteAfterDays', value)}
                          min={1}
                          max={365}
                          unit=" days"
                        />
                      )}
                    </div>
                  </SettingsSection>
                </div>
              )}

              {/* Account Management */}
              {activeCategory === 'account' && (
                <SettingsSection
                  title="Account Information"
                  description="Manage your account details and preferences"
                  icon="User"
                  isCollapsible={false}
                >
                  <AccountSection />
                </SettingsSection>
              )}
            </div>

            {/* Preview Area */}
            {showPreview && (
              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  <PreviewArea
                    title="Settings Preview"
                    isVisible={showPreview}
                  >
                    <div className="space-y-3 w-full">
                      {/* Mock chat bubble preview */}
                      <div className="bg-primary/20 rounded-organic-lg p-3 max-w-[80%]">
                        <p className="text-sm text-card-foreground">
                          Hello! This is how your chat will look with current settings.
                        </p>
                        {settings?.chat?.showTimestamps && (
                          <span className="text-xs text-muted-foreground mt-1 block">
                            2:30 PM
                          </span>
                        )}
                      </div>
                      
                      {/* Animation intensity indicator */}
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Animation: {settings?.theme?.animationIntensity}%</span>
                        <span>Theme: {settings?.theme?.selectedTheme}</span>
                      </div>
                      
                      {/* Voice settings indicator */}
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Icon name="Mic" size={12} />
                        <span>Voice: {settings?.voice?.language}</span>
                      </div>
                    </div>
                  </PreviewArea>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <FloatingNavigationHub
        isExpanded={isFloatingNavExpanded}
        onToggle={() => setIsFloatingNavExpanded(!isFloatingNavExpanded)}
        onNavigate={handleFloatingNavigation}
      />
    </div>
  );
};

export default SettingsDashboard;