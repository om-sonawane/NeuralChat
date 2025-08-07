import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LivePreviewPanel = ({ 
  selectedTheme = null, 
  settings = {},
  className = ""
}) => {
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: "Hello! I\'m your AI assistant. How can I help you today?",
      timestamp: new Date(Date.now() - 300000)
    },
    {
      id: 2,
      type: 'user',
      content: "I\'d like to customize my chat theme to match my creative workflow.",
      timestamp: new Date(Date.now() - 240000)
    },
    {
      id: 3,
      type: 'ai',
      content: "Perfect! I can see you\'re exploring theme options. The cosmic theme you\'re previewing offers deep blues and neon accents that create an immersive experience.",
      timestamp: new Date(Date.now() - 180000)
    }
  ]);

  const [previewMessage, setPreviewMessage] = useState('');

  useEffect(() => {
    // Simulate typing animation
    const interval = setInterval(() => {
      setIsTyping(prev => !prev);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getThemeStyles = () => {
    if (!selectedTheme) return {};

    const baseStyles = {
      cosmic: {
        background: 'linear-gradient(135deg, #0F0F23 0%, #1A1B3A 50%, #2D1B69 100%)',
        surface: '#1A1B3A',
        primary: '#2D1B69',
        accent: '#06FFA5',
        text: '#F8FAFC'
      },
      minimalist: {
        background: 'linear-gradient(135deg, #F9FAFB 0%, #FFFFFF 100%)',
        surface: '#FFFFFF',
        primary: '#1F2937',
        accent: '#3B82F6',
        text: '#1F2937'
      },
      organic: {
        background: 'linear-gradient(135deg, #F0FDF4 0%, #ECFDF5 50%, #D1FAE5 100%)',
        surface: '#ECFDF5',
        primary: '#059669',
        accent: '#F59E0B',
        text: '#065F46'
      },
      retro: {
        background: 'linear-gradient(135deg, #1C1917 0%, #292524 50%, #44403C 100%)',
        surface: '#292524',
        primary: '#7C2D12',
        accent: '#F59E0B',
        text: '#FAFAF9'
      }
    };

    return baseStyles?.[selectedTheme?.id] || baseStyles?.cosmic;
  };

  const themeStyles = getThemeStyles();

  const getBubbleStyle = (type) => {
    const baseStyle = {
      maxWidth: '80%',
      padding: '12px 16px',
      marginBottom: '12px',
      wordWrap: 'break-word'
    };

    const bubbleShape = settings?.bubbleStyle || 'organic';
    let borderRadius;

    switch (bubbleShape) {
      case 'sharp':
        borderRadius = '4px';
        break;
      case 'rounded':
        borderRadius = '12px';
        break;
      case 'organic':
      default:
        borderRadius = settings?.thoughtClouds 
          ? '20px 20px 20px 5px' :'18px 18px 4px 18px';
    }

    if (type === 'user') {
      return {
        ...baseStyle,
        backgroundColor: themeStyles?.primary,
        color: selectedTheme?.id === 'minimalist' ? '#FFFFFF' : themeStyles?.text,
        borderRadius: type === 'user'&& settings?.thoughtClouds ?'20px 20px 5px 20px' 
          : borderRadius,
        marginLeft: 'auto',
        textAlign: 'right'
      };
    } else {
      return {
        ...baseStyle,
        backgroundColor: themeStyles?.surface,
        color: themeStyles?.text,
        borderRadius,
        border: `1px solid ${themeStyles?.primary}20`
      };
    }
  };

  const simulateNewMessage = () => {
    const newMessage = {
      id: messages?.length + 1,
      type: 'ai',
      content: `Great choice! The ${selectedTheme?.name || 'selected'} theme will enhance your creative workflow with its unique visual elements.`,
      timestamp: new Date()
    };

    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, newMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className={`bg-card border border-border rounded-organic-lg overflow-hidden ${className}`}>
      {/* Preview Header */}
      <div className="p-4 border-b border-border bg-muted/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
              <Icon name="Eye" size={16} className="text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Live Preview</h3>
              <p className="text-xs text-muted-foreground">
                {selectedTheme ? `${selectedTheme?.name} Theme` : 'Select a theme to preview'}
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={simulateNewMessage}
            disabled={!selectedTheme}
            className="text-xs"
          >
            <Icon name="Plus" size={14} className="mr-1" />
            Add Message
          </Button>
        </div>
      </div>
      {/* Chat Preview Area */}
      <div 
        className="h-80 p-4 overflow-y-auto relative"
        style={{ 
          background: selectedTheme ? themeStyles?.background : 'var(--color-muted)',
          opacity: (settings?.uiOpacity || 95) / 100
        }}
      >
        {/* Background Effects */}
        {selectedTheme && (
          <div className="absolute inset-0 pointer-events-none">
            {/* Particle Effects */}
            {(settings?.particleDensity || 50) > 0 && (
              <div className="absolute inset-0">
                {Array.from({ length: Math.floor((settings?.particleDensity || 50) / 25) })?.map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 rounded-full animate-pulse"
                    style={{
                      backgroundColor: themeStyles?.accent,
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 2}s`,
                      opacity: 0.3
                    }}
                  />
                ))}
              </div>
            )}

            {/* Ambient Effects */}
            {(settings?.ambientIntensity || 75) > 0 && (
              <div 
                className="absolute inset-0 bg-gradient-to-br from-transparent via-accent/5 to-primary/10"
                style={{ opacity: (settings?.ambientIntensity || 75) / 200 }}
              />
            )}
          </div>
        )}

        {/* Messages */}
        <div className="relative z-10 space-y-3">
          {selectedTheme ? (
            <>
              {messages?.map((message) => (
                <div
                  key={message?.id}
                  className={`flex ${message?.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    style={getBubbleStyle(message?.type)}
                    className={`
                      transition-all duration-300 shadow-sm
                      ${settings?.microInteractions > 50 ? 'hover:scale-105' : ''}
                      ${settings?.reducedMotion ? '' : 'animate-fade-in'}
                    `}
                  >
                    <p 
                      className="text-sm leading-relaxed"
                      style={{ 
                        fontSize: `${(settings?.typographyScale || 100) / 100}rem`,
                        lineHeight: 1.5
                      }}
                    >
                      {message?.content}
                    </p>
                    
                    <div className="flex items-center justify-between mt-2 opacity-60">
                      <span className="text-xs">
                        {message?.timestamp?.toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                      
                      {message?.type === 'user' && (
                        <Icon name="Check" size={12} className="ml-2" />
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div
                    style={getBubbleStyle('ai')}
                    className="animate-pulse"
                  >
                    <div className="flex space-x-1">
                      <div 
                        className="w-2 h-2 rounded-full animate-bounce"
                        style={{ backgroundColor: themeStyles?.accent }}
                      />
                      <div 
                        className="w-2 h-2 rounded-full animate-bounce delay-100"
                        style={{ backgroundColor: themeStyles?.accent }}
                      />
                      <div 
                        className="w-2 h-2 rounded-full animate-bounce delay-200"
                        style={{ backgroundColor: themeStyles?.accent }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-center">
              <div>
                <Icon name="Palette" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  Select a Theme
                </h3>
                <p className="text-sm text-muted-foreground">
                  Choose a theme from the options above to see a live preview
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Preview Controls */}
      {selectedTheme && (
        <div className="p-3 border-t border-border bg-muted/10">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center space-x-4">
              <span>Ambient: {settings?.ambientIntensity || 75}%</span>
              <span>Particles: {settings?.particleDensity || 50}%</span>
              <span>Scale: {settings?.typographyScale || 100}%</span>
            </div>
            
            <div className="flex items-center space-x-2">
              {settings?.moodResponsive && (
                <Icon name="Heart" size={12} className="text-accent" title="Mood Responsive" />
              )}
              {settings?.hapticFeedback && (
                <Icon name="Smartphone" size={12} className="text-primary" title="Haptic Feedback" />
              )}
              {settings?.soundEffects && (
                <Icon name="Volume2" size={12} className="text-secondary" title="Sound Effects" />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LivePreviewPanel;