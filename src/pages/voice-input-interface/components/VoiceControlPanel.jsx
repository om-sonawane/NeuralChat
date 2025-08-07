import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const VoiceControlPanel = ({
  isListening = false,
  isProcessing = false,
  onToggleListening = () => {},
  onStop = () => {},
  selectedLanguage = 'en-US',
  onLanguageChange = () => {},
  sensitivity = 0.5,
  onSensitivityChange = () => {},
  className = ""
}) => {
  const languageOptions = [
    { value: 'en-US', label: 'English (US)' },
    { value: 'en-GB', label: 'English (UK)' },
    { value: 'es-ES', label: 'Spanish' },
    { value: 'fr-FR', label: 'French' },
    { value: 'de-DE', label: 'German' },
    { value: 'it-IT', label: 'Italian' },
    { value: 'pt-BR', label: 'Portuguese' },
    { value: 'ja-JP', label: 'Japanese' },
    { value: 'ko-KR', label: 'Korean' },
    { value: 'zh-CN', label: 'Chinese (Simplified)' }
  ];

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Main Control Button */}
      <div className="flex justify-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            variant={isListening ? "destructive" : "default"}
            size="lg"
            onClick={isListening ? onStop : onToggleListening}
            disabled={isProcessing}
            className={`
              w-20 h-20 rounded-full shadow-cosmic-lg
              ${isListening 
                ? 'bg-error hover:bg-error/90 shadow-glow-error' 
                : 'bg-accent hover:bg-accent/90 shadow-glow-accent'
              }
              transition-all duration-300
            `}
          >
            <Icon 
              name={isListening ? "Square" : "Mic"} 
              size={32} 
              className="text-white"
            />
          </Button>
        </motion.div>
      </div>
      {/* Status Text */}
      <div className="text-center">
        <motion.p
          className="text-fluid-base font-medium text-foreground"
          animate={{ opacity: [1, 0.7, 1] }}
          transition={{
            duration: 2,
            repeat: isListening ? Infinity : 0,
            ease: "easeInOut"
          }}
        >
          {isProcessing 
            ? "Processing your voice..." 
            : isListening 
              ? "Listening... Speak now" :"Tap to start voice input"
          }
        </motion.p>
        
        <p className="text-sm text-muted-foreground mt-2">
          {isListening 
            ? "Tap the red button to stop recording" :"Hold and speak for continuous input"
          }
        </p>
      </div>
      {/* Language Selection */}
      <div className="max-w-xs mx-auto">
        <Select
          label="Voice Language"
          options={languageOptions}
          value={selectedLanguage}
          onChange={onLanguageChange}
          disabled={isListening || isProcessing}
          className="w-full"
        />
      </div>
      {/* Sensitivity Slider */}
      <div className="max-w-xs mx-auto space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">
            Voice Sensitivity
          </label>
          <span className="text-sm text-muted-foreground">
            {Math.round(sensitivity * 100)}%
          </span>
        </div>
        
        <div className="relative">
          <input
            type="range"
            min="0.1"
            max="1.0"
            step="0.1"
            value={sensitivity}
            onChange={(e) => onSensitivityChange(parseFloat(e?.target?.value))}
            disabled={isListening || isProcessing}
            className={`
              w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer
              slider-thumb:appearance-none slider-thumb:w-4 slider-thumb:h-4
              slider-thumb:rounded-full slider-thumb:bg-accent
              slider-thumb:cursor-pointer slider-thumb:shadow-cosmic
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
          />
          
          {/* Sensitivity Indicators */}
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>Low</span>
            <span>Medium</span>
            <span>High</span>
          </div>
        </div>
      </div>
      {/* Quick Actions */}
      <div className="flex justify-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onSensitivityChange(0.3)}
          disabled={isListening || isProcessing}
          className="text-xs"
        >
          <Icon name="Volume1" size={16} className="mr-2" />
          Quiet
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onSensitivityChange(0.7)}
          disabled={isListening || isProcessing}
          className="text-xs"
        >
          <Icon name="Volume2" size={16} className="mr-2" />
          Normal
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onSensitivityChange(1.0)}
          disabled={isListening || isProcessing}
          className="text-xs"
        >
          <Icon name="VolumeX" size={16} className="mr-2" />
          Loud
        </Button>
      </div>
    </div>
  );
};

export default VoiceControlPanel;