import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';


const ThemePreviewCard = ({ 
  theme, 
  isSelected = false, 
  onSelect = () => {},
  className = ""
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [previewAnimation, setPreviewAnimation] = useState(false);

  useEffect(() => {
    if (isSelected) {
      setPreviewAnimation(true);
      const timer = setTimeout(() => setPreviewAnimation(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [isSelected]);

  const getThemeColors = (themeName) => {
    switch (themeName) {
      case 'cosmic':
        return {
          primary: '#2D1B69',
          secondary: '#1E3A8A',
          accent: '#06FFA5',
          background: '#0F0F23',
          surface: '#1A1B3A'
        };
      case 'minimalist':
        return {
          primary: '#1F2937',
          secondary: '#374151',
          accent: '#3B82F6',
          background: '#F9FAFB',
          surface: '#FFFFFF'
        };
      case 'organic':
        return {
          primary: '#059669',
          secondary: '#065F46',
          accent: '#F59E0B',
          background: '#F0FDF4',
          surface: '#ECFDF5'
        };
      case 'retro':
        return {
          primary: '#7C2D12',
          secondary: '#DC2626',
          accent: '#F59E0B',
          background: '#1C1917',
          surface: '#292524'
        };
      default:
        return {
          primary: '#2D1B69',
          secondary: '#1E3A8A',
          accent: '#06FFA5',
          background: '#0F0F23',
          surface: '#1A1B3A'
        };
    }
  };

  const colors = getThemeColors(theme?.id);

  return (
    <div
      className={`
        relative group cursor-pointer rounded-organic-lg overflow-hidden
        border-2 transition-all duration-300 hover:scale-105
        ${isSelected 
          ? 'border-accent shadow-glow-accent' 
          : 'border-border hover:border-accent/50'
        }
        ${previewAnimation ? 'animate-spring-bounce' : ''}
        ${className}
      `}
      onClick={() => onSelect(theme)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Theme Preview Background */}
      <div 
        className="relative h-48 p-4 overflow-hidden"
        style={{ backgroundColor: colors?.background }}
      >
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          {theme?.id === 'cosmic' && (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/5">
              <div className="absolute top-4 left-4 w-2 h-2 bg-accent rounded-full animate-pulse" />
              <div className="absolute top-8 right-6 w-1 h-1 bg-primary rounded-full animate-pulse delay-300" />
              <div className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-secondary rounded-full animate-pulse delay-700" />
            </div>
          )}
          
          {theme?.id === 'minimalist' && (
            <div className="absolute inset-0">
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
              <div className="absolute bottom-0 right-0 w-px h-full bg-gradient-to-t from-transparent via-accent/20 to-transparent" />
            </div>
          )}
          
          {theme?.id === 'organic' && (
            <div className="absolute inset-0">
              <div className="absolute top-2 left-2 w-8 h-8 rounded-full bg-primary/10 animate-pulse" />
              <div className="absolute bottom-4 right-4 w-6 h-6 rounded-full bg-accent/15 animate-pulse delay-500" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-secondary/5 animate-pulse delay-1000" />
            </div>
          )}
          
          {theme?.id === 'retro' && (
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/20" />
              <div className="absolute top-0 left-0 w-full h-full opacity-20" 
                   style={{
                     backgroundImage: `repeating-linear-gradient(
                       45deg,
                       transparent,
                       transparent 2px,
                       ${colors?.accent}20 2px,
                       ${colors?.accent}20 4px
                     )`
                   }} />
            </div>
          )}
        </div>

        {/* Chat Bubble Preview */}
        <div className="relative z-10 space-y-3">
          <div className="flex justify-end">
            <div 
              className="max-w-32 px-3 py-2 rounded-organic text-xs font-medium"
              style={{ 
                backgroundColor: colors?.primary,
                color: theme?.id === 'minimalist' ? colors?.background : '#FFFFFF'
              }}
            >
              Hello! How can I help?
            </div>
          </div>
          
          <div className="flex justify-start">
            <div 
              className="max-w-36 px-3 py-2 rounded-organic text-xs"
              style={{ 
                backgroundColor: colors?.surface,
                color: theme?.id === 'minimalist' ? colors?.primary : '#FFFFFF'
              }}
            >
              I'd like to customize my theme settings.
            </div>
          </div>
          
          <div className="flex justify-end">
            <div 
              className="max-w-28 px-3 py-2 rounded-organic text-xs font-medium"
              style={{ 
                backgroundColor: colors?.accent,
                color: colors?.background
              }}
            >
              Perfect choice!
            </div>
          </div>
        </div>

        {/* Hover Overlay */}
        {isHovered && (
          <div className="absolute inset-0 bg-accent/10 backdrop-blur-sm flex items-center justify-center animate-fade-in">
            <div className="text-center">
              <Icon 
                name="Eye" 
                size={24} 
                className="text-accent mx-auto mb-2" 
              />
              <span className="text-xs font-medium text-accent">
                Preview Theme
              </span>
            </div>
          </div>
        )}

        {/* Selection Indicator */}
        {isSelected && (
          <div className="absolute top-3 right-3 w-6 h-6 bg-accent rounded-full flex items-center justify-center animate-spring-bounce">
            <Icon name="Check" size={14} className="text-accent-foreground" />
          </div>
        )}
      </div>
      {/* Theme Info */}
      <div 
        className="p-4 border-t"
        style={{ 
          backgroundColor: colors?.surface,
          borderColor: colors?.primary + '20'
        }}
      >
        <div className="flex items-center justify-between mb-2">
          <h3 
            className="font-semibold text-sm"
            style={{ color: theme?.id === 'minimalist' ? colors?.primary : '#FFFFFF' }}
          >
            {theme?.name}
          </h3>
          
          {theme?.isNew && (
            <span 
              className="px-2 py-1 text-xs font-medium rounded-full"
              style={{ 
                backgroundColor: colors?.accent + '20',
                color: colors?.accent
              }}
            >
              New
            </span>
          )}
        </div>
        
        <p 
          className="text-xs opacity-80 mb-3"
          style={{ color: theme?.id === 'minimalist' ? colors?.secondary : '#FFFFFF' }}
        >
          {theme?.description}
        </p>
        
        {/* Color Palette Preview */}
        <div className="flex space-x-2">
          <div 
            className="w-4 h-4 rounded-full border border-white/20"
            style={{ backgroundColor: colors?.primary }}
          />
          <div 
            className="w-4 h-4 rounded-full border border-white/20"
            style={{ backgroundColor: colors?.secondary }}
          />
          <div 
            className="w-4 h-4 rounded-full border border-white/20"
            style={{ backgroundColor: colors?.accent }}
          />
          <div 
            className="w-4 h-4 rounded-full border border-white/20"
            style={{ backgroundColor: colors?.surface }}
          />
        </div>
      </div>
    </div>
  );
};

export default ThemePreviewCard;