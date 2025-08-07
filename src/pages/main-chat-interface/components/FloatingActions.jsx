import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FloatingActions = ({ 
  onAction = () => {},
  isExpanded = false,
  onToggle = () => {},
  className = ""
}) => {
  const [isVisible, setIsVisible] = useState(true);

  const actions = [
    {
      id: 'clear',
      label: 'Clear Chat',
      icon: 'Trash2',
      color: 'error',
      tooltip: 'Clear conversation history'
    },
    {
      id: 'export',
      label: 'Export',
      icon: 'Download',
      color: 'accent',
      tooltip: 'Export conversation'
    },
    {
      id: 'gallery',
      label: 'Gallery',
      icon: 'Images',
      color: 'primary',
      tooltip: 'View response gallery'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'Settings',
      color: 'muted',
      tooltip: 'Open settings'
    }
  ];

  const handleActionClick = (actionId) => {
    onAction(actionId);
    if (isExpanded) {
      onToggle();
    }
  };

  if (!isVisible) return null;

  return (
    <div className={`
      fixed bottom-24 right-6 z-30 transition-all duration-300
      ${className}
    `}>
      {/* Expanded Action Items */}
      {isExpanded && (
        <div className="mb-4 space-y-3 animate-slide-up">
          {actions?.map((action, index) => (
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
                onClick={() => handleActionClick(action?.id)}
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
          onClick={onToggle}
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
            name={isExpanded ? "X" : "MoreVertical"} 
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
          onClick={onToggle}
        />
      )}
    </div>
  );
};

export default FloatingActions;