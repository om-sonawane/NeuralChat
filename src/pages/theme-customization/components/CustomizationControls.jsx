import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const CustomizationControls = ({ 
  settings = {}, 
  onSettingsChange = () => {},
  className = ""
}) => {
  const [expandedSections, setExpandedSections] = useState({
    background: true,
    interactions: false,
    bubbles: false,
    advanced: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  const handleSliderChange = (key, value) => {
    onSettingsChange({
      ...settings,
      [key]: value
    });
  };

  const handleCheckboxChange = (key, checked) => {
    onSettingsChange({
      ...settings,
      [key]: checked
    });
  };

  const SliderControl = ({ 
    label, 
    value, 
    min = 0, 
    max = 100, 
    step = 1, 
    onChange,
    unit = '%',
    icon
  }) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {icon && <Icon name={icon} size={16} className="text-muted-foreground" />}
          <label className="text-sm font-medium text-foreground">
            {label}
          </label>
        </div>
        <span className="text-sm text-accent font-mono">
          {value}{unit}
        </span>
      </div>
      
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e?.target?.value))}
          className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, var(--color-accent) 0%, var(--color-accent) ${(value - min) / (max - min) * 100}%, var(--color-muted) ${(value - min) / (max - min) * 100}%, var(--color-muted) 100%)`
          }}
        />
        <div 
          className="absolute top-1/2 transform -translate-y-1/2 w-4 h-4 bg-accent rounded-full shadow-cosmic pointer-events-none transition-all duration-200"
          style={{ left: `calc(${(value - min) / (max - min) * 100}% - 8px)` }}
        />
      </div>
    </div>
  );

  const ControlSection = ({ title, icon, isExpanded, onToggle, children }) => (
    <div className="bg-card/50 border border-border rounded-organic-lg overflow-hidden">
      <Button
        variant="ghost"
        onClick={onToggle}
        className="w-full p-4 justify-between hover:bg-muted/30 transition-colors duration-200"
      >
        <div className="flex items-center space-x-3">
          <Icon name={icon} size={18} className="text-accent" />
          <span className="font-medium text-foreground">{title}</span>
        </div>
        <Icon 
          name="ChevronDown" 
          size={18} 
          className={`text-muted-foreground transition-transform duration-200 ${
            isExpanded ? 'rotate-180' : ''
          }`} 
        />
      </Button>
      
      {isExpanded && (
        <div className="p-4 pt-0 space-y-4 animate-fade-in">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Background Settings */}
      <ControlSection
        title="Background & Ambience"
        icon="Palette"
        isExpanded={expandedSections?.background}
        onToggle={() => toggleSection('background')}
      >
        <SliderControl
          label="Ambient Intensity"
          icon="Zap"
          value={settings?.ambientIntensity || 75}
          onChange={(value) => handleSliderChange('ambientIntensity', value)}
        />
        
        <SliderControl
          label="Particle Density"
          icon="Sparkles"
          value={settings?.particleDensity || 50}
          onChange={(value) => handleSliderChange('particleDensity', value)}
        />
        
        <SliderControl
          label="Background Blur"
          icon="Focus"
          value={settings?.backgroundBlur || 25}
          onChange={(value) => handleSliderChange('backgroundBlur', value)}
        />
        
        <Checkbox
          label="Dynamic Background"
          description="Background reacts to conversation activity"
          checked={settings?.dynamicBackground || true}
          onChange={(e) => handleCheckboxChange('dynamicBackground', e?.target?.checked)}
        />
      </ControlSection>
      {/* Interaction Settings */}
      <ControlSection
        title="Interactions & Animations"
        icon="MousePointer"
        isExpanded={expandedSections?.interactions}
        onToggle={() => toggleSection('interactions')}
      >
        <SliderControl
          label="Animation Speed"
          icon="Zap"
          value={settings?.animationSpeed || 100}
          min={50}
          max={200}
          onChange={(value) => handleSliderChange('animationSpeed', value)}
        />
        
        <SliderControl
          label="Micro-interaction Intensity"
          icon="Hand"
          value={settings?.microInteractions || 80}
          onChange={(value) => handleSliderChange('microInteractions', value)}
        />
        
        <Checkbox
          label="Haptic Feedback"
          description="Subtle vibrations on mobile interactions"
          checked={settings?.hapticFeedback || false}
          onChange={(e) => handleCheckboxChange('hapticFeedback', e?.target?.checked)}
        />
        
        <Checkbox
          label="Sound Effects"
          description="Audio feedback for interactions"
          checked={settings?.soundEffects || false}
          onChange={(e) => handleCheckboxChange('soundEffects', e?.target?.checked)}
        />
      </ControlSection>
      {/* Chat Bubble Settings */}
      <ControlSection
        title="Chat Bubbles & Typography"
        icon="MessageCircle"
        isExpanded={expandedSections?.bubbles}
        onToggle={() => toggleSection('bubbles')}
      >
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">Bubble Style</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'organic', label: 'Organic', icon: 'Circle' },
              { id: 'rounded', label: 'Rounded', icon: 'Square' },
              { id: 'sharp', label: 'Sharp', icon: 'Hexagon' }
            ]?.map((style) => (
              <Button
                key={style?.id}
                variant={settings?.bubbleStyle === style?.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleSliderChange('bubbleStyle', style?.id)}
                className="flex flex-col items-center space-y-1 p-3 h-auto"
              >
                <Icon name={style?.icon} size={16} />
                <span className="text-xs">{style?.label}</span>
              </Button>
            ))}
          </div>
        </div>
        
        <SliderControl
          label="Typography Scale"
          icon="Type"
          value={settings?.typographyScale || 100}
          min={80}
          max={120}
          onChange={(value) => handleSliderChange('typographyScale', value)}
        />
        
        <Checkbox
          label="Thought Cloud Aesthetic"
          description="Use cloud-like bubble shapes"
          checked={settings?.thoughtClouds || false}
          onChange={(e) => handleCheckboxChange('thoughtClouds', e?.target?.checked)}
        />
      </ControlSection>
      {/* Advanced Settings */}
      <ControlSection
        title="Advanced Options"
        icon="Settings"
        isExpanded={expandedSections?.advanced}
        onToggle={() => toggleSection('advanced')}
      >
        <Checkbox
          label="Mood-Responsive UI"
          description="Interface adapts to conversation tone"
          checked={settings?.moodResponsive || true}
          onChange={(e) => handleCheckboxChange('moodResponsive', e?.target?.checked)}
        />
        
        <Checkbox
          label="Reduced Motion"
          description="Minimize animations for accessibility"
          checked={settings?.reducedMotion || false}
          onChange={(e) => handleCheckboxChange('reducedMotion', e?.target?.checked)}
        />
        
        <Checkbox
          label="High Contrast Mode"
          description="Enhanced contrast for better visibility"
          checked={settings?.highContrast || false}
          onChange={(e) => handleCheckboxChange('highContrast', e?.target?.checked)}
        />
        
        <SliderControl
          label="UI Opacity"
          icon="Eye"
          value={settings?.uiOpacity || 95}
          min={70}
          max={100}
          onChange={(value) => handleSliderChange('uiOpacity', value)}
        />
      </ControlSection>
    </div>
  );
};

export default CustomizationControls;