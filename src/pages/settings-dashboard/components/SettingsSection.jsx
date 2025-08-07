import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SettingsSection = ({ 
  title, 
  description, 
  icon, 
  children, 
  isCollapsible = true,
  defaultExpanded = true,
  className = ""
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const toggleExpanded = () => {
    if (isCollapsible) {
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <div className={`bg-card border border-border rounded-organic-lg shadow-cosmic overflow-hidden ${className}`}>
      <div 
        className={`flex items-center justify-between p-6 ${isCollapsible ? 'cursor-pointer hover:bg-muted/20' : ''} transition-colors duration-200`}
        onClick={toggleExpanded}
      >
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 rounded-organic bg-primary/20 flex items-center justify-center">
            <Icon name={icon} size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-fluid-lg font-semibold text-card-foreground">
              {title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {description}
            </p>
          </div>
        </div>
        
        {isCollapsible && (
          <Button
            variant="ghost"
            size="sm"
            className="p-2 rounded-organic hover:bg-muted/30"
          >
            <Icon 
              name={isExpanded ? "ChevronUp" : "ChevronDown"} 
              size={20} 
              className="text-muted-foreground transition-transform duration-200" 
            />
          </Button>
        )}
      </div>
      
      {isExpanded && (
        <div className="px-6 pb-6 animate-fade-in">
          <div className="border-t border-border pt-6">
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsSection;