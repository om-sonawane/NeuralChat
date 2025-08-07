import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

import Select from './Select';
import { Checkbox } from './Checkbox';

const SettingsPanelController = ({ 
  isOpen = false, 
  onClose = () => {}, 
  onSettingsChange = () => {},
  className = ""
}) => {
  const [activeCategory, setActiveCategory] = useState('general');
  const [settings, setSettings] = useState({
    general: {
      theme: 'cosmic',
      language: 'en',
      notifications: true,
      autoSave: true
    },
    chat: {
      bubbleStyle: 'organic',
      fontSize: 'medium',
      showTimestamps: true,
      soundEffects: false
    },
    voice: {
      inputEnabled: true,
      outputEnabled: false,
      voiceModel: 'neural',
      speechRate: 1.0
    },
    privacy: {
      dataCollection: false,
      analytics: false,
      shareUsage: false,
      encryptChats: true
    }
  });

  const categories = [
    {
      id: 'general',
      label: 'General',
      icon: 'Settings',
      description: 'Basic app preferences'
    },
    {
      id: 'chat',
      label: 'Chat Interface',
      icon: 'MessageCircle',
      description: 'Conversation appearance'
    },
    {
      id: 'voice',
      label: 'Voice & Audio',
      icon: 'Mic',
      description: 'Voice input settings'
    },
    {
      id: 'privacy',
      label: 'Privacy',
      icon: 'Shield',
      description: 'Data and security'
    }
  ];

  const themeOptions = [
    { value: 'cosmic', label: 'Cosmic Depth' },
    { value: 'light', label: 'Light Mode' },
    { value: 'dark', label: 'Dark Mode' },
    { value: 'auto', label: 'System Default' }
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' }
  ];

  const bubbleStyleOptions = [
    { value: 'organic', label: 'Organic Shapes' },
    { value: 'rounded', label: 'Rounded Corners' },
    { value: 'sharp', label: 'Sharp Edges' }
  ];

  const fontSizeOptions = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' }
  ];

  const voiceModelOptions = [
    { value: 'neural', label: 'Neural Voice' },
    { value: 'standard', label: 'Standard Voice' },
    { value: 'premium', label: 'Premium Voice' }
  ];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSettingChange = (category, key, value) => {
    const newSettings = {
      ...settings,
      [category]: {
        ...settings?.[category],
        [key]: value
      }
    };
    setSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-40 flex justify-end animate-fade-in"
      onClick={handleBackdropClick}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm md:bg-transparent" />
      {/* Settings Panel */}
      <div className={`
        relative w-full md:w-96 h-full bg-card border-l border-border
        shadow-cosmic-xl animate-slide-left overflow-hidden
        ${className}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-organic bg-primary/20 flex items-center justify-center">
              <Icon name="Settings" size={18} className="text-primary" />
            </div>
            <h2 className="text-fluid-lg font-semibold text-card-foreground">
              Settings
            </h2>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="p-2 rounded-organic hover:bg-muted/50"
          >
            <Icon name="X" size={20} className="text-muted-foreground" />
          </Button>
        </div>

        <div className="flex h-[calc(100%-80px)]">
          {/* Category Sidebar */}
          <div className="w-32 md:w-40 border-r border-border bg-muted/20">
            <nav className="p-2 space-y-1">
              {categories?.map((category) => (
                <Button
                  key={category?.id}
                  variant="ghost"
                  onClick={() => setActiveCategory(category?.id)}
                  className={`
                    w-full justify-start p-3 rounded-organic text-left
                    ${activeCategory === category?.id 
                      ? 'bg-primary/20 text-primary border border-primary/30' :'hover:bg-muted/50 text-muted-foreground'
                    }
                  `}
                >
                  <div className="flex flex-col items-center space-y-1">
                    <Icon 
                      name={category?.icon} 
                      size={18} 
                      className={activeCategory === category?.id ? 'text-primary' : 'text-muted-foreground'}
                    />
                    <span className="text-xs font-medium text-center leading-tight">
                      {category?.label}
                    </span>
                  </div>
                </Button>
              ))}
            </nav>
          </div>

          {/* Settings Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* General Settings */}
              {activeCategory === 'general' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-fluid-base font-medium text-card-foreground mb-4">
                      General Preferences
                    </h3>
                    
                    <div className="space-y-4">
                      <Select
                        label="Theme"
                        options={themeOptions}
                        value={settings?.general?.theme}
                        onChange={(value) => handleSettingChange('general', 'theme', value)}
                      />
                      
                      <Select
                        label="Language"
                        options={languageOptions}
                        value={settings?.general?.language}
                        onChange={(value) => handleSettingChange('general', 'language', value)}
                      />
                      
                      <Checkbox
                        label="Enable notifications"
                        checked={settings?.general?.notifications}
                        onChange={(e) => handleSettingChange('general', 'notifications', e?.target?.checked)}
                      />
                      
                      <Checkbox
                        label="Auto-save conversations"
                        checked={settings?.general?.autoSave}
                        onChange={(e) => handleSettingChange('general', 'autoSave', e?.target?.checked)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Chat Settings */}
              {activeCategory === 'chat' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-fluid-base font-medium text-card-foreground mb-4">
                      Chat Interface
                    </h3>
                    
                    <div className="space-y-4">
                      <Select
                        label="Bubble Style"
                        options={bubbleStyleOptions}
                        value={settings?.chat?.bubbleStyle}
                        onChange={(value) => handleSettingChange('chat', 'bubbleStyle', value)}
                      />
                      
                      <Select
                        label="Font Size"
                        options={fontSizeOptions}
                        value={settings?.chat?.fontSize}
                        onChange={(value) => handleSettingChange('chat', 'fontSize', value)}
                      />
                      
                      <Checkbox
                        label="Show timestamps"
                        checked={settings?.chat?.showTimestamps}
                        onChange={(e) => handleSettingChange('chat', 'showTimestamps', e?.target?.checked)}
                      />
                      
                      <Checkbox
                        label="Sound effects"
                        checked={settings?.chat?.soundEffects}
                        onChange={(e) => handleSettingChange('chat', 'soundEffects', e?.target?.checked)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Voice Settings */}
              {activeCategory === 'voice' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-fluid-base font-medium text-card-foreground mb-4">
                      Voice & Audio
                    </h3>
                    
                    <div className="space-y-4">
                      <Checkbox
                        label="Enable voice input"
                        checked={settings?.voice?.inputEnabled}
                        onChange={(e) => handleSettingChange('voice', 'inputEnabled', e?.target?.checked)}
                      />
                      
                      <Checkbox
                        label="Enable voice output"
                        checked={settings?.voice?.outputEnabled}
                        onChange={(e) => handleSettingChange('voice', 'outputEnabled', e?.target?.checked)}
                      />
                      
                      <Select
                        label="Voice Model"
                        options={voiceModelOptions}
                        value={settings?.voice?.voiceModel}
                        onChange={(value) => handleSettingChange('voice', 'voiceModel', value)}
                      />
                      
                      <div>
                        <label className="block text-sm font-medium text-card-foreground mb-2">
                          Speech Rate: {settings?.voice?.speechRate}x
                        </label>
                        <input
                          type="range"
                          min="0.5"
                          max="2.0"
                          step="0.1"
                          value={settings?.voice?.speechRate}
                          onChange={(e) => handleSettingChange('voice', 'speechRate', parseFloat(e?.target?.value))}
                          className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Privacy Settings */}
              {activeCategory === 'privacy' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-fluid-base font-medium text-card-foreground mb-4">
                      Privacy & Security
                    </h3>
                    
                    <div className="space-y-4">
                      <Checkbox
                        label="Allow data collection"
                        description="Help improve the service by sharing usage data"
                        checked={settings?.privacy?.dataCollection}
                        onChange={(e) => handleSettingChange('privacy', 'dataCollection', e?.target?.checked)}
                      />
                      
                      <Checkbox
                        label="Enable analytics"
                        description="Track usage patterns for better experience"
                        checked={settings?.privacy?.analytics}
                        onChange={(e) => handleSettingChange('privacy', 'analytics', e?.target?.checked)}
                      />
                      
                      <Checkbox
                        label="Share usage statistics"
                        description="Share anonymous usage data with developers"
                        checked={settings?.privacy?.shareUsage}
                        onChange={(e) => handleSettingChange('privacy', 'shareUsage', e?.target?.checked)}
                      />
                      
                      <Checkbox
                        label="Encrypt chat history"
                        description="End-to-end encryption for stored conversations"
                        checked={settings?.privacy?.encryptChats}
                        onChange={(e) => handleSettingChange('privacy', 'encryptChats', e?.target?.checked)}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanelController;