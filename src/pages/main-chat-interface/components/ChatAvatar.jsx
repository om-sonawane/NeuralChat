import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ChatAvatar = ({ 
  mood = 'neutral', 
  isActive = false, 
  isTyping = false,
  className = ""
}) => {
  const [currentMood, setCurrentMood] = useState(mood);
  const [pulseIntensity, setPulseIntensity] = useState(0.5);

  const moodStates = {
    neutral: {
      icon: 'Brain',
      color: 'text-accent',
      bgColor: 'bg-accent/20',
      borderColor: 'border-accent/30'
    },
    thinking: {
      icon: 'Zap',
      color: 'text-primary',
      bgColor: 'bg-primary/20',
      borderColor: 'border-primary/30'
    },
    happy: {
      icon: 'Sparkles',
      color: 'text-success',
      bgColor: 'bg-success/20',
      borderColor: 'border-success/30'
    },
    processing: {
      icon: 'Cpu',
      color: 'text-warning',
      bgColor: 'bg-warning/20',
      borderColor: 'border-warning/30'
    },
    error: {
      icon: 'AlertCircle',
      color: 'text-error',
      bgColor: 'bg-error/20',
      borderColor: 'border-error/30'
    }
  };

  useEffect(() => {
    setCurrentMood(mood);
  }, [mood]);

  useEffect(() => {
    if (isActive || isTyping) {
      const interval = setInterval(() => {
        setPulseIntensity(Math.random() * 0.5 + 0.5);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isActive, isTyping]);

  const currentState = moodStates?.[currentMood] || moodStates?.neutral;

  return (
    <div className={`
      fixed top-20 left-6 z-20 transition-all duration-300
      ${className}
    `}>
      <div className="relative">
        {/* Main Avatar Container */}
        <div className={`
          w-16 h-16 rounded-full flex items-center justify-center
          ${currentState?.bgColor} ${currentState?.borderColor} border-2
          shadow-cosmic transition-all duration-500
          ${isActive ? 'animate-pulse' : ''}
          ${isTyping ? 'scale-110' : 'scale-100'}
        `}>
          <Icon 
            name={currentState?.icon} 
            size={24} 
            className={`${currentState?.color} transition-all duration-300 ${
              isTyping ? 'animate-spin' : ''
            }`}
          />
        </div>

        {/* Activity Indicator */}
        {isActive && (
          <div className="absolute -top-1 -right-1">
            <div className={`
              w-4 h-4 rounded-full ${currentState?.bgColor} ${currentState?.borderColor} border
              flex items-center justify-center animate-bounce
            `}>
              <div className={`w-2 h-2 rounded-full ${currentState?.color?.replace('text-', 'bg-')}`} />
            </div>
          </div>
        )}

        {/* Ambient Glow Effect */}
        {(isActive || isTyping) && (
          <div className={`
            absolute inset-0 rounded-full ${currentState?.bgColor} 
            animate-ping opacity-30 scale-150
          `} />
        )}

        {/* Status Text */}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2">
          <div className={`
            px-2 py-1 rounded-full text-xs font-medium
            ${currentState?.bgColor} ${currentState?.color} border ${currentState?.borderColor}
            whitespace-nowrap transition-all duration-300
            ${isTyping ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
          `}>
            {isTyping ? 'Thinking...' : currentMood?.charAt(0)?.toUpperCase() + currentMood?.slice(1)}
          </div>
        </div>

        {/* Particle Effects */}
        {isActive && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(3)]?.map((_, i) => (
              <div
                key={i}
                className={`
                  absolute w-1 h-1 rounded-full ${currentState?.color?.replace('text-', 'bg-')}
                  animate-ping opacity-60
                `}
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${i * 200}ms`,
                  animationDuration: '2s'
                }}
              />
            ))}
          </div>
        )}
      </div>
      {/* Mood Selector (Hidden by default, shown on hover) */}
      <div className="absolute top-0 left-20 opacity-0 hover:opacity-100 transition-opacity duration-300 group">
        <div className="flex flex-col space-y-1 bg-card border border-border rounded-organic p-2 shadow-cosmic">
          {Object.entries(moodStates)?.map(([moodKey, moodData]) => (
            <button
              key={moodKey}
              onClick={() => setCurrentMood(moodKey)}
              className={`
                w-8 h-8 rounded-organic flex items-center justify-center
                ${moodData?.bgColor} ${moodData?.borderColor} border
                hover:scale-110 transition-all duration-200
                ${currentMood === moodKey ? 'ring-2 ring-accent' : ''}
              `}
              title={moodKey?.charAt(0)?.toUpperCase() + moodKey?.slice(1)}
            >
              <Icon name={moodData?.icon} size={16} className={moodData?.color} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatAvatar;