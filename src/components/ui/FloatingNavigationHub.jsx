import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const FloatingNavigationHub = ({ 
  isExpanded = false, 
  onToggle = () => {}, 
  onNavigate = () => {},
  className = "" 
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const navigationActions = [
    {
      id: 'gallery',
      label: 'Gallery',
      icon: 'Images',
      path: '/response-gallery',
      color: 'accent',
      tooltip: 'Browse Response Gallery'
    },
    {
      id: 'voice',
      label: 'Voice',
      icon: 'Mic',
      path: '/voice-input-interface',
      color: 'primary',
      tooltip: 'Voice Input Interface'
    },
    {
      id: 'themes',
      label: 'Themes',
      icon: 'Palette',
      path: '/theme-customization',
      color: 'secondary',
      tooltip: 'Customize Themes'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'Settings',
      path: '/settings-dashboard',
      color: 'muted',
      tooltip: 'Settings Dashboard'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleActionClick = (action) => {
    onNavigate(action?.path);
    if (isExpanded) {
      onToggle();
    }
  };

  const handleMainToggle = () => {
    onToggle();
  };

  return (
    <div className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
    } ${className}`}>
      {/* Expanded Action Items */}
      {isExpanded && (
        <div className="mb-4 space-y-3 animate-slide-up">
          {navigationActions?.map((action, index) => (
            <div
              key={action?.id}
              className="flex items-center justify-end space-x-3 animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Action Label */}
              <div className="hidden sm:block bg-card/90 backdrop-blur-cosmic px-3 py-2 rounded-organic shadow-cosmic border border-border">
                <span className="text-sm font-medium text-card-foreground whitespace-nowrap">
                  {action?.tooltip}
                </span>
              </div>
              
              {/* Action Button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleActionClick(action)}
                className={`
                  w-12 h-12 rounded-full shadow-cosmic-lg border border-border
                  bg-card/80 backdrop-blur-cosmic hover:bg-${action?.color}/20
                  hover:border-${action?.color}/50 hover:shadow-glow-${action?.color}
                  transition-all duration-200 haptic-hover
                `}
                title={action?.tooltip}
              >
                <Icon 
                  name={action?.icon} 
                  size={20} 
                  className={`text-${action?.color} transition-colors duration-200`}
                />
              </Button>
            </div>
          ))}
        </div>
      )}
      {/* Main Toggle Button */}
      <div className="flex justify-end">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleMainToggle}
          className={`
            w-14 h-14 rounded-full shadow-cosmic-xl border-2
            ${isExpanded 
              ? 'bg-accent border-accent text-accent-foreground shadow-glow-accent' 
              : 'bg-primary/90 border-primary/50 text-primary-foreground hover:bg-primary hover:shadow-glow-primary'
            }
            backdrop-blur-cosmic transition-all duration-300 haptic-hover
            hover:scale-110 active:scale-95
          `}
          title={isExpanded ? 'Close Menu' : 'Open Quick Actions'}
        >
          <Icon 
            name={isExpanded ? "X" : "Plus"} 
            size={24} 
            className={`transition-transform duration-300 ${
              isExpanded ? 'rotate-90' : 'rotate-0'
            }`}
          />
        </Button>
      </div>
      {/* Background Overlay for Mobile */}
      {isExpanded && (
        <div 
          className="fixed inset-0 bg-background/20 backdrop-blur-sm z-[-1] md:hidden"
          onClick={handleMainToggle}
        />
      )}
    </div>
  );
};

export default FloatingNavigationHub;