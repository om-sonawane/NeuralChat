import React from 'react';
import Icon from '../../../components/AppIcon';

const ThemePreview = ({ 
  theme, 
  isSelected, 
  onSelect, 
  className = ""
}) => {
  const themeStyles = {
    cosmic: {
      background: 'linear-gradient(135deg, #0F0F23 0%, #1A1B3A 50%, #2D1B69 100%)',
      accent: '#06FFA5',
      primary: '#2D1B69',
      text: '#F8FAFC'
    },
    light: {
      background: 'linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 50%, #E2E8F0 100%)',
      accent: '#3B82F6',
      primary: '#1E40AF',
      text: '#1F2937'
    },
    dark: {
      background: 'linear-gradient(135deg, #111827 0%, #1F2937 50%, #374151 100%)',
      accent: '#10B981',
      primary: '#059669',
      text: '#F9FAFB'
    },
    retro: {
      background: 'linear-gradient(135deg, #1A0B2E 0%, #7209B7 50%, #F72585 100%)',
      accent: '#F72585',
      primary: '#7209B7',
      text: '#FFFFFF'
    }
  };

  const currentTheme = themeStyles?.[theme?.id] || themeStyles?.cosmic;

  return (
    <div 
      className={`
        relative cursor-pointer rounded-organic-lg overflow-hidden
        border-2 transition-all duration-300 hover:scale-105
        ${isSelected 
          ? 'border-accent shadow-glow-accent' 
          : 'border-border hover:border-accent/50'
        }
        ${className}
      `}
      onClick={() => onSelect(theme?.id)}
    >
      {/* Theme Preview */}
      <div 
        className="h-24 p-4 flex items-center justify-center relative"
        style={{ background: currentTheme?.background }}
      >
        {/* Mock UI Elements */}
        <div className="space-y-2 w-full">
          <div 
            className="h-2 rounded-full opacity-80"
            style={{ backgroundColor: currentTheme?.text, width: '60%' }}
          />
          <div 
            className="h-2 rounded-full opacity-60"
            style={{ backgroundColor: currentTheme?.text, width: '40%' }}
          />
          <div 
            className="h-3 rounded-organic mt-3"
            style={{ backgroundColor: currentTheme?.accent, width: '30%' }}
          />
        </div>
        
        {/* Selection Indicator */}
        {isSelected && (
          <div className="absolute top-2 right-2">
            <div 
              className="w-6 h-6 rounded-full flex items-center justify-center"
              style={{ backgroundColor: currentTheme?.accent }}
            >
              <Icon name="Check" size={14} color="white" />
            </div>
          </div>
        )}
      </div>
      {/* Theme Info */}
      <div className="p-3 bg-card border-t border-border">
        <h4 className="text-sm font-medium text-card-foreground">
          {theme?.name}
        </h4>
        <p className="text-xs text-muted-foreground mt-1">
          {theme?.description}
        </p>
      </div>
    </div>
  );
};

export default ThemePreview;